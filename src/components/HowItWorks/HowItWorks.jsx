import React from "react";
import "./HowItWorks.css";
import { FaHome, FaUserCheck, FaDumpster, FaMobileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <FaHome className="step-icon" />,
    title: "Household Segregation & QR Scan",
    description:
      "Each household segregates wet & dry waste. Waste is linked to the family through QR code scanning.",
  },
  {
    icon: <FaUserCheck className="step-icon" />,
    title: "Collector Visit with Smart Bin",
    description:
      "Collector carries a portable smart bin. If segregation is wrong → alert triggered & corrected. If right → points rewarded.",
  },
  {
    icon: <FaDumpster className="step-icon" />,
    title: "Area-Level Bin & Monitoring",
    description:
      "Waste is transferred to area-level smart bins with IoT sensors. Fill levels tracked in real time, alerts sent to municipality.",
  },
  {
    icon: <FaMobileAlt className="step-icon" />,
    title: "App/Website Tracking & Rewards",
    description:
      "Citizens track compliance reports & rewards. Municipality dashboard shows real-time data & segregation trends.",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works" id="how-it-works">
      <h2>How We Work</h2>
      <div className="steps-container">
        {steps.map((step, index) => (
          <motion.div
            className="step-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {step.icon}
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
