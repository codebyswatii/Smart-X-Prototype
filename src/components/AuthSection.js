import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaUserShield, FaTimes, FaEye, FaEyeSlash } from 'react-icons/fa';
import './AuthSection.css';

const AuthSection = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    userType: 'user'
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setActiveModal(null);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
      userType: 'user'
    });
  };

  const openModal = (type) => {
    setActiveModal(type);
    setFormData({
      ...formData,
      userType: type === 'admin' ? 'admin' : 'user'
    });
  };

  const closeModal = () => {
    setActiveModal(null);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
      userType: 'user'
    });
  };

  return (
    <section className="auth-section">
      <div className="container">
        <motion.div 
          className="auth-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="auth-header">
            <h2>Get Started Today</h2>
            <p>Choose your account type to access our waste management platform</p>
          </div>

          <div className="auth-options">
            <motion.div 
              className="auth-card user-card"
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal('user')}
            >
              <div className="card-icon">
                <FaUser />
              </div>
              <h3>Customer Account</h3>
              <p>For individuals and businesses who need waste management services</p>
              <ul className="features-list">
                <li>Schedule waste pickups</li>
                <li>Track collection status</li>
                <li>View billing history</li>
                <li>Access customer support</li>
              </ul>
              <div className="card-actions">
                <button className="btn btn-primary">Sign Up</button>
                <button className="btn btn-secondary">Login</button>
              </div>
            </motion.div>

            <motion.div 
              className="auth-card admin-card"
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal('admin')}
            >
              <div className="card-icon">
                <FaUserShield />
              </div>
              <h3>Admin Account</h3>
              <p>For Smart Bin X staff and management to access the admin dashboard</p>
              <ul className="features-list">
                <li>Manage collections</li>
                <li>View analytics</li>
                <li>Customer management</li>
                <li>System configuration</li>
              </ul>
              <div className="card-actions">
                <button className="btn btn-primary">Admin Login</button>
                <button className="btn btn-secondary">Request Access</button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>
                  {activeModal === 'admin' ? 'Admin' : 'Customer'} 
                  {activeModal === 'admin' ? ' Login' : ' Account'}
                </h3>
                <button className="close-btn" onClick={closeModal}>
                  <FaTimes />
                </button>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                {activeModal === 'user' && (
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-input">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {activeModal === 'user' && (
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      placeholder="Confirm your password"
                    />
                  </div>
                )}

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    {activeModal === 'admin' ? 'Login' : 'Sign Up'}
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={closeModal}>
                    Cancel
                  </button>
                </div>

                {activeModal === 'user' && (
                  <div className="form-footer">
                    <p>Already have an account? <a href="#" onClick={() => setActiveModal('user-login')}>Login here</a></p>
                  </div>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AuthSection;
