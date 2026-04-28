import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Award, CreditCard } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <img src="/logo-light.svg" alt="Ekvarta Energy Solutions" style={{ height: '100px', objectFit: 'contain' }} />
          </div>
          <p className="footer-desc">
            The Best Solar ENERGY FOR YOUR HOME. Leading solar service Provider in Central India serving Domestic, Agriculture, Commercial, and Industrial needs since 2018.
          </p>
          <div className="footer-badges">
            <div className="badge">
              <Award size={20} />
              <span>Govt. Subsidy Empanelled</span>
            </div>
            <div className="badge">
              <CreditCard size={20} />
              <span>Easy Finance Available</span>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact Us</h3>
          <ul className="footer-contact">
            <li>
              <Phone className="contact-icon" size={18} />
              <div>
                <a href="tel:+918551800208">8551800208</a>, <a href="tel:+918208079925">8208079925</a>
              </div>
            </li>
            <li>
              <Mail className="contact-icon" size={18} />
              <a href="mailto:energyekvarta@gmail.com">energyekvarta@gmail.com</a>
            </li>
            <li>
              <MapPin className="contact-icon" size={18} />
              <div>
                <strong>Office 1:</strong> Pipla Phata sq., Hudkeshwar rd, Nagpur 440034.
              </div>
            </li>
            <li>
              <MapPin className="contact-icon" size={18} />
              <div>
                <strong>Office 2:</strong> At. Gumthala, Kamtre, Nagpur 441104
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Ekvarta Energy Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
