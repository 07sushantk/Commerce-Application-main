import React from "react";
import { Link } from "react-router-dom";
import "../comp_css/Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-grid">
        <div className="footer-section">
          <h4>Policy Info</h4>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Sale</li>
            <li>Terms of Use</li>
            <li>Report Abuse</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Sitemap</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>ShopZone</h4>
          <ul>
            <li>Sell on ShopZone</li>
            <li>Advertise</li>
            <li>Media Enquiries</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Popular Links</h4>
          <ul>
            <li>Top Products</li>
            <li>Groceries</li>
            <li>Electronics</li>
            <li>Fashion</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Newsletter</h4>
          <div className="subscribe-box">
            <input type="text" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
          <p style={{ fontSize: "12px", color: "#7a9ab5" }}>Get updates on promotions and coupons</p>
          <p className="admin-link">
            <Link to="/admin-Login">Admin Access</Link>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} ShopZone. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
