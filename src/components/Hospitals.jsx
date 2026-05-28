import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <span className="logo-icon">M</span>
        <span className="logo-text">Medico<span className="logo-highlight">Tourism</span></span>
      </Link>

      <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/specialties" onClick={closeMenu}>Specialties</Link></li>
        <li><Link to="/hospitals" onClick={closeMenu}>Hospitals</Link></li>
        <li><Link to="/doctors" onClick={closeMenu}>Doctors</Link></li>
        <li><Link to="/why-india" onClick={closeMenu}>Why India</Link></li>
        <li><Link to="/patient-stories" onClick={closeMenu}>Patient Stories</Link></li>
        <li><Link to="/blog" onClick={closeMenu}>Blog</Link></li>
      </ul>

      <div className="navbar-actions">
        <a href="tel:+911234567890" className="navbar-phone">
          📞 +91 12345 67890
        </a>
        <button className="whatsapp-btn" aria-label="WhatsApp Us">
          <span>💬</span>
        </button>
        <button className="quote-btn">Get Free Quote</button>
        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;