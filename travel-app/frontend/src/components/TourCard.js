import React from "react";
import { Link } from "react-router-dom";
import "./TourCard.css";

const TourCard = ({ tour }) => {
  const { _id, title, city, country, photo, price, maxGroupSize, distance, avgRating, featured } = tour;

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`ri-star-${i < Math.floor(rating) ? "fill" : "line"} star`}></i>
    ));
  };

  return (
    <div className="tour-card">
      <div className="tour-card__img-wrapper">
        <img src={photo} alt={title} className="tour-card__img" loading="lazy" />
        {featured && <span className="tour-card__badge">Featured</span>}
        <div className="tour-card__overlay">
          <Link to={`/tours/${_id}`} className="tour-card__view-btn">
            View Details <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
      <div className="tour-card__body">
        <div className="tour-card__location">
          <i className="ri-map-pin-2-line"></i>
          <span>{city}, {country}</span>
        </div>
        <h3 className="tour-card__title">{title}</h3>
        <div className="tour-card__meta">
          <div className="tour-card__rating">
            {renderStars(avgRating)}
            <span>({avgRating})</span>
          </div>
        </div>
        <div className="tour-card__details">
          <div className="detail-item">
            <i className="ri-map-2-line"></i>
            <span>{distance} km</span>
          </div>
          <div className="detail-item">
            <i className="ri-group-line"></i>
            <span>Max {maxGroupSize}</span>
          </div>
          <div className="detail-item">
            <i className="ri-money-dollar-circle-line"></i>
            <span>${price}/person</span>
          </div>
        </div>
        <Link to={`/tours/${_id}`} className="tour-card__btn">
          Book Now <i className="ri-arrow-right-line"></i>
        </Link>
      </div>
    </div>
  );
};

export default TourCard;
