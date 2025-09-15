import React, { useState, useEffect } from 'react';
// ...existing code...
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: 'Home', href: '/' },
    {name: 'How we work', href:'/howitworks'},
    // { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Features', href: '/features' },
    // { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' }
  ];

  // Removed separate auth items - now using single button

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone className="icon" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <FaEnvelope className="icon" />
                <span>info@smartbinx.com</span>
              </div>
              <div className="contact-item">
                <FaMapMarkerAlt className="icon" />
                <span>123 Green Street, Eco City</span>
              </div>
            </div>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">Twitter</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo-link">
              <div className="logo">
                <img src="/smartbinx-logo.png" alt="SmartBinX Logo" className="logo-image" />
                <div className="logo-text">
                  <h2>SmartBinX</h2>
                  <span>Next-Gen Waste Segregation</span>
                </div>
              </div>
            </Link>

            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <ul className="nav-list">
                {menuItems.map((item) => (
                  <li 
                    key={item.name}
                    className="nav-item"
                  >
                    <Link 
                      to={item.href} 
                      className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {/* Mobile Action Buttons */}
              <div className="mobile-actions">
                <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                  <div className="mobile-auth-btn">
                    Login / Sign Up
                  </div>
                </Link>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  <div className="mobile-quote-btn">
                    Get Quote
                  </div>
                </Link>
              </div>
            </nav>

            <div className="header-actions">
              <Link to="/auth">
                <div className="auth-btn">
                  Login / Sign Up
                </div>
              </Link>
              <Link to="/contact">
                <div className="btn btn-primary">
                  Get Quote
                </div>
              </Link>
            </div>

            <button 
              className="menu-toggle"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
