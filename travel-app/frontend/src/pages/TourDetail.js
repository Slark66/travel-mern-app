import React, { useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import useFetch from "../hooks/useFetch";
import { useAuth } from "../context/AuthContext";
import "./TourDetail.css";

const TourDetail = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const { data: tour, loading } = useFetch(`/api/tours/${id}`);
  const reviewRef = useRef();

  const [booking, setBooking] = useState({
    fullName: user?.username || "",
    phone: "",
    bookAt: "",
    guestSize: 1,
  });
  const [review, setReview] = useState({ username: user?.username || "", reviewText: "", rating: 5 });
  const [bookingLoading, setBookingLoading] = useState(false);

  const totalPrice = tour ? tour.price * booking.guestSize : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please login to book a tour!");
    setBookingLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...booking,
          userId: user._id,
          userEmail: user.email,
          tourId: id,
          tourName: tour.title,
          totalAmount: totalPrice,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      toast.success("🎉 Booking confirmed! Check My Bookings.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please login to submit a review!");
    try {
      const res = await fetch(`/api/reviews/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(review),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      toast.success("Review submitted!");
      window.location.reload();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const renderStars = (rating, interactive = false, setter = null) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`ri-star-${i < rating ? "fill" : "line"} star`}
        style={{ fontSize: "1.1rem", cursor: interactive ? "pointer" : "default" }}
        onClick={() => interactive && setter && setter((r) => ({ ...r, rating: i + 1 }))}
      ></i>
    ));
  };

  if (loading) return <div className="spinner" style={{ marginTop: "100px" }}><div></div></div>;
  if (!tour) return <div className="error-msg">Tour not found.</div>;

  return (
    <div className="tour-detail">
      {/* Hero */}
      <div className="tour-detail__hero">
        <img src={tour.photo} alt={tour.title} />
        <div className="tour-detail__hero-overlay">
          <div className="container">
            <div className="hero-badge">
              <i className="ri-map-pin-2-line"></i> {tour.city}, {tour.country}
            </div>
            <h1>{tour.title}</h1>
            <div className="hero-meta">
              {renderStars(tour.avgRating)}
              <span>({tour.avgRating} rating)</span>
              <span className="hero-reviews"><i className="ri-chat-3-line"></i> {tour.reviews?.length} reviews</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container tour-detail__body">
        <div className="tour-detail__main">
          {/* Tour info */}
          <div className="tour-info__grid">
            {[
              { icon: "ri-map-2-line", label: "Distance", value: `${tour.distance} km` },
              { icon: "ri-money-dollar-circle-line", label: "Price", value: `$${tour.price}/person` },
              { icon: "ri-group-line", label: "Max Group", value: `${tour.maxGroupSize} people` },
              { icon: "ri-award-line", label: "Rating", value: `${tour.avgRating} / 5` },
            ].map((item, i) => (
              <div key={i} className="tour-info__item">
                <i className={item.icon}></i>
                <div>
                  <span className="info-label">{item.label}</span>
                  <span className="info-value">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="tour-desc">
            <h3>About This Tour</h3>
            <p>{tour.desc}</p>
          </div>

          {/* Reviews */}
          <div className="reviews-section" ref={reviewRef}>
            <h3>Reviews <span>({tour.reviews?.length})</span></h3>
            <div className="reviews-list">
              {tour.reviews?.length === 0 && (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              )}
              {tour.reviews?.map((r, i) => (
                <div key={i} className="review-card">
                  <div className="review-card__header">
                    <div className="review-avatar">{r.username?.[0]?.toUpperCase()}</div>
                    <div>
                      <div className="review-username">{r.username}</div>
                      <div className="review-date">{new Date(r.createdAt).toLocaleDateString()}</div>
                    </div>
                    <div className="review-stars">{renderStars(r.rating)}</div>
                  </div>
                  <p className="review-text">{r.reviewText}</p>
                </div>
              ))}
            </div>

            {/* Submit review */}
            <div className="review-form">
              <h4>Leave a Review</h4>
              <form onSubmit={handleReview}>
                <div className="form-group">
                  <label>Your Rating</label>
                  <div className="star-picker">
                    {renderStars(review.rating, true, setReview)}
                  </div>
                </div>
                <div className="form-group">
                  <label>Your Review</label>
                  <textarea
                    rows={4}
                    placeholder="Share your experience..."
                    value={review.reviewText}
                    onChange={(e) => setReview({ ...review, reviewText: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit Review <i className="ri-send-plane-line"></i>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Booking sidebar */}
        <div className="booking-sidebar">
          <div className="booking-card">
            <div className="booking-card__header">
              <span className="price">${tour.price}</span>
              <span className="per-person">/person</span>
            </div>

            <form onSubmit={handleBooking}>
              <div className="form-group">
                <label><i className="ri-user-line"></i> Full Name</label>
                <input
                  type="text"
                  value={booking.fullName}
                  onChange={(e) => setBooking({ ...booking, fullName: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label><i className="ri-phone-line"></i> Phone</label>
                <input
                  type="tel"
                  value={booking.phone}
                  onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                  placeholder="+1 555 000 0000"
                  required
                />
              </div>
              <div className="form-group">
                <label><i className="ri-calendar-line"></i> Date</label>
                <input
                  type="date"
                  value={booking.bookAt}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setBooking({ ...booking, bookAt: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label><i className="ri-group-line"></i> Guests</label>
                <input
                  type="number"
                  min={1}
                  max={tour.maxGroupSize}
                  value={booking.guestSize}
                  onChange={(e) => setBooking({ ...booking, guestSize: parseInt(e.target.value) })}
                  required
                />
              </div>

              <div className="booking-summary">
                <div className="summary-row">
                  <span>${tour.price} × {booking.guestSize} person{booking.guestSize > 1 ? "s" : ""}</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="summary-row service-fee">
                  <span>Service fee</span>
                  <span>$0</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary booking-btn" disabled={bookingLoading}>
                {bookingLoading ? "Booking..." : "Book Now"} <i className="ri-arrow-right-line"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;
