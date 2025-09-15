import React from 'react';
import { motion } from 'framer-motion';
import './Loading.css';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <motion.div 
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <div style={{
              width: 60,
              height: 60,
              border: '8px solid #2ECC71',
              borderTop: '8px solid #fff',
              borderRadius: '50%',
              margin: '0 auto'
            }} />
          </motion.div>
        
        <motion.div 
          className="loading-text"
          animate={{ 
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <h3>Smart Bin X</h3>
          <p>Loading...</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Loading;
