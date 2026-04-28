import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/logo.svg" alt="Ekvarta Energy Solutions" style={{ height: '90px', objectFit: 'contain' }} />
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          {navLinks.map((link, index) => (
            <li className="nav-item" key={index}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? 'nav-links active' : 'nav-links'}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}

          <li className="nav-item">
            <Link
              to="/contact"
              className={location.pathname === '/contact' ? 'nav-links active' : 'nav-links'}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
          
          <li className="nav-item mobile-btn">
            <Link to="/contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>
              Get a Quote
            </Link>
          </li>
        </ul>
        <div className="navbar-btn">
          <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
