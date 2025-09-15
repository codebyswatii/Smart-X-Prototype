import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaMobileAlt, 
  FaChartLine, 
  FaShieldAlt, 
  FaCog, 
  FaLeaf, 
  FaHeadset,
  FaClock,
  FaMapMarkerAlt
} from 'react-icons/fa';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FaMobileAlt />,
      title: "Smart Mobile App",
      description: "Track your waste collection, schedule pickups, and manage your account through our intuitive mobile application.",
      color: "#2ECC71"
    },
    {
      icon: <FaChartLine />,
      title: "Real-time Analytics",
      description: "Monitor waste generation patterns, collection efficiency, and environmental impact with detailed analytics.",
      color: "#3498DB"
    },
    {
      icon: <FaShieldAlt />,
      title: "Secure & Compliant",
      description: "Full compliance with environmental regulations and secure handling of all waste materials.",
      color: "#E74C3C"
    },
    {
      icon: <FaCog />,
      title: "Automated Systems",
      description: "IoT-enabled smart bins with automated collection scheduling and overflow detection.",
      color: "#F39C12"
    },
    {
      icon: <FaLeaf />,
      title: "Eco-friendly Process",
      description: "Sustainable waste processing with maximum recycling rates and minimal environmental impact.",
      color: "#27AE60"
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Round-the-clock customer support and emergency services for all your waste management needs.",
      color: "#9B59B6"
    }
  ];

  const stats = [
    { icon: <FaClock />, number: "15 min", label: "Average Response Time" },
    { icon: <FaMapMarkerAlt />, number: "100+", label: "Service Locations" },
    { icon: <FaChartLine />, number: "95%", label: "Efficiency Rate" },
    { icon: <FaShieldAlt />, number: "100%", label: "Compliance Rate" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="features" className="features section">
      <div className="container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Smart Features</h2>
          <p>Advanced technology for efficient waste management</p>
        </motion.div>

        <motion.div 
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="feature-icon"
                style={{ backgroundColor: feature.color }}
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              
              <motion.div 
                className="feature-overlay"
                style={{ background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)` }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="overlay-content">
                  <h4>Learn More</h4>
                  <p>Discover how this feature can benefit your business</p>
                  <motion.button 
                    className="overlay-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/*
        <motion.div 
          className="features-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="stats-container">
            <div className="stats-header">
              <h3>Performance Metrics</h3>
              <p>Real-time data showcasing our efficiency</p>
            </div>
            
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="stat-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.5 + (index * 0.1) 
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="stat-icon">
                    {stat.icon}
                  </div>
                  <div className="stat-content">
                    <h4>{stat.number}</h4>
                    <p>{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        */}

        <motion.div 
          className="features-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <div className="cta-text">
              <h3>Ready to Experience Smart Waste Management?</h3>
              <p>Join thousands of satisfied customers who have transformed their waste management with our smart solutions.</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact">
                <motion.div 
                  className="btn btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Free Trial
                </motion.div>
              </Link>
              {/*
              <Link to="/services">
                <motion.div 
                  className="btn btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View All Services
                </motion.div>
              </Link>
              */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
