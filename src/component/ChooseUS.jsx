"use client";

import { motion } from "framer-motion";
import { Award, Target, Users, Zap } from "lucide-react";
import { useTheme } from "../component/Contexts/ThemeContext.jsx";

export default function ChooseUS() {
  const { theme } = useTheme();

  // Theme-based styles
  const themeStyles = {
    section:
      theme === "dark"
        ? "bg-gray-900 text-gray-100"
        : "bg-gradient-to-b from-white via-cyan-50/20 to-blue-50/20 text-gray-900",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
    text: theme === "dark" ? "text-gray-300" : "text-gray-700",
    card: theme === "dark" ? "bg-gray-800/60 border-gray-700" : "bg-white/60 border-gray-200",
  };

  const features = [
    {
      icon: Award,
      title: "Excellence",
      description:
        "Over two decades of craftsmanship delivering world-class restorations.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description:
        "Powered by next-gen CAD-CAM and DMLS technology for superior accuracy.",
    },
    {
      icon: Target,
      title: "Precision",
      description:
        "Meticulous attention to detail ensures unmatched fit and aesthetics.",
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Trusted by dental professionals worldwide for quality and reliability.",
    },
  ];

  return (
    <section
      className={`relative py-20 overflow-hidden transition-colors duration-500 ${themeStyles.section}`}
    >
      {/* Floating gradient blobs */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-0 left-0 w-72 h-72 bg-cyan-400/30 blur-3xl rounded-full"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/30 blur-3xl rounded-full"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== TITLE SECTION ===== */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2
            className={`text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight ${themeStyles.title}`}
          >
            Who We Are
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-cyan-600 to-blue-600 mx-auto mb-5 origin-left"
          />
          <p
            className={`text-lg sm:text-xl font-medium ${themeStyles.subtitle}`}
          >
            Crafting dental excellence through innovation, precision, and trust.
          </p>
        </motion.div>

        {/* ===== CONTENT SECTION ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
          {/* LEFT TEXT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h3
              className={`text-3xl sm:text-4xl font-bold ${themeStyles.title}`}
            >
              Merging Tradition with Technology
            </h3>
            <p className={`text-lg leading-relaxed ${themeStyles.text}`}>
              Bala Dental Lab (BDL) blends years of craftsmanship with the latest
              dental technology to deliver precise, aesthetic, and long-lasting
              restorations. From Zirconia and DMLS to CAD-CAM solutions, we
              ensure every product meets international standards.
            </p>
            <p className={`text-lg leading-relaxed ${themeStyles.text}`}>
              Our commitment to innovation, biocompatibility, and client trust
              makes BDL the preferred partner for dental professionals seeking
              consistent quality and exceptional support.
            </p>
          </motion.div>

          {/* RIGHT FEATURE CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ rotate: 1 }}
              className="relative bg-gradient-to-br from-cyan-600 to-blue-600 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-lg border border-white/10"
            >
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-5">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(255,255,255,0.12)",
                    }}
                    className="bg-white/10 rounded-2xl p-4 sm:p-5 shadow-md transition-transform duration-300 cursor-pointer backdrop-blur-sm"
                  >
                    <feature.icon className="w-8 h-8 text-white mb-2" />
                    <h4 className="text-base font-semibold text-white mb-0.5">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-cyan-50">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
