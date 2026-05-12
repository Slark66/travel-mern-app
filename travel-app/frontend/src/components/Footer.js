import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">✈ Travel.</div>
              <p>Your one-stop solution for unforgettable travel experiences. Discover the world with us.</p>
              <div className="footer__socials">
                {["ri-facebook-fill", "ri-instagram-line", "ri-twitter-x-line", "ri-youtube-fill"].map((icon, i) => (
                  <a key={i} href="#!" className="social-link"><i className={icon}></i></a>
                ))}
              </div>
            </div>

            <div className="footer__links">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/tours">Tours</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </ul>
            </div>

            <div className="footer__links">
              <h4>Destinations</h4>
              <ul>
                <li><a href="#!">Paris, France</a></li>
                <li><a href="#!">Kyoto, Japan</a></li>
                <li><a href="#!">Santorini, Greece</a></li>
                <li><a href="#!">Maldives</a></li>
              </ul>
            </div>

            <div className="footer__contact">
              <h4>Contact Us</h4>
              <div className="contact-item">
                <i className="ri-map-pin-2-line"></i>
                <span>123 Travel Street, World Tour City</span>
              </div>
              <div className="contact-item">
                <i className="ri-phone-line"></i>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <i className="ri-mail-line"></i>
                <span>hello@travel.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} Travel. All rights reserved. Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
