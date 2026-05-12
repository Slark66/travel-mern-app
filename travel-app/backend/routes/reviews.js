const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const Tour = require("../models/Tour");
const { verifyToken } = require("../middleware/auth");

router.post("/:tourId", verifyToken, async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.tourId);
    if (!tour) return res.status(404).json({ success: false, message: "Tour not found" });

    const review = await Review.create({
      ...req.body,
      productId: req.params.tourId,
    });

    tour.reviews.push(review._id);
    await tour.save();

    // Recalculate average rating
    const allReviews = await Review.find({ productId: req.params.tourId });
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Tour.findByIdAndUpdate(req.params.tourId, { avgRating: avg.toFixed(1) });

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get("/:tourId", async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.tourId }).sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
