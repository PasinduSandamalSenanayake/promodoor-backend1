// config/passport.js (Assuming you use passport-google-oauth20)

import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "/api/google/callback" // Adjust based on your API route
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let user = await User.findOne({ googleId: profile.id });

                if (user) {
                    // User found, login successful
                    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
                        expiresIn: "1d",
                    });
                    user.token = token; // Attach token for the route handler
                    return done(null, user);
                } else {
                    // New user, register and save default Pomodoro settings
                    user = new User({
                        googleId: profile.id,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        // Focus, revision, short, and long break times are set by default 
                        // in the User model schema (25, 4, 5, 20)
                    });

                    await user.save();
                    
                    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
                        expiresIn: "1d",
                    });
                    user.token = token; // Attach token for the route handler
                    return done(null, user);
                }
            } catch (err) {
                return done(err, false);
            }
        }
    )
);

// Passport serialization/deserialization typically not needed for stateless JWT APIs
// But included for completeness if you use sessions elsewhere
// passport.serializeUser((user, done) => { done(null, user.id); });
// passport.deserializeUser((id, done) => { /* logic to find user by id */ done(null, user); });