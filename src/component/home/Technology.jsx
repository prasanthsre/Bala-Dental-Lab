"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TechnologyModal from "./TechnologyModal";
import { useTheme } from "../Contexts/ThemeContext.jsx";

// ✅ Use hyphens instead of spaces in file names
import Tech1 from "../../assets/Technology/UniFormation GK Printer.jpg";
import Tech2 from "../../assets/Technology/Ratin M150.webp";
import Tech3 from "../../assets/Technology/MeditScan.jpg";
import Tech4 from "../../assets/Technology/UpceraScanning.webp";
import Tech5 from "../../assets/Technology/w_5X-300.jpg";

export default function Technology() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedTech, setSelectedTech] = useState(null);
  const { theme } = useTheme();

  // ===== THEME STYLES =====
  const themeStyles = {
    section:
      theme === "dark"
        ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white"
        : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
    card:
      theme === "dark"
        ? "bg-gray-800/80 border-gray-700"
        : "bg-white border-gray-200",
    cardText: theme === "dark" ? "text-gray-300" : "text-gray-700",
    button:
      theme === "dark"
        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
        : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white",
  };

  // ===== TECHNOLOGY DATA =====
  const technologies = [
     {
      id: "arum-5x-300d",
      title: "Arum 5X-300D Milling Machine",
      image: Tech5,
      shortDescription:
        "A compact yet powerful 5-axis milling unit designed for zirconia, PMMA, and metal materials—delivering consistent, precise, and high-speed results.",
      specs: ["5-Axis", "Dry/Wet Modes", "Automatic Tool Change", "High RPM"],
      gradient: "from-green-500 to-emerald-600",
    },
        {
      id: "riton-m150",
      title: "Riton M150",
      image: Tech2,
      shortDescription:
        "An advanced 5-axis milling system equipped with intelligent tool management and a high-speed spindle for efficient, precise production.",
      specs: ["5-Axis System", "60,000 RPM", "Wet & Dry", "8 Tool Stations"],
      gradient: "from-teal-500 to-cyan-600",
    },
       
{
  id: "upcera-scan",
  title: "Upcera Intraoral Scanner",
  image: Tech4,
  shortDescription:
    "The Upcera FLNTScan R1 delivers fast, accurate, and calibration-free 3D scanning for digital dentistry. Featuring windless anti-fog technology, a lightweight ergonomic design, and autoclavable tips, it ensures effortless precision and comfort in every scan.",
  specs: [
    "Calibration-Free Operation",
    "Windless Anti-Fog System",
    "Lightweight Ergonomic Handpiece",
    "Detachable & Fixed Cable Options",
    "Autoclavable 100× Per Tip",
    "Metal Scan Optimization",
    "Margin Line Drawing for EXOCAD",
    "One-Click Model Builder"
  ],
  gradient: "from-cyan-500 to-blue-600",
},

        {
      id: "medit-scan",
      title: "Medit Scanner",
      image: Tech3,
      shortDescription:
        "A cutting-edge 3D scanner that delivers fast, high-accuracy digital impressions for seamless CAD/CAM workflows and superior clinical outcomes.",
      specs: ["Digital Scanning", "Auto Calibration", "3D Capture", "Cloud Sync"],
      gradient: "from-blue-500 to-indigo-600",
    },
   
    {
      id: "gk-printer",
      title: "UniFormation GK Printer",
      image: Tech1,
      shortDescription:
        "A high-precision 3D printer engineered for professional dental and metal modeling applications, ensuring exceptional accuracy and surface quality.",
      specs: ["Ultra HD Layering", "400W Laser", "Speed: 7m/s", "Precision: ±20µm"],
      gradient: "from-cyan-500 to-blue-600",
    },


 
  ];

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % technologies.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + technologies.length) % technologies.length);

  return (
    <>
      <section
        id="technology"
        className={`relative py-16 sm:py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${themeStyles.section}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* ===== HEADER ===== */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2
              className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 ${themeStyles.title}`}
            >
              Our Technology
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mb-6 rounded-full"></div>
            <p
              className={`text-lg sm:text-xl max-w-2xl mx-auto ${themeStyles.subtitle}`}
            >
              Leading-edge technology for superior dental solutions.
            </p>
          </motion.div>

          {/* ===== CAROUSEL ===== */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="p-2 sm:p-4"
                >
                  {(() => {
                    const tech = technologies[currentSlide];
                    return (
                      <div
                        className={`rounded-2xl p-6 sm:p-10 border shadow-xl backdrop-blur-lg transition-all duration-300 ${themeStyles.card}`}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                          {/* ===== LEFT SIDE ===== */}
                          <div>
                            <h3
                              className={`text-2xl sm:text-3xl font-bold mb-4 ${themeStyles.title}`}
                            >
                              {tech.title}
                            </h3>
                            <p
                              className={`text-base sm:text-lg mb-6 leading-relaxed ${themeStyles.cardText}`}
                            >
                              {tech.shortDescription}
                            </p>
                            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
                              {tech.specs.map((spec, i) => (
                                <div
                                  key={i}
                                  className={`rounded-lg p-2 sm:p-3 border ${themeStyles.card}`}
                                >
                                  <p className="text-sm sm:text-base text-cyan-400 font-semibold">
                                    {spec}
                                  </p>
                                </div>
                              ))}
                            </div>
                          {/*   <motion.button
                              whileHover={{ scale: 1.07 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSelectedTech(tech.id)}
                              className={`w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 ${themeStyles.button}`}
                            >
                              Learn More
                            </motion.button> */}
                          </div>

                          {/* ===== RIGHT SIDE (IMAGE) ===== */}
                          <motion.div
                            key={tech.image}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="relative mt-10 lg:mt-0 flex justify-center"
                          >
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${tech.gradient} opacity-30 rounded-2xl blur-3xl`}
                            ></div>

                            <div
                              className={`relative rounded-2xl overflow-hidden border backdrop-blur-md ${themeStyles.card}`}
                            >
                              <img
                                src={tech.image}
                                alt={tech.title}
                                className="w-full max-w-[600px] h-[250px] sm:h-[320px] md:h-[380px] lg:h-[420px] object-cover rounded-2xl mx-auto"
                              />
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ===== CONTROLS ===== */}
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-6 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-6 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== MODAL ===== */}
      <AnimatePresence>
        {selectedTech && (
          <TechnologyModal
            techId={selectedTech}
            onClose={() => setSelectedTech(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
