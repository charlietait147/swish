import { registerUserService, verifyEmailService, resendVerificationService, loginUserService, googleAuthService, forgotPasswordService, updatePasswordService, resetPasswordService, addCafeService, getCafesService, isCafeSavedService, getUserDataService, deleteSavedCafeService, updateAvatarService } from "../services/user.services.js";
import { validationResult } from "express-validator";
import jwt from "jsonwebtoken";


export const registerUserController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).send(errors.array().map(error => error.msg));
    }
    try {
        const { email, password } = req.body;
        const user = await registerUserService(email, password);
        // No token here: the user has to verify their email before they can sign in
        res.status(201).json({ message: "User registered successfully", user });
    } catch (error) {
        res.status(400).send(error.message);
        console.error("Registration failed", error);
        }
}

export const verifyEmailController = async (req, res) => {
    try {
        await verifyEmailService(req.params.token);
        res.status(200).json({ message: "Email verified successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
        console.error("Email verification failed", error);
    }
}

export const resendVerificationController = async (req, res) => {
    try {
        await resendVerificationService(req.body.email);
    } catch (error) {
        console.error("Resending verification email failed", error);
    }
    // Always the same response so it doesn't reveal which emails have accounts
    res.status(200).json({ message: "If your account still needs verifying, we've sent you a new link." });
}

export const loginUserController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await loginUserService(email, password);
        const token = jwt.sign({ email }, process.env.JWT_KEY, { expiresIn: '24h' });
        res.status(201).json({ message: "User logged in successfully", user, token });
    } catch (error) {
        if (error.code === 'EMAIL_NOT_VERIFIED') {
            return res.status(403).json({ error: error.message, code: error.code });
        }
        res.status(400).send(error.message);
        console.error("Login failed", error);
    }
}

export const googleAuthController = async (req, res) => {
    try {
        const { code } = req.body;
        if (!code) {
            return res.status(400).send("Google credential is required");
        }
        const user = await googleAuthService(code);
        const token = jwt.sign({ email: user.email }, process.env.JWT_KEY, { expiresIn: '24h' });
        res.status(201).json({ message: "User logged in with Google successfully", user, token });
    } catch (error) {
        res.status(400).send(error.message);
        console.error("Google sign in failed", error);
    }
}

export const forgotPasswordController = async (req, res) => {
    try {
        const { email } = req.body;
        await forgotPasswordService(email)

        return res.status(200).json({
            message: "If your email is registered, you'll receive instructions to reset your password shortly."
          });
      

    } catch (error) {
        return res.status(200).json({
            message: "If your email is registered, you'll receive instructions to reset your password shortly."
          });
    }
}

export const updatePasswordController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).send(errors.array().map(error => error.msg));
    }
    try {
        const userId = req.user._id
        const user = await updatePasswordService(req.body.newPassword, userId);
        res.status(200).json(user);
    } catch (error) {
        res.status(400).send("Password update failed");
        console.error("Password update failed", error);
    }
}

export const resetPasswordController = async (req, res) => {
    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => e.msg) });
  }

  try {
    const { newPassword } = req.body; // token from URL / frontend, new password from form
    const { token } = req.params;
 
    if (!token) {
      return res.status(400).json({ error: "Reset token is required" });
    }

    const user = await resetPasswordService(token, newPassword);
    const authToken = jwt.sign({ email: user.email }, process.env.JWT_KEY, { expiresIn: '24h' });

    res.status(200).json({ message: "Password has been reset successfully", userId: user._id, token: authToken });
  } catch (error) {
    res.status(400).json({ error: error.message });
    console.error("Password reset failed", error);
  }
};


export const addCafeController = async (req, res) => {
    try {
        const userId = req.user._id;
        const { cafeId } = req.params;

        const updatedUser = await addCafeService(userId, cafeId);

        res.status(200).json({ message: "Cafe added to user successfully", user: updatedUser });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const getCafesController = async (req, res) => {
    try {
        const userId = req.user._id;
        const cafes = await getCafesService(userId);

        res.status(200).json(cafes);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const isCafeSavedController = async (req, res) => {
    try {
        const userId = req.user._id;
        const { cafeId } = req.params;
        const saved = await isCafeSavedService(userId, cafeId);
        res.status(200).json({ isSaved: saved });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const getUserDataController = async (req, res) => {
    try {
        const userId = req.user._id;
        const user = await getUserDataService(userId);

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const deleteSavedCafeController = async (req, res) => {
    try {
        const userId = req.user._id;
        const { cafeId } = req.params;
        await deleteSavedCafeService(userId, cafeId);
        res.status(200).json({message: "Cafe deleted successfully"});
    } catch (error) {
        res.status(400).json({error: error.message});
    }
}

export const updateAvatarController = async (req, res) => {
    try {
        const userId = req.user._id;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const avatarUrl = `/uploads/avatars/${file.filename}`;

        const updatedUser = await updateAvatarService(userId, avatarUrl);

        res.status(200).json({
            message: "Avatar updated",
            avatar: updatedUser.avatar
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

