import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Zap, Image, Mail, Info } from 'lucide-react';
import './MobileNav.css';

const MobileNav = () => {
  return (
    <nav className="mobile-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? "mobile-nav-item active" : "mobile-nav-item"}>
        <Home size={22} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/services" className={({ isActive }) => isActive ? "mobile-nav-item active" : "mobile-nav-item"}>
        <Zap size={22} />
        <span>Services</span>
      </NavLink>
      <NavLink to="/gallery" className={({ isActive }) => isActive ? "mobile-nav-item active" : "mobile-nav-item"}>
        <Image size={22} />
        <span>Gallery</span>
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? "mobile-nav-item active" : "mobile-nav-item"}>
        <Info size={22} />
        <span>About</span>
      </NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? "mobile-nav-item active" : "mobile-nav-item"}>
        <Mail size={22} />
        <span>Contact</span>
      </NavLink>
    </nav>
  );
};

export default MobileNav;
