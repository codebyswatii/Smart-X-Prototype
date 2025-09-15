import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaLeaf, 
  FaRecycle, 
  FaUsers, 
  FaAward, 
  FaShieldAlt, 
  FaLightbulb,
  FaCheckCircle
} from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaLeaf />,
      title: "Environmental Responsibility",
      description: "Committed to sustainable practices and reducing environmental impact through innovative waste management solutions."
    },
    {
      icon: <FaRecycle />,
      title: "Innovation & Technology",
      description: "Leveraging cutting-edge technology and smart systems to optimize waste collection and processing efficiency."
    },
    {
      icon: <FaUsers />,
      title: "Community Focus",
      description: "Building stronger communities through responsible waste management and environmental education programs."
    },
    {
      icon: <FaAward />,
      title: "Excellence & Quality",
      description: "Delivering exceptional service quality with certified processes and continuous improvement initiatives."
    }
  ];

  const achievements = [
    { number: "15+", label: "Years Experience" },
    { number: "50K+", label: "Tons Recycled" },
    { number: "100+", label: "Cities Served" },
    { number: "99%", label: "Customer Satisfaction" }
  ];

  const features = [
    "Smart waste collection scheduling",
    "Real-time monitoring and tracking",
    "Eco-friendly disposal methods",
    "24/7 customer support",
    "Compliance with all regulations",
    "Data-driven optimization"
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
    <section id="about" className="about section">
      <div className="container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-text">
            <motion.div 
              className="section-title"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>About Smart Bin X</h2>
              <p>Leading the future of sustainable waste management</p>
            </motion.div>

            <motion.div 
              className="about-description"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p>
                Smart Bin X has been at the forefront of waste management innovation for over 15 years. 
                We combine cutting-edge technology with environmental responsibility to deliver 
                comprehensive waste solutions that benefit both our clients and the planet.
              </p>
              <p>
                Our mission is to transform how communities handle waste through smart technology, 
                sustainable practices, and exceptional service. We believe that efficient waste 
                management is not just a service—it's a commitment to a cleaner, greener future.
              </p>
            </motion.div>

            <motion.div 
              className="about-features"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3>Why Choose Us?</h3>
              <ul className="features-list">
                {features.map((feature, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.6 + (index * 0.1) 
                    }}
                    viewport={{ once: true }}
                  >
                    <FaCheckCircle className="feature-icon" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div 
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="image-container">
              <div className="main-image">
                <div className="image-placeholder">
                  <FaRecycle className="placeholder-icon" />
                  <span>Smart Waste Management</span>
                </div>
              </div>
              <div className="floating-cards">
                <motion.div 
                  className="floating-card card-1"
                  animate={{ 
                    y: [-10, 10, -10],
                    rotate: [-2, 2, -2]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <FaShieldAlt className="card-icon" />
                  <div className="card-content">
                    <h4>Certified</h4>
                    <p>ISO 14001</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="floating-card card-2"
                  animate={{ 
                    y: [10, -10, 10],
                    rotate: [2, -2, 2]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                >
                  <FaLightbulb className="card-icon" />
                  <div className="card-content">
                    <h4>Innovation</h4>
                    <p>Smart Tech</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="values-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="section-title"
            variants={itemVariants}
          >
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="value-card"
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="value-icon"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {value.icon}
                </motion.div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          className="achievements-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <motion.div 
                key={index}
                className="achievement-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1 
                }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <h3>{achievement.number}</h3>
                <p>{achievement.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
