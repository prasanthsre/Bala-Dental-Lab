import React from "react";
import { motion } from "framer-motion";
import ai from "..//..//assets/photo/bala-lab-building.jpg"; 

// ⚙️ Rename to avoid conflict with imported component
const AdvancedDentalSection = () => {
  return (
    <section
      id="musttry"
      className="relative bg-gradient-to-r from-blue-50 via-white to-gray-50 py-20 overflow-hidden"
    >
      {/* Decorative Background Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-600 flex items-center justify-center gap-3">
            <i className="bi bi-search-heart-fill text-red-500"></i>
               Bala Dental Lab
          </h2>
          <p className="text-gray-600 mt-3 text-lg md:text-xl max-w-2xl mx-auto">
            Bringing innovative,   dental solutions to elevate your
            practice and improve patient care.
          </p>
        </motion.div>

        {/* Content Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Image Column */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex justify-center"
          >
            <motion.img
              src={ai}
              alt="AI Dental"
              className="rounded-3xl shadow-2xl"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ maxWidth: "80%", height: "auto" }}
            />
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-start"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
              Advanced Dental Solutions
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              Transform your dental practice with our cutting-edge solutions.
              From diagnostics to patient care, experience seamless integration
              and smart automation for a futuristic dental experience.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all"
            >
              <i className="bi bi-basket-fill mr-2"></i> Order Now
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AdvancedDentalSection;
