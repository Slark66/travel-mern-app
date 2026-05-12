const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET = process.env.JWT_SECRET || "travelSecret2024";

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(400).json({ success: false, message: "User already exists" });

    const hashedPw = await bcrypt.hash(password, 12);
    const user = await User.create({ username, email, password: hashedPw });

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "15d" });
    const { password: _, ...userData } = user._doc;
    res.status(201).json({ success: true, token, data: userData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ success: false, message: "Wrong credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, { expiresIn: "15d" });
    const { password: _, ...userData } = user._doc;
    res.json({ success: true, token, data: userData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get profile
router.get("/me", require("../middleware/auth").verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
