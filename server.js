// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.js";
import googleRoutes from "./routes/google.js";
import settingsRoutes from "./routes/settings.js"; // ⬅️ NEW IMPORT

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// --- Route Mounting ---
app.use("/api/auth", authRoutes);
app.use("/api/google", googleRoutes);
app.use("/api/settings", settingsRoutes); // ⬅️ NEW ROUTE ADDED

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));