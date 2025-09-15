import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaRecycle, 
  FaTruck, 
  FaLeaf, 
  FaTrash, 
  FaBatteryHalf, 
  FaCog,
  FaShieldAlt,
  FaChartLine
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaRecycle />,
      title: "Waste Collection",
      description: "Regular scheduled pickups for residential and commercial properties with smart routing optimization.",
      features: ["Daily/Weekly Pickups", "Smart Scheduling", "Real-time Tracking"]
    },
    {
      icon: <FaLeaf />,
      title: "Recycling Services",
      description: "Comprehensive recycling programs for paper, plastic, metal, and organic materials.",
      features: ["Material Sorting", "Eco-friendly Processing", "Certified Recycling"]
    },
    {
      icon: <FaTruck />,
      title: "Hazardous Waste",
      description: "Safe disposal of hazardous materials with proper handling and environmental compliance.",
      features: ["Licensed Disposal", "Safety Protocols", "Documentation"]
    },
    {
      icon: <FaTrash />,
      title: "Bulk Waste Removal",
      description: "Large item pickup and disposal services for furniture, appliances, and construction debris.",
      features: ["Heavy Item Pickup", "Construction Debris", "Furniture Disposal"]
    },
    {
      icon: <FaBatteryHalf />,
      title: "Electronic Waste",
      description: "Secure disposal of electronic devices with data destruction and environmental safety.",
      features: ["Data Destruction", "Component Recovery", "Secure Handling"]
    },
    {
      icon: <FaCog />,
      title: "Smart Solutions",
      description: "IoT-enabled waste management with sensors, monitoring, and automated collection.",
      features: ["Smart Sensors", "IoT Monitoring", "Automated Alerts"]
    }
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
    <section id="services" className="services section">
      <div className="container">
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Our Services</h2>
          <p>Comprehensive waste management solutions tailored to your needs</p>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div 
                className="service-icon"
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <motion.li 
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: featureIndex * 0.1 
                    }}
                    viewport={{ once: true }}
                  >
                    <span className="feature-icon">✓</span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
              
              <Link to="/contact">
                <motion.div 
                  className="service-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="services-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <div className="cta-text">
              <h3>Need Custom Solutions?</h3>
              <p>We provide tailored waste management services for businesses of all sizes</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact">
                <motion.div 
                  className="btn btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Custom Quote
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

        <motion.div 
          className="services-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="stat-icon">
                <FaShieldAlt />
              </div>
              <div className="stat-content">
                <h4>100%</h4>
                <p>Compliance Rate</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="stat-icon">
                <FaChartLine />
              </div>
              <div className="stat-content">
                <h4>24/7</h4>
                <p>Monitoring</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="stat-icon">
                <FaLeaf />
              </div>
              <div className="stat-content">
                <h4>95%</h4>
                <p>Recycling Rate</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
