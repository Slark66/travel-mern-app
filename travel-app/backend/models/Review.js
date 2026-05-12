const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    username: { type: String, required: true },
    reviewText: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
