import mongoose from 'mongoose';

// Secrets that must never be sent to the client
const removeSecrets = (doc, ret) => {
    delete ret.password;
    delete ret.resetPasswordToken;
    delete ret.resetPasswordExpires;
    delete ret.emailVerificationToken;
    delete ret.emailVerificationExpires;
    return ret;
};

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    // lowercase and trim also apply to queries, so lookups match however the email is typed
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    // Password logins are refused until the user has proved they own the email address
    emailVerified: {
        type: Boolean,
        default: false,
    },
    emailVerificationToken: {
        type: String,
        select: false,
    },
    emailVerificationExpires: {
        type: Date,
        select: false,
    },
    // Accounts created with Google sign in have no password until the user sets one
    password: {
        type: String,
        required: function () { return !this.googleId; },
        select: false, // queries that need it must ask with .select('+password')
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true,
    },
    avatar: {
        type: String,
    },
    reviews: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review'
    }],
    cafes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cafe'
    }],
    resetPasswordToken: {
        type: String,
        select: false,
    },
    resetPasswordExpires: {
        type: Date,
        select: false,
    }
}, {
    // select: false doesn't cover documents that were just created or updated, so strip secrets from JSON too
    toJSON: { transform: removeSecrets },
});

const User = mongoose.model('User', userSchema);

export default User;