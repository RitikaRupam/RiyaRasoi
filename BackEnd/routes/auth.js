const express = require("express");
const router = express.Router();

const otpStore = new Map(); // phone → otp
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const twilio = require("twilio");

// ✅ Google OAuth Client (renamed properly)
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ✅ Twilio Client (NEW - required for OTP)
const twilioClient = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN,
);

// ---------------- GOOGLE LOGIN ----------------
router.post("/google", async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    // ✅ Check if user already exists
    let user = await User.findOne({ email: payload.email });

    // ✅ If not → create new user
    if (!user) {
      user = await User.create({
        name: payload.name,
        email: payload.email,
        googleId: payload.sub,
        authProvider: "google",
      });

      console.log("New Google user saved:", user.email);
    } else {
      console.log("Existing user logged in:", user.email);
    }

    const appToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({
      user,
      token: appToken,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Google Auth Error:", err);
    res.status(500).send("Authentication failed");
  }
});

// ---------------- SEND OTP ----------------
router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).send("Phone required");
    }

    // ✅ Generate OTP
    const otp = Math.floor(1000 + Math.random() * 9000);

    // ✅ Store OTP
    otpStore.set(phone, otp);

    console.log("OTP for", phone, ":", otp); // 🔥 check terminal

    res.json({ success: true, message: "OTP sent" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to send OTP");
  }
});

// ---------------- VERIFY OTP ----------------
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, code } = req.body;

    const storedOtp = otpStore.get(phone);

    if (!storedOtp || storedOtp != code) {
      return res.status(400).send("Invalid OTP");
    }

    otpStore.delete(phone);

    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({
        phone,
        authProvider: "otp",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ user, token });
  } catch (err) {
    console.error(err);
    res.status(500).send("Verification failed");
  }
});

module.exports = router;
