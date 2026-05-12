import React, { useState } from "react";
import TourCard from "../components/TourCard";
import useFetch from "../hooks/useFetch";
import "./Tours.css";

const LIMIT = 8;

const Tours = () => {
  const [page, setPage] = useState(0);
  const { data: tours, loading, error } = useFetch(`/api/tours?page=${page}&limit=${LIMIT}`);

  return (
    <div className="tours-page">
      <div className="tours-page__hero">
        <div className="tours-page__hero-content">
          <h1>All <span>Tours</span></h1>
          <p>Explore our complete collection of world-class travel experiences</p>
        </div>
      </div>

      <div className="container tours-page__content">
        {loading && <div className="spinner"><div></div></div>}
        {error && <div className="error-msg"><i className="ri-error-warning-line"></i> {error}</div>}

        {!loading && tours && (
          <>
            <p className="tours-count">Showing {tours.length} tours</p>
            <div className="tours-grid">
              {tours.map((tour) => (
                <TourCard key={tour._id} tour={tour} />
              ))}
            </div>

            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => setPage((p) => Math.max(p - 1, 0))}
                disabled={page === 0}
              >
                <i className="ri-arrow-left-line"></i> Previous
              </button>
              <span className="page-num">Page {page + 1}</span>
              <button
                className="page-btn"
                onClick={() => setPage((p) => p + 1)}
                disabled={tours.length < LIMIT}
              >
                Next <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Tours;
