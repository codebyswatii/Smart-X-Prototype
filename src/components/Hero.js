import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaRecycle, FaTruck, FaLeaf, FaUsers } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <div className="floating-elements">
          <motion.div 
            className="floating-icon icon-1"
            variants={floatingVariants}
            animate="animate"
          >
            <FaRecycle />
          </motion.div>
          <motion.div 
            className="floating-icon icon-2"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
          >
            <FaTruck />
          </motion.div>
          <motion.div 
            className="floating-icon icon-3"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2 }}
          >
            <FaLeaf />
          </motion.div>
          <motion.div 
            className="floating-icon icon-4"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5 }}
          >
            <FaUsers />
          </motion.div>
        </div>
      </div>

      <div className="container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.span 
              className="hero-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              🌱 Eco-Friendly Solutions
            </motion.span>
            
            <motion.h1 
              className="hero-title"
              variants={itemVariants}
            >
              Smart Waste
              <span className="highlight"> Management</span>
              <br />
              for a Cleaner Future
            </motion.h1>
            
            <motion.p 
              className="hero-description"
              variants={itemVariants}
            >
              Professional waste disposal services with cutting-edge technology. 
              We make waste management simple, efficient, and environmentally responsible.
            </motion.p>
            
            <motion.div 
              className="hero-actions"
              variants={itemVariants}
            >
              <Link to="/services">
                <motion.div 
                  className="btn btn-primary hero-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Our Services
                </motion.div>
              </Link>
              <Link to="/contact">
                <motion.div 
                  className="btn btn-secondary hero-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Free Quote
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-image"
            variants={itemVariants}
          >
            <div className="hero-image-container">
              <motion.div 
                className="hero-card"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="card-header">
                  <div className="card-icon">
                    <FaRecycle />
                  </div>
                  <h3>Smart Collection</h3>
                </div>
                <div className="card-content">
                  <div className="stats">
                    
                    <div className="stat">
                      <span className="stat-number">24/7</span>
                      <span className="stat-label">Monitoring</span>
                    </div>
                    <div className="stat">
                      {/* <span className="stat-number">99%</span>
                      <span className="stat-label">Efficiency</span> */}
                    </div>
                    <div className="stat">
                      <span className="stat-number">100%</span>
                      <span className="stat-label">Eco-Friendly</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
{/* 
        <motion.div 
          className="hero-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="stat-item">
            <motion.div 
              className="stat-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <FaTruck />
            </motion.div>
            <div className="stat-content">
              <h4>500+</h4>
              <p>Collections Daily</p>
            </div>
          </div>
          <div className="stat-item">
            <motion.div 
              className="stat-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <FaUsers />
            </motion.div>
            <div className="stat-content">
              <h4>10,000+</h4>
              <p>Happy Customers</p>
            </div>
          </div>
          <div className="stat-item">
            <motion.div 
              className="stat-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <FaLeaf />
            </motion.div>
            <div className="stat-content">
              <h4>95%</h4>
              <p>Recycling Rate</p>
            </div>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Hero;
