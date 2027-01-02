import mongoose from 'mongoose';
import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { avatarsDir } from '../middleware/avatar.upload.js';
import { sendResetEmail, sendVerificationEmail } from "../../utils/email.js";
import { exchangeGoogleAuthCode } from "../../utils/google.js";

const VERIFICATION_EXPIRY_MS = 24 * 60 * 60 * 1000; // the verification email says 24 hours
const VERIFICATION_RESEND_COOLDOWN_MS = 60 * 1000;

const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

// Only the hash is stored, so a leaked database can't be used to verify accounts
const issueVerificationEmail = async (user) => {
    const rawToken = crypto.randomBytes(32).toString('hex');
    user.emailVerificationToken = hashToken(rawToken);
    user.emailVerificationExpires = Date.now() + VERIFICATION_EXPIRY_MS;
    await user.save();

    await sendVerificationEmail(user.email, `${process.env.FRONTEND_URL}/verify-email/${rawToken}`);
};

const markEmailVerified = (user) => {
    user.emailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
};

export const registerUserService = async (email, password) => {
    try {
        if (typeof email !== 'string' || typeof password !== 'string') {
            throw new Error('Unable to create an account with these details');
        }

        const user = await User.findOne({ email });
        if (user) {
            throw new Error('Unable to create an account with these details');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const avatarUrl = "swish-logo.png";
    
        const newUser = new User({ email, password: hashedPassword, avatar: avatarUrl });

        try {
            await issueVerificationEmail(newUser);
        } catch (error) {
            console.error('Sending verification email failed', error);
            // Remove the account so the user can simply try registering again
            await User.deleteOne({ _id: newUser._id });
            throw new Error("We couldn't create your account. Please try again later.");
        }
        return newUser;

    } catch (error) {
        throw new Error(error.message);
    }
}

export const verifyEmailService = async (token) => {
    const user = await User.findOne({
        emailVerificationToken: hashToken(token),
        emailVerificationExpires: mongoose.trusted({ $gt: Date.now() }),
    });
    if (!user) {
        throw new Error('This verification link is invalid or has expired. Sign in to request a new one.');
    }

    markEmailVerified(user);
    return await user.save();
}

export const resendVerificationService = async (email) => {
    if (typeof email !== 'string') return;

    const user = await User.findOne({ email }).select('+emailVerificationExpires');
    if (!user || user.emailVerified) return;

    // Stops the endpoint being used to flood someone's inbox
    const lastSentAt = user.emailVerificationExpires
        ? user.emailVerificationExpires.getTime() - VERIFICATION_EXPIRY_MS
        : 0;
    if (Date.now() - lastSentAt < VERIFICATION_RESEND_COOLDOWN_MS) return;

    await issueVerificationEmail(user);
}

export const loginUserService = async (email, password) => {
    try {
        if (typeof email !== 'string' || typeof password !== 'string') {
            throw new Error('Invalid email or password');
        }

        const user = await User.findOne({ email }).select('+password');
        // Google-only accounts have no password to check against
        if (!user || !user.password) {
            throw new Error('Invalid email or password');
        }

        let isPasswordValid = false;

        if (process.env.NODE_ENV === 'development') {
            // If in a test environment, use compareSync without hashing
            isPasswordValid = bcrypt.compareSync(password, user.password);
        } else {
            // In production, use bcrypt.compare
            isPasswordValid = await bcrypt.compare(password, user.password);
        }
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }
        // Checked after the password so it doesn't reveal which emails have accounts
        if (!user.emailVerified) {
            const error = new Error('Please verify your email address before signing in');
            error.code = 'EMAIL_NOT_VERIFIED';
            throw error;
        }
        return user;
    }
    catch (error) {
        throw error; // rethrown as is to keep error.code
    }
}

// Google has confirmed the user owns this email. Whoever set a password before then
// may not be the owner, so remove it. The owner can set a new one
const verifyWithGoogle = (user) => {
    if (user.emailVerified) return;
    user.password = undefined;
    markEmailVerified(user);
};

export const googleAuthService = async (code) => {
    try {
        const { sub: googleId, email, email_verified, name } = await exchangeGoogleAuthCode(code);
        if (!email || !email_verified) {
            throw new Error('Your Google account email is not verified');
        }

        const existingGoogleUser = await User.findOne({ googleId });
        if (existingGoogleUser) {
            verifyWithGoogle(existingGoogleUser);
            return await existingGoogleUser.save();
        }

        // Link Google to an existing email/password account with the same verified email
        const existingEmailUser = await User.findOne({ email });
        if (existingEmailUser) {
            existingEmailUser.googleId = googleId;
            verifyWithGoogle(existingEmailUser);
            if (!existingEmailUser.name && name) {
                existingEmailUser.name = name;
            }
            return await existingEmailUser.save();
        }

        const newUser = new User({ email, googleId, name, avatar: "swish-logo.png", emailVerified: true });
        return await newUser.save();

    } catch (error) {
        throw new Error(error.message);
    }
}

export const forgotPasswordService = async (email) => {
    try {
        if (typeof email !== 'string') {
            throw new Error('Email must be a string');
        }

        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('A user with this email does not exist');
        }

        const rawToken = crypto.randomBytes(32).toString("hex");
        const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");

        user.resetPasswordToken = hashedToken;

        const expiryMinutes = parseInt(process.env.RESET_TOKEN_EXPIRY_MINUTES, 10) || 60;
        user.resetPasswordExpires = Date.now() + expiryMinutes * 60 * 1000; 
        await user.save();

        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${rawToken}`;

        await sendResetEmail(user.email, resetUrl);

        return user;

    } catch (error) {
        throw new Error(error.message);
    }
}

export const updatePasswordService = async (newPassword, userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10); // hash the new password
        user.password = hashedPassword; // set the user's password to the hashed password
        await user.save(); // save the user

        return user;
    } catch (error) {
        throw new Error(error.message);
    }
}

export const resetPasswordService = async(token, newPassword) => {
    try {
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: mongoose.trusted({ $gt: Date.now() }), // token still valid
          });

          if (!user) {
            throw new Error('This password reset link has expired. Please request a new one.');
          }
        
          const hashedPassword = await bcrypt.hash(newPassword, 10);
          user.password = hashedPassword;

          user.resetPasswordToken = undefined;
          user.resetPasswordExpires = undefined;
          // The reset link was sent to this address, so using it proves ownership
          markEmailVerified(user);

          await user.save();

          return user;

    } catch (error) {
        throw new Error(error.message);
    }
}

export const addCafeService = async (userId, cafeId) => {
    try {
        const user = await User.findById(userId)
        if (!user) {
            throw new Error('User not found');
        }

        if (user.cafes.includes(cafeId)) {
            throw new Error('Cafe already added');
        }

        user.cafes.push(cafeId);
        await user.save();

        return user;

    } catch (error) {
        throw new Error(error.message);
    }
};

export const getCafesService = async (userId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        const cafes = await User.findById(userId).populate('cafes');
        return cafes;
    } catch (error) {
        throw new Error(error.message);
    }
}

export const isCafeSavedService = async (userId, cafeId) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }
        return user.cafes.includes(cafeId);
    } catch (error) {
        throw new Error(error.message);
    }
}

export const getUserDataService = async (userId) => {
    try {
        const user = await User.findById(userId)
            .populate({
                path: 'reviews',
                populate: { path: 'cafe' }
            })
            .populate('cafes');

        if (!user) {
            throw new Error('User not found');
        }
        return user;
    } catch (error) {
        throw new Error(error.message);
    }
}

export const deleteSavedCafeService = async (userId, cafeId) => {
    try {
        const user = await User.findById(userId);

        if (!user) {
            throw new Error('User not found');
        }

        const cafeIndex = user.cafes.indexOf(cafeId);

        if (cafeIndex === -1) {
            throw new Error('Cafe not found');
        }
        user.cafes.splice(cafeIndex, 1);

        await user.save();

        return user;

    } catch (error) {
        throw new Error(error.message);
    }

}

export const updateAvatarService = async (userId, avatarUrl) => {
    try {
        const user = await User.findById(userId);

        if (!user) {
            throw new Error('User not found');
        }

        const oldAvatar = user.avatar;

        user.avatar = avatarUrl;

        await user.save();

        // Only remove previously uploaded avatars, never the default image
        if (oldAvatar && oldAvatar.startsWith("/uploads/avatars/")) {
            const oldPath = path.join(avatarsDir, path.basename(oldAvatar));

            fs.unlink(oldPath, (err) => {
                if (err) console.error("Failed to delete old avatar:", err);
            });
        }

        return user;
    } catch (error) {
        throw new Error(error.message);
    }
};




