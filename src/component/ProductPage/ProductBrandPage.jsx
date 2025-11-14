import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../Contexts/ThemeContext.jsx";

import A1 from "../../assets/ProductBrand/Zirconia.jpg";
import A2 from "../../assets/ProductBrand/Clear Aligner.jpg";
import A3 from "../../assets/ProductBrand/Permaprint Crown.jpg";
import A4 from "../../assets/ProductBrand/Luminers Veneers.jpg";
import A5 from "../../assets/ProductBrand/Titanium DMLS Crown.webp";
import A6 from "../../assets/ProductBrand/Nova Crown dental.jpg";
import A8 from "../../assets/ProductBrand/Prime Hybrid Dentures.webp";
import A9 from "../../assets/ProductBrand/Acrylic Dentures.png";
import A10 from "../../assets/ProductBrand/Flex Denture.jpg";
import A11 from "../../assets/ProductBrand/SuperFlex Denture.jpg";
import A12 from "../../assets/ProductBrand/Easy Bite Splint dental.jpg";
import A13 from "../../assets/ProductBrand/Anti-Snoring Device.png";
import A14 from "../../assets/ProductBrand/Play Safe Mouthguard.jpeg";

// === PRODUCT DATA ===
const productItems = [
  {
    id: 1,
    img: A1,
    title: "Zirconia Crown",
    category: "Zirconia",
    description:
      "Our Zirconia Crown is crafted from premium high-translucent zirconia, offering superior strength, biocompatibility, and lifelike aesthetics. Designed using advanced CAD/CAM technology, it provides a perfect fit and long-lasting durability, ensuring patients enjoy a confident and natural smile for years to come.",
  },
  {
    id: 2,
    img: A2,
    title: "Clear Aligner",
    category: "Aligners",
    description:
      "Clear Aligners provide a discreet and comfortable way to straighten teeth without the need for metal braces. Made from medical-grade transparent thermoplastic, these aligners gently shift teeth into alignment over time. Each set is custom-designed to ensure precision, comfort, and predictable results for every patient.",
  },
  {
    id: 3,
    img: A3,
    title: "Permaprint Crown",
    category: "Permaprint",
    description:
      "The Permaprint Crown combines durability with natural translucency, creating restorations that are both strong and beautiful. Ideal for both anterior and posterior restorations, its unique material composition ensures exceptional color stability, stain resistance, and a seamless match to the surrounding dentition.",
  },
  {
    id: 4,
    img: A4,
    title: "Luminers Veneers",
    category: "Luminers",
    description:
      "Luminers Veneers are ultra-thin ceramic shells designed to enhance smiles without aggressive tooth reduction. Their superior translucency mimics natural enamel, offering patients a radiant yet natural look. Perfect for correcting discoloration, minor misalignments, or chipped teeth, these veneers redefine aesthetic excellence.",
  },
  {
    id: 5,
    img: A5,
    title: "Titanium DMLS Crown",
    category: "DMLS/Titanium DMLS",
    description:
      "Our Titanium DMLS Crown is 3D-printed using advanced Direct Metal Laser Sintering (DMLS) technology, ensuring unmatched precision and strength. The lightweight titanium framework promotes excellent biocompatibility and long-term stability, making it an ideal solution for both single crowns and complex implant restorations.",
  },
  {
    id: 6,
    img: A6,
    title: "Nova Crown",
    category: "Nova",
    description:
      "The Nova Crown combines cutting-edge materials with high translucency to deliver lifelike esthetics and superior strength. Its advanced formulation allows for exceptional polishability and shade matching, ensuring that restorations blend seamlessly with natural dentition while providing long-term wear resistance.",
  },
  {
    id: 7,
    img: A6,
    title: "PEEK Framework",
    category: "PEEK",
    description:
      "Our PEEK Frameworks are fabricated from high-performance polymer renowned for its strength, lightweight nature, and biocompatibility. Ideal for partial denture frameworks, implant bars, and long-span bridges, PEEK provides flexibility, shock absorption, and corrosion resistance, ensuring maximum comfort and functionality for the patient.",
  },
  {
    id: 8,
    img: A8,
    title: "Prime Hybrid Dentures",
    category: "Prime Hybrid Dentures",
    description:
      "Prime Hybrid Dentures offer the best of both worlds — the aesthetics of fixed restorations and the comfort of removable dentures. Using a hybrid combination of acrylic and metal or PEEK frameworks, these dentures provide excellent stability, superior esthetics, and an effortless natural smile for edentulous patients.",
  },
  {
    id: 9,
    img: A9,
    title: "Acrylic Dentures",
    category: "Acrylic Dentures",
    description:
      "Our Acrylic Dentures are a cost-effective yet durable option for full or partial tooth replacement. Made from high-impact acrylic resin, these dentures offer a natural appearance, easy adjustability, and long-term comfort. They are ideal for patients seeking an affordable and reliable prosthetic solution.",
  },
  {
    id: 10,
    img: A10,
    title: "Flex Denture",
    category: "Flex",
    description:
      "Flex Dentures are designed using flexible thermoplastic resin that adapts perfectly to the contours of the mouth, offering exceptional comfort and fit. They are lightweight, unbreakable under normal use, and provide a natural gum-like appearance, making them ideal for partial denture wearers who value both comfort and aesthetics.",
  },
  {
    id: 11,
    img: A11,
    title: "SuperFlex Denture",
    category: "SuperFlex",
    description:
      "The SuperFlex Denture takes flexibility to the next level with enhanced strength and resilience. Crafted from premium thermoplastic material, it provides superior comfort, adaptability, and durability. Its translucent base blends seamlessly with the gums, ensuring a realistic look and a secure, irritation-free fit.",
  },
  {
    id: 12,
    img: A12,
    title: "Easy Bite Splint",
    category: "Easy Bite",
    description:
      "The Easy Bite Splint is a custom-designed occlusal guard that alleviates jaw tension and prevents tooth grinding during sleep. Fabricated with precision for each patient, it ensures a snug, comfortable fit. This splint effectively reduces TMJ discomfort and helps maintain healthy occlusion for long-term oral wellness.",
  },
  {
    id: 13,
    img: A13,
    title: "Anti-Snoring Device",
    category: "Anti-Snoring Device",
    description:
      "Our Anti-Snoring Device is an innovative oral appliance engineered to prevent airway obstruction during sleep. By gently repositioning the lower jaw forward, it enhances airflow and reduces snoring. Made from biocompatible materials, it offers both comfort and durability, promoting restful sleep and better breathing patterns.",
  },
  {
    id: 14,
    img: A14,
    title: "Play Safe Mouthguard",
    category: "Play Safe",
    description:
      "The Play Safe Mouthguard provides high-impact protection for athletes of all levels. Custom-molded for each individual, it absorbs and disperses shock effectively, minimizing injury risk during sports. Available in multiple colors and thicknesses, this mouthguard combines comfort, safety, and performance in one essential product.",
  },
];

const ProductBrandPage = () => {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState(" ");

  const categories = [
    "Zirconia",
    "Aligners",
    "Permaprint",
    "Luminers",
    "DMLS/Titanium DMLS",
    "Nova",
    "PEEK",
    "Prime Hybrid Dentures",
    "Acrylic Dentures",
    "Flex",
    "SuperFlex",
    "Easy Bite",
    "Anti-Snoring Device",
    "Play Safe",
  ];

  const filteredItems =
    selectedCategory === "All" || selectedCategory.trim() === ""
      ? productItems
      : productItems.filter((item) => item.category === selectedCategory);

  const themeStyles = {
    section: theme === "dark" ? "bg-gray-900" : "bg-gray-50",
    card:
      theme === "dark"
        ? "bg-gray-800 text-white"
        : "bg-white text-gray-800 border border-gray-200",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    categoryActive: "bg-amber-400 text-black",
    categoryInactive:
      theme === "dark"
        ? "text-gray-400 border border-gray-600 hover:text-white hover:border-amber-400"
        : "text-gray-600 border border-gray-300 hover:text-gray-900 hover:border-amber-400",
  };

  return (
    <section
      className={`py-16 ${themeStyles.section} transition-colors duration-500`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* === Header === */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-center mb-16 rounded-xl p-6 ${
            theme === "dark" ? "bg-gray-800" : "bg-gray-100"
          }`}
        >
          <h2
            className={`text-4xl md:text-5xl font-serif font-bold mb-6 ${themeStyles.title}`}
          >
            Product{" "}
            <motion.span
              className="text-amber-400 inline-block"
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              Brand
            </motion.span>
          </h2>
        </motion.div>

        {/* === Category Buttons === */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <motion.button
            key="All"
            onClick={() => setSelectedCategory("All")}
            className={`px-6 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${
              selectedCategory === "All"
                ? themeStyles.categoryActive
                : themeStyles.categoryInactive
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            All
          </motion.button>

          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${
                selectedCategory === category
                  ? themeStyles.categoryActive
                  : themeStyles.categoryInactive
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* === Product Cards === */}
        <div className="grid gap-10">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              className={`rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${themeStyles.card} p-6 flex flex-col md:flex-row items-center md:items-start gap-6`}
              whileHover={{ scale: 1.02 }}
            >
              {/* === Left Side: Image === */}
              <div className="md:w-1/2 flex justify-center">
                <div className="w-100 h-100 md:w-70 md:h-70 flex justify-center items-center overflow-hidden rounded-xl">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>

              {/* === Right Side: Title + Description === */}
              <div className="p-10 md:w-1/2 text-center md:text-left">
                <h3
                  className="text-3xl font-bold mb-4"
                  style={{ fontFamily: "Georgia, serif", color: "#333" }}
                >
                  {item.title}
                </h3>
                <p className="text-base md:text-lg text-amber-600 font-semibold tracking-wide uppercase mb-2">
                  {item.category}
                </p>
                <p className="text-gray-700 text-lg leading-relaxed italic">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductBrandPage;
