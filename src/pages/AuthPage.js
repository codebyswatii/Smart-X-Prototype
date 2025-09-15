import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUser, FaUserShield, FaEye, FaEyeSlash, FaArrowLeft, FaRecycle } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/Loading';
import './AuthPage.css';

const AuthPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'user'
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle authentication logic here
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      userType: userType
    });
  };

  const selectUserType = (type) => {
    setUserType(type);
    setFormData({
      ...formData,
      userType: type
    });
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="auth-page"
    >
      <Header />
      
      <div className="auth-container">
        <div className="auth-background">
          <div className="floating-elements">
            <motion.div 
              className="floating-icon icon-1"
              animate={{ 
                y: [-20, 20, -20],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <FaRecycle />
            </motion.div>
            <motion.div 
              className="floating-icon icon-2"
              animate={{ 
                y: [20, -20, 20],
                rotate: [360, 180, 0]
              }}
              transition={{ 
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            >
              <FaUser />
            </motion.div>
            <motion.div 
              className="floating-icon icon-3"
              animate={{ 
                y: [-15, 15, -15],
                rotate: [0, -180, -360]
              }}
              transition={{ 
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 4
              }}
            >
              <FaUserShield />
            </motion.div>
          </div>
        </div>

        <div className="auth-content">
          <motion.div 
            className="auth-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="auth-header">
              <Link to="/" className="back-btn">
                <FaArrowLeft />
                Back to Home
              </Link>
              
              <div className="auth-title">
                <h1>
                  {isLogin ? 'Welcome Back!' : 'Create Account'}
                </h1>
                <p>
                  {isLogin 
                    ? 'Sign in to your Smart Bin X account' 
                    : 'Join Smart Bin X and start managing waste efficiently'
                  }
                </p>
              </div>

              <div className="auth-mode-toggle">
                <button 
                  className={`toggle-btn ${isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button 
                  className={`toggle-btn ${!isLogin ? 'active' : ''}`}
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="user-type-selection">
              <h3>Select Account Type</h3>
              <div className="type-options">
                <motion.div 
                  className={`type-card ${userType === 'user' ? 'selected' : ''}`}
                  onClick={() => selectUserType('user')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="type-icon">
                    <FaUser />
                  </div>
                  <h4>Customer</h4>
                  <p>For individuals and businesses</p>
                </motion.div>

                <motion.div 
                  className={`type-card ${userType === 'admin' ? 'selected' : ''}`}
                  onClick={() => selectUserType('admin')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="type-icon">
                    <FaUserShield />
                  </div>
                  <h4>Admin</h4>
                  <p>For Smart Bin X staff</p>
                </motion.div>
              </div>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    key="name-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="form-group"
                  >
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required={!isLogin}
                      placeholder="Enter your full name"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email address"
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

              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    key="confirm-password-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="form-group"
                  >
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required={!isLogin}
                      placeholder="Confirm your password"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button 
                type="submit" 
                className="submit-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </motion.button>

              <div className="form-footer">
                <p>
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                  <button 
                    type="button" 
                    className="link-btn"
                    onClick={toggleAuthMode}
                  >
                    {isLogin ? 'Sign Up' : 'Sign In'}
                  </button>
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <Footer />
    </motion.div>
  );
};

export default AuthPage;
