"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import labBuilding from "../../assets/photo/bala-lab-building.jpg";
import { useTheme } from "../Contexts/ThemeContext.jsx";

const BalaDentalLab = () => {
  const { theme } = useTheme();

  // Dynamic theme-based styles
  const themeStyles = {
    section:
      theme === "dark"
        ? "bg-gray-900 text-gray-100"
        : "bg-gradient-to-r from-blue-50 via-white to-gray-50 text-gray-900",
    title: theme === "dark" ? "text-white" : "text-blue-700",
    subtitle: theme === "dark" ? "text-gray-300" : "text-gray-600",
    card:
      theme === "dark"
        ? "bg-gray-800/80 border-gray-700 text-gray-200"
        : "bg-white/70 border-gray-100 text-gray-800",
    iconWrapper: theme === "dark" ? "bg-gray-700 text-cyan-400" : "bg-blue-100 text-blue-600",
  };

  return (
    <section
      id="baladentallab"
      className={`relative py-20 overflow-hidden transition-colors duration-500 ${themeStyles.section}`}
    >
      {/* ===== Decorative Background Blobs ===== */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-extrabold tracking-tight ${themeStyles.title}`}
          >
            Bala Dental Lab
          </h2>
          <p
            className={`mt-4 text-lg md:text-xl max-w-2xl mx-auto ${themeStyles.subtitle}`}
          >
            Delivering precision, innovation, and trust in every dental solution.
          </p>
          <div className="mt-2 w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* ===== Main Content ===== */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* === Image Section === */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center"
          >
            <motion.img
              src={labBuilding}
              alt="Bala Dental Lab Building"
              className="rounded-3xl shadow-2xl border-4 border-white/20"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ maxWidth: "85%", height: "auto" }}
            />
          </motion.div>

          {/* === Text + Contact Section === */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 text-start"
          >
            <h3
              className={`text-3xl font-bold mb-4 ${
                theme === "dark" ? "text-cyan-400" : "text-blue-700"
              }`}
            >
              Our Laboratory
            </h3>

            <p
              className={`mb-8 leading-relaxed text-lg ${
                theme === "dark" ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Bala Dental Lab is a state-of-the-art dental laboratory specializing in
              precision-crafted crowns, bridges, dentures, and implant restorations.
              With over 15 years of excellence, we combine modern technology and expert
              craftsmanship to deliver exceptional results for dental professionals.
            </p>

            {/* ===== Contact Card ===== */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className={`relative rounded-3xl shadow-lg p-8 border backdrop-blur-md overflow-hidden ${themeStyles.card}`}
            >
              {/* Decorative Gradient Layer */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-100/10 via-blue-100/10 to-pink-100/10 -z-10"></div>

              <h4
                className={`text-2xl font-semibold mb-6 ${
                  theme === "dark" ? "text-cyan-400" : "text-blue-700"
                }`}
              >
                Contact Us
              </h4>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-full shadow-sm ${themeStyles.iconWrapper}`}>
                    <MapPin size={20} />
                  </div>
                  <span>45 Smile Street, Madurai, Tamil Nadu, India</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-full shadow-sm ${themeStyles.iconWrapper}`}>
                    <Phone size={20} />
                  </div>
                  <span>+91 98765 43210</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-full shadow-sm ${themeStyles.iconWrapper}`}>
                    <Mail size={20} />
                  </div>
                  <span>baladentallab@gmail.com</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BalaDentalLab;
