// models/User.js

import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        // Only required for mail/password login, not for Google
        required: function() { return !this.googleId; } 
    },
    // New fields for Pomodoro settings
    focusTime: { 
        type: Number, 
        default: 25, 
    },
    revisionTime: { 
        type: Number, 
        default: 4, 
    },
    shortBreak: { 
        type: Number, 
        default: 5, 
    },
    longBreak: { 
        type: Number, 
        default: 20, 
    },
    // Add googleId to track users signed in with Google
    googleId: {
        type: String,
        unique: true,
        sparse: true // Allows multiple null values
    }
}, { timestamps: true });

export default mongoose.model("User", UserSchema);