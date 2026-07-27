import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="job-footer">
      <div className="job-footer-container">

        <div className="job-footer-box">
          <h2>Rejuvine Souls</h2>
          <p>
            Find your dream job with India's leading job portal.
            Search thousands of opportunities from top companies.
          </p>
        </div>

        <div className="job-footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Jobs</li>
            <li>Companies</li>
            <li>Profile</li>
          </ul>
        </div>

        <div className="job-footer-box">
          <h3>Categories</h3>

          <ul>
            <li>Frontend Developer</li>
            <li>Backend Developer</li>
            <li>Full Stack Developer</li>
            <li>UI/UX Designer</li>
          </ul>
        </div>

        <div className="job-footer-box">
          <h3>Contact</h3>

          <p><FaMapMarkerAlt /> Vellore, Tamil Nadu</p>
          <p><FaPhoneAlt /> +91 9876543210</p>
          <p><FaEnvelope /> rejuvinesouls@gmail.com</p>

          <div className="job-social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="job-footer-bottom">
        © 2026 Rejuvine Souls. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;