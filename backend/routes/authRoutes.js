const express = require("express");
const router = express.Router();
const User = require("../models/User");  // Correct path to User model

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Email already exists!" });
    }
    const user = new User({ name, email, mobile, password });
    await user.save();
    res.json({ success: true, message: "Signup successful!" });
  } catch (err) {
    res.json({ success: false, message: "Error signing up", error: err });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.json({ success: false, message: "Invalid credentials!" });
    }
    res.json({ success: true, user });
  } catch (err) {
    res.json({ success: false, message: "Error logging in", error: err });
  }
});

module.exports = router;