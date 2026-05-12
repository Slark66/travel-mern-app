const express = require("express");
const router = express.Router();
const Tour = require("../models/Tour");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

// Get all tours with pagination + search
router.get("/", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 0;
    const limit = parseInt(req.query.limit) || 8;
    const { city, distance, maxGroupSize } = req.query;

    const query = {};
    if (city) query.city = { $regex: city, $options: "i" };
    if (distance) query.distance = { $lte: parseInt(distance) };
    if (maxGroupSize) query.maxGroupSize = { $gte: parseInt(maxGroupSize) };

    const total = await Tour.countDocuments(query);
    const tours = await Tour.find(query)
      .populate("reviews")
      .skip(page * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({ success: true, count: total, data: tours });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get featured tours
router.get("/featured", async (req, res) => {
  try {
    const tours = await Tour.find({ featured: true }).populate("reviews").limit(8);
    res.json({ success: true, data: tours });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get single tour
router.get("/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id).populate("reviews");
    if (!tour) return res.status(404).json({ success: false, message: "Tour not found" });
    res.json({ success: true, data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create tour (admin only)
router.post("/", verifyAdmin, async (req, res) => {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json({ success: true, data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update tour (admin only)
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json({ success: true, data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delete tour (admin only)
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    await Tour.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Tour deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
