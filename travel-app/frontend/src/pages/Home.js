import React from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import TourCard from "../components/TourCard";
import useFetch from "../hooks/useFetch";
import "./Home.css";

const stats = [
  { icon: "ri-earth-line", value: "500+", label: "Tours Worldwide" },
  { icon: "ri-user-smile-line", value: "50K+", label: "Happy Travelers" },
  { icon: "ri-award-line", value: "15+", label: "Years Experience" },
  { icon: "ri-customer-service-line", value: "24/7", label: "Support" },
];

const whyUs = [
  { icon: "ri-shield-check-line", title: "Safe & Secure", desc: "All our tours are vetted and secured with comprehensive travel insurance for your peace of mind." },
  { icon: "ri-price-tag-3-line", title: "Best Price Guarantee", desc: "Find the same tour cheaper elsewhere? We'll match the price and give you 10% back." },
  { icon: "ri-headphone-line", title: "Expert Guides", desc: "Our certified local guides bring destinations alive with insider knowledge and passion." },
  { icon: "ri-map-2-line", title: "Curated Experiences", desc: "Hand-picked itineraries designed by travel experts to give you the ultimate adventure." },
];

const Home = () => {
  const { data: featuredTours, loading } = useFetch("/api/tours/featured");

  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__overlay"></div>
          <img
            src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1600"
            alt="Travel"
            className="hero__img"
          />
        </div>
        <div className="hero__content">
          <div className="hero__badge">🌍 Explore the World</div>
          <h1 className="hero__title">
            Find Your Next<br />
            <span>Great Adventure</span>
          </h1>
          <p className="hero__subtitle">
            Discover breathtaking destinations, hand-crafted itineraries, and unforgettable experiences. Your dream vacation is just a click away.
          </p>
          <SearchBar />
          <div className="hero__cta">
            <Link to="/tours" className="btn btn-primary">
              Explore Tours <i className="ri-compass-3-line"></i>
            </Link>
            <a href="#why-us" className="btn hero__learn-btn">
              <i className="ri-play-circle-line"></i> Why Choose Us
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="hero__stats">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <i className={s.icon}></i>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Tours */}
      <section className="featured-tours">
        <div className="container">
          <div className="section__title">
            <h2><span>Featured</span> Tours</h2>
            <p>Handpicked destinations that will take your breath away — from ancient wonders to tropical paradises.</p>
          </div>

          {loading ? (
            <div className="spinner"><div></div></div>
          ) : (
            <div className="tours-grid">
              {featuredTours?.map((tour) => (
                <TourCard key={tour._id} tour={tour} />
              ))}
            </div>
          )}

          <div className="text-center" style={{ marginTop: "48px" }}>
            <Link to="/tours" className="btn btn-primary">
              View All Tours <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us" id="why-us">
        <div className="container">
          <div className="why-us__inner">
            <div className="why-us__image">
              <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=700" alt="Travel experience" />
              <div className="why-us__exp-badge">
                <span className="exp-num">15+</span>
                <span className="exp-text">Years of<br />Experience</span>
              </div>
            </div>
            <div className="why-us__content">
              <div className="section__title" style={{ textAlign: "left", marginBottom: "36px" }}>
                <h2>Why Travel <span>With Us?</span></h2>
                <p>We've been crafting extraordinary journeys for over 15 years. Here's what sets us apart.</p>
              </div>
              <div className="why-us__grid">
                {whyUs.map((item, i) => (
                  <div key={i} className="why-card">
                    <div className="why-card__icon"><i className={item.icon}></i></div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-banner__inner">
          <div className="cta-banner__content">
            <h2>Ready for Your Next Adventure?</h2>
            <p>Join thousands of happy travelers who have explored the world with us.</p>
          </div>
          <div className="cta-banner__actions">
            <Link to="/register" className="btn btn-primary">Get Started Free</Link>
            <Link to="/tours" className="btn cta-banner__secondary">Browse Tours</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
