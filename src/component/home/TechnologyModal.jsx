"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { useTheme } from "../Contexts/ThemeContext.jsx";

export default function TechnologyModal({ techId, onClose }) {
  const { theme } = useTheme();

  // ===== THEME STYLES =====
  const themeStyles = {
    background: theme === "dark" ? "bg-gray-900" : "bg-white",
    text: theme === "dark" ? "text-gray-100" : "text-gray-900",
    subtext: theme === "dark" ? "text-gray-300" : "text-gray-700",
    border: theme === "dark" ? "border-gray-700" : "border-gray-200",
    card: theme === "dark" ? "bg-gray-800" : "bg-gray-50",
    cardHover: theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100",
    buttonSecondary:
      theme === "dark"
        ? "bg-gray-800 text-gray-200 hover:bg-gray-700"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200",
  };

  // ===== TECHNOLOGY DATA =====
  const techDetails = {
    "gk-printer": {
      title: "UniFormation GK Printer",
      subtitle: "High-Precision 3D Printing",
      description:
        "A professional-grade 3D printer designed for dental and metal modeling applications. It combines ultra-fine accuracy, rapid build speed, and a durable construction to deliver exceptional print quality every time.",
      gradient: "from-cyan-500 to-blue-600",
      specifications: [
        { label: "Layering", value: "Ultra HD" },
        { label: "Laser Power", value: "400W" },
        { label: "Speed", value: "7m/s" },
        { label: "Precision", value: "±20µm" },
      ],
      features: ["Exceptional surface quality", "Fast build speed", "Industrial-grade reliability"],
      applications: ["Dental models", "Metal frameworks", "Precision prototypes"],
    },
    "ratin-m150": {
      title: "Ratin M150",
      subtitle: "Advanced 5-Axis Milling System",
      description:
        "The Ratin M150 offers intelligent tool management and a high-speed spindle for smooth, efficient, and accurate milling of dental and medical components.",
      gradient: "from-teal-500 to-cyan-600",
      specifications: [
        { label: "Axes", value: "5-Axis" },
        { label: "Spindle Speed", value: "60,000 RPM" },
        { label: "Modes", value: "Wet & Dry" },
        { label: "Tool Stations", value: "8" },
      ],
      features: ["High-speed spindle", "Smart tool management", "Multi-material capability"],
      applications: ["Zirconia crowns", "Implant frameworks", "Custom abutments"],
    },
    "medit-scan": {
      title: "Medit Scanner",
      subtitle: "High-Accuracy 3D Dental Scanning",
      description:
        "The Medit Scanner delivers fast, detailed 3D digital impressions for seamless CAD/CAM workflows, featuring automatic calibration and cloud connectivity.",
      gradient: "from-blue-500 to-indigo-600",
      specifications: [
        { label: "Scanning Type", value: "Digital 3D" },
        { label: "Calibration", value: "Auto" },
        { label: "Capture", value: "Full 3D" },
        { label: "Connectivity", value: "Cloud Sync" },
      ],
      features: ["Fast scanning", "AI-enhanced accuracy", "Cloud integration"],
      applications: ["Digital impressions", "Orthodontic analysis", "Restoration design"],
    },
    "upcera-scan": {
      title: "Upcera Scanning System",
      subtitle: "High-Definition Dental Scanning",
      description:
        "Upcera’s advanced scanning technology provides ultra-detailed 3D data capture for zirconia frameworks, crowns, and bridges — ensuring precision and speed in every scan.",
      gradient: "from-purple-500 to-pink-500",
      specifications: [
        { label: "Sensor", value: "4K" },
        { label: "Accuracy", value: "0.01mm" },
        { label: "Stitching", value: "Automatic" },
        { label: "Speed", value: "High-Speed Capture" },
      ],
      features: ["4K precision scanning", "Auto stitching", "Rapid data capture"],
      applications: ["Crowns & bridges", "Zirconia frameworks", "Full-arch restorations"],
    },
    "arum-5x-300d": {
      title: "Arum 5X-300D Milling Machine",
      subtitle: "Compact 5-Axis Milling Power",
      description:
        "The Arum 5X-300D is a compact yet powerful 5-axis milling unit designed for zirconia, PMMA, and metal applications, offering precision, stability, and high-speed performance.",
      gradient: "from-green-500 to-emerald-600",
      specifications: [
        { label: "Axes", value: "5-Axis" },
        { label: "Modes", value: "Dry & Wet" },
        { label: "Tool Change", value: "Automatic" },
        { label: "Spindle Speed", value: "High RPM" },
      ],
      features: ["Compact design", "Multi-material support", "High-speed performance"],
      applications: ["Zirconia crowns", "Metal frameworks", "PMMA restorations"],
    },
  };

  const details = techDetails[techId] || techDetails["gk-printer"];

  // ===== COMPONENT RENDER =====
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`${themeStyles.background} rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl transition-colors duration-500 custom-scrollbar`}
      >
        {/* ===== HEADER ===== */}
        <div
          className={`relative h-32 sm:h-40 bg-gradient-to-br ${details.gradient} flex items-center justify-between px-6 py-4 rounded-t-2xl`}
        >
          <div className="z-10 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
              {details.title}
            </h2>
            <p className="opacity-90 text-sm sm:text-base">{details.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-full backdrop-blur-sm transition"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* ===== BODY ===== */}
        <div className="p-6 sm:p-8 space-y-10">
          {/* Description */}
          <section>
            <h3 className={`text-lg font-semibold mb-2 ${themeStyles.text}`}>Overview</h3>
            <p className={`text-base leading-relaxed ${themeStyles.subtext}`}>
              {details.description}
            </p>
          </section>

          {/* Specifications */}
          <section>
            <h3 className={`text-lg font-semibold mb-3 ${themeStyles.text}`}>
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {details.specifications.map((spec, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-4 border text-sm shadow-sm transition ${themeStyles.card} ${themeStyles.cardHover} ${themeStyles.border}`}
                >
                  <p className="font-medium text-cyan-600">{spec.label}</p>
                  <p className={`text-base font-semibold ${themeStyles.text}`}>
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section>
            <h3 className={`text-lg font-semibold mb-3 ${themeStyles.text}`}>
              Key Features
            </h3>
            <ul className="space-y-2">
              {details.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-500 mt-0.5" />
                  <span className={themeStyles.subtext}>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Applications */}
          <section
            className={`rounded-xl p-5 bg-gradient-to-br ${details.gradient} text-white shadow-lg`}
          >
            <h3 className="text-lg font-semibold mb-3">Applications</h3>
            <ul className="space-y-1 text-sm">
              {details.applications.map((app, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-3 pt-6 border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
          >
            <button
              className={`flex-1 py-3 font-semibold rounded-lg text-white bg-gradient-to-r ${details.gradient} hover:shadow-lg transition`}
            >
              Request Information
            </button>
            <button
              onClick={onClose}
              className={`flex-1 py-3 font-semibold rounded-lg transition ${themeStyles.buttonSecondary}`}
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>

      {/* ===== CUSTOM SCROLLBAR ===== */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(120, 120, 120, 0.4);
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(120, 120, 120, 0.6);
        }
      `}</style>
    </motion.div>
  );
}
