import express from "express";
import passport from "passport";
import "../config/passport.js"; // Initialize passport config

const router = express.Router();

router.get(
  "/",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    // Return JWT after successful Google login
    res.json({
      message: "Google login successful",
      user: req.user,
      token: req.user.token
    });
  }
);

export default router;
