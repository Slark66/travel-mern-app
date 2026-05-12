import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import "./MyBookings.css";

const statusColors = {
  pending: "#f59e0b",
  confirmed: "#10b981",
  cancelled: "#ef4444",
};

const MyBookings = () => {
  const { user, token } = useAuth();

  const { data: bookings, loading } = useFetch(
    user ? `/api/bookings/user/${user._id}` : null
  );

  if (!user) {
    return (
      <div className="auth-required">
        <i className="ri-lock-line"></i>
        <h2>Login Required</h2>
        <p>Please login to view your bookings.</p>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <div className="my-bookings__hero">
        <h1>My <span>Bookings</span></h1>
        <p>Track and manage all your travel adventures</p>
      </div>

      <div className="container my-bookings__content">
        {loading && <div className="spinner"><div></div></div>}

        {!loading && (!bookings || bookings.length === 0) && (
          <div className="no-bookings">
            <i className="ri-calendar-line"></i>
            <h3>No bookings yet</h3>
            <p>You haven't booked any tours. Start your adventure!</p>
            <Link to="/tours" className="btn btn-primary">Explore Tours</Link>
          </div>
        )}

        {!loading && bookings && bookings.length > 0 && (
          <div className="bookings-grid">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card-item">
                <div className="booking-card-item__header">
                  <div>
                    <h3>{booking.tourName}</h3>
                    <p className="booking-id">ID: #{booking._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <span
                    className="booking-status"
                    style={{ background: statusColors[booking.status] + "20", color: statusColors[booking.status] }}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="booking-card-item__details">
                  <div className="booking-detail">
                    <i className="ri-user-line"></i>
                    <span>{booking.fullName}</span>
                  </div>
                  <div className="booking-detail">
                    <i className="ri-calendar-line"></i>
                    <span>{new Date(booking.bookAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                  </div>
                  <div className="booking-detail">
                    <i className="ri-group-line"></i>
                    <span>{booking.guestSize} guest{booking.guestSize > 1 ? "s" : ""}</span>
                  </div>
                  <div className="booking-detail">
                    <i className="ri-phone-line"></i>
                    <span>{booking.phone}</span>
                  </div>
                </div>

                <div className="booking-card-item__footer">
                  <div className="booking-total">
                    <span>Total Paid</span>
                    <span className="total-amount">${booking.totalAmount}</span>
                  </div>
                  <Link to={`/tours/${booking.tourId}`} className="btn btn-outline btn-sm">
                    View Tour
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
