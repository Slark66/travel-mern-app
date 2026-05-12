import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

const SearchBar = () => {
  const [city, setCity] = useState("");
  const [distance, setDistance] = useState("");
  const [maxGroupSize, setMaxGroupSize] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.append("city", city);
    if (distance) params.append("distance", distance);
    if (maxGroupSize) params.append("maxGroupSize", maxGroupSize);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-bar__form">
        <div className="search-bar__field">
          <label><i className="ri-map-pin-2-line"></i> Location</label>
          <input
            type="text"
            placeholder="Where are you going?"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div className="search-bar__divider"></div>
        <div className="search-bar__field">
          <label><i className="ri-route-line"></i> Distance (km)</label>
          <input
            type="number"
            placeholder="Max distance"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
        </div>
        <div className="search-bar__divider"></div>
        <div className="search-bar__field">
          <label><i className="ri-group-line"></i> Max People</label>
          <input
            type="number"
            placeholder="Group size"
            value={maxGroupSize}
            onChange={(e) => setMaxGroupSize(e.target.value)}
          />
        </div>
        <button type="submit" className="search-bar__btn">
          <i className="ri-search-line"></i>
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
