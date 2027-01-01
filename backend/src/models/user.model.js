import mongoose from 'mongoose';

// Secrets that must never be sent to the client
const removeSecrets = (doc, ret) => {
    delete ret.password;
    delete ret.resetPasswordToken;
    delete ret.resetPasswordExpires;
    return ret;
};

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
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