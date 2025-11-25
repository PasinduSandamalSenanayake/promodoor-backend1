// routes/settings.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// UPDATE POMODORO SETTINGS
// PATCH /api/settings/pomodoro
router.patch("/time", authMiddleware, async (req, res) => {
    try {
        // req.user contains the user's ID from the JWT decoded in authMiddleware
        const userId = req.user; 
        const { focusTime, revisionTime, shortBreak, longBreak } = req.body;

        // Create an update object with only the fields provided in the request body
        const updateFields = {};
        if (focusTime !== undefined) updateFields.focusTime = focusTime;
        if (revisionTime !== undefined) updateFields.revisionTime = revisionTime;
        if (shortBreak !== undefined) updateFields.shortBreak = shortBreak;
        if (longBreak !== undefined) updateFields.longBreak = longBreak;

        if (Object.keys(updateFields).length === 0) {
            return res.status(400).json({ message: "No fields provided for update" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateFields },
            { new: true, runValidators: true, select: "-password" } // return the new doc, run schema validators, exclude password
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ 
            message: "Pomodoro settings updated successfully",
            settings: {
                focusTime: updatedUser.focusTime,
                revisionTime: updatedUser.revisionTime,
                shortBreak: updatedUser.shortBreak,
                longBreak: updatedUser.longBreak,
            }
        });

    } catch (err) {
        // Handle validation errors or other server errors
        res.status(500).json({ error: err.message });
    }
});

export default router;