const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userEmail: { type: String, required: true },
    tourName: { type: String, required: true },
    tourId: { type: String, required: true },
    fullName: { type: String, required: true },
    guestSize: { type: Number, required: true },
    phone: { type: String, required: true },
    bookAt: { type: Date, required: true },
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
