"use client";
import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Link } from "react-router-dom";
import { useTheme } from "../Contexts/ThemeContext.jsx"; // ✅ fixed import path

// 🖼 Replace with your actual product images
import NFT1 from "../menu/BB.jpg";
import NFT2 from "../menu/BB.jpg";
import NFT3 from "../menu/BB.jpg";
import NFT4 from "../menu/BB.jpg";

export default function Menu() {
  const nfts = [NFT1, NFT2, NFT3, NFT4];
  const { theme } = useTheme();

  // ✅ Theme Styles
  const themeStyles = {
    section: theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
    button:
      theme === "dark"
        ? "bg-gradient-to-r from-amber-500 to-yellow-400 text-black hover:shadow-amber-400/40"
        : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:shadow-cyan-500/40",
  };

  return (
    <section
      className={`relative w-full py-24 overflow-hidden transition-colors duration-500 ${themeStyles.section}`}
    >
      {/* 🌈 Animated background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-600/10 to-pink-500/10 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* 🏗️ Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* ✨ Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 uppercase tracking-wide font-semibold text-sm mb-3">
            Special Collections
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our Range of Unique Products
          </h2>
          <p
            className={`text-base sm:text-lg max-w-2xl mx-auto mb-16 ${themeStyles.subtitle}`}
          >
            Explore exclusive products with precision craftsmanship and modern
            innovation.
          </p>
        </motion.div>

        

        {/* 🚀 Explore Products Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Link to="/ProductPortfolio">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 ${themeStyles.button}`}
            >
              Product Explore
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
