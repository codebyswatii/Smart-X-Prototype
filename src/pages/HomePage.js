import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/Loading';
import Hero from '../components/Hero';
import { FaRecycle, FaTruck, FaLeaf, FaUsers, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import './HomePage.css';
import './OurMotto.css';
import HowItWorks from "../components/HowItWorks/HowItWorks";

const HomePage = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  const quickStats = [
  // { icon: <FaTruck />, number: "500+", label: "Daily Collections" },
  // { icon: <FaUsers />, number: "10K+", label: "Happy Customers" },
  // { icon: <FaLeaf />, number: "95%", label: "Recycling Rate" },
  // { icon: <FaShieldAlt />, number: "100%", label: "Compliance" }
  ];

  // const quickServices = [
  // { title: "Waste Collection", description: "Regular scheduled pickups", icon: <FaRecycle /> },
  // { title: "Recycling Services", description: "Eco-friendly processing", icon: <FaLeaf /> },
  // { title: "Smart Solutions", description: "IoT-enabled smart bins with automated collection scheduling and monitoring.", icon: <FaChartLine /> }
  // ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />
      <Hero />
      {/* Quick Stats Section */}
      {/* <section className="quick-stats">
        <div className="container">
          <motion.div 
            className="stats-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {quickStats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <h3>{stat.number}</h3>
                  
                  <p>{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/*
      Quick Services Preview
      <section className="quick-services">
        ...existing code...
      </section>
      */}

      {/* Our Motto Section */}
      <section className="our-motto">
        <div className="container">
          <motion.div 
            className="motto-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Motto</h2>
            <p>
              "We're building AI for humans with humans"
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Integration Popup */}
      {showPopup && (
        <div className="ai-popup">
          <div className="ai-popup-content">
            <h3>Welcome!</h3>
            <p>We aim to integrate AI with humans and not to replace humans</p>
            <button onClick={() => setShowPopup(false)}>Continue</button>
          </div>
        </div>
      )}

      {/* Authentication moved to dedicated page */}

      {/* Quick Contact */}
      <section className="quick-contact">
        <div className="container">
          <motion.div 
            className="contact-preview"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="contact-content">
              <h2>Ready to Get Started?</h2>
                <p>Contact us today for a free consultation and quote</p>
              <div className="contact-actions">
                <Link to="/contact">
                  <motion.div 
                    className="btn btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get Free Quote
                  </motion.div>
                </Link>
                <a href="tel:+15551234567">
                  <motion.div 
                    className="btn btn-secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Call Now
                  </motion.div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <div className="contact-footer-gap"></div>

      <Footer />
    </motion.div>
  );
};

export default HomePage;
