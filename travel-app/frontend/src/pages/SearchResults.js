import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import TourCard from "../components/TourCard";
import "./Tours.css";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const city = searchParams.get("city") || "";
  const distance = searchParams.get("distance") || "";
  const maxGroupSize = searchParams.get("maxGroupSize") || "";

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (city) query.append("city", city);
        if (distance) query.append("distance", distance);
        if (maxGroupSize) query.append("maxGroupSize", maxGroupSize);

        const res = await fetch(`/api/tours?${query.toString()}`);
        const data = await res.json();
        setResults(data.data || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [city, distance, maxGroupSize]);

  return (
    <div className="tours-page">
      <div className="tours-page__hero">
        <div className="tours-page__hero-content">
          <h1>Search <span>Results</span></h1>
          <p>
            {city && `Location: "${city}" · `}
            {distance && `Max ${distance}km · `}
            {maxGroupSize && `Min ${maxGroupSize} people`}
          </p>
        </div>
      </div>

      <div className="container tours-page__content">
        {loading && <div className="spinner"><div></div></div>}

        {!loading && results.length === 0 && (
          <div className="no-bookings">
            <i className="ri-search-line"></i>
            <h3>No tours found</h3>
            <p>Try adjusting your search filters.</p>
            <Link to="/tours" className="btn btn-primary">Browse All Tours</Link>
          </div>
        )}

        {!loading && results.length > 0 && (
          <>
            <p className="tours-count">{results.length} tour{results.length !== 1 ? "s" : ""} found</p>
            <div className="tours-grid">
              {results.map((tour) => (
                <TourCard key={tour._id} tour={tour} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
