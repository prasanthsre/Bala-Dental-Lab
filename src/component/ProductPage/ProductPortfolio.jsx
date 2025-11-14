import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../Contexts/ThemeContext.jsx";

// ✅ Import product images
import PR1 from "../../assets/Product/metalCeramic.jpg";
import PR2 from "../../assets/Product/Zirconia.jpeg";
import PR3 from "../../assets/Product/E-max.jpeg";
import PR4 from "../../assets/Product/metalCeramic.jpg";
import PR5 from "../../assets/Product/Implant Prosthesis.jpeg";
import PR6 from "../../assets/Product/Implant Prosthesis Zirconia.jpg";
import PR7 from "../../assets/Product/Implant Hybrid Denture.jpg";
import PR8 from "../../assets/Product/metalCeramic.jpg";
import PR9 from "../../assets/Product/Implant I-BAR Concept.jpg";
import PR10 from "../../assets/Product/metalCeramic.jpg";
import PR11 from "../../assets/Product/Aligners01.webp";
import PR12 from "../../assets/Product/Flexible Dentures.png";
import PR13 from "../../assets/Product/Cast Partial Denture.jpg";
import PR14 from "../../assets/Product/Maryland Bridge.jpg";
import PR15 from "../../assets/Product/BPS Denture.jpg";
import PR16 from "../../assets/Product/Surgical Guide.webp";

// ✅ Product list
const productCategories = [
  { Img: PR1, Name: "Metal Ceramics DMLS", description: "Metal crowns made using advanced laser sintering for strength and precision." },
  { Img: PR2, Name: "Zirconia", description: "High-strength, metal-free ceramic crowns with natural aesthetics." },
  { Img: PR3, Name: "E-Max", description: "Lithium disilicate glass-ceramic for superior translucency and beauty." },
  { Img: PR4, Name: "Titanium Metal Ceramic", description: "Durable titanium base with ceramic coating for biocompatible restorations." },
  { Img: PR5, Name: "Implant Prosthesis Crown and Bridge", description: "Custom crowns and bridges fixed on implants." },
  { Img: PR6, Name: "Implant Prosthesis Zirconia", description: "Zirconia-based implant restorations offering strength and esthetics." },
  { Img: PR7, Name: "Implant Hybrid Denture", description: "Fixed denture supported by implants and reinforced with metal." },
  { Img: PR8, Name: "Implant Malo Bridge", description: "Full-arch implant bridge offering screw-retained stability." },
  { Img: PR9, Name: "Implant I-BAR Concept", description: "Implant-supported prosthesis with I-bar design for better retention." },
  { Img: PR10, Name: "I-BAR Concept Bridge (Zirconia with Metal)", description: "I-bar bridge combining zirconia esthetics with metal strength." },
  { Img: PR11, Name: "Aligners", description: "Clear removable trays to straighten teeth discreetly." },
  { Img: PR12, Name: "Flexible Dentures", description: "Lightweight, flexible partial dentures for comfort and fit." },
  { Img: PR13, Name: "Cast Partial Denture", description: "Metal framework partial denture for durability and support." },
  { Img: PR14, Name: "Maryland Bridge", description: "Minimal-prep resin-bonded bridge for replacing a missing tooth." },
  { Img: PR15, Name: "BPS Denture", description: "Precision complete denture ensuring high comfort and natural function." },
  { Img: PR1, Name: "Acrylic Denture", description: "Conventional full or partial denture made from acrylic resin." },
  { Img: PR1, Name: "Acrylic Appliance", description: "Custom acrylic devices for orthodontic or protective purposes." },
  { Img: PR16, Name: "Surgical Guide", description: "3D-printed guide for precise implant placement." },
  { Img: PR1, Name: "Molar Band Appliance", description: "Orthodontic device using molar bands for anchorage or correction." },
];

const ProductPortfolio = () => {
  const { theme } = useTheme();

  // ✅ Dynamic theme-based styles
  const themeStyles = {
    section: theme === "dark" ? "bg-gray-900 text-gray-200" : "bg-gray-50 text-gray-800",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-600",
    card: theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200",
    text: theme === "dark" ? "text-gray-300" : "text-gray-600",
  };

  return (
    <section
      id="productportfolio"
      className={`min-h-screen p-6   md:p-30 transition-colors duration-500  ${themeStyles.section}`}
    >
      {/* ===== Header ===== */}
<div className="text-center mb-10 mt-15 md:mt-0">
        <h1 className={`text-3xl font-bold uppercase mb-2 ${themeStyles.title}`}>
          All DentCare Products
        </h1>
        <p className={`${themeStyles.subtitle}`}>
          Explore our complete range of advanced dental restoration products.
        </p>
      </div>

      {/* ===== Product Grid ===== */}
<div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mt-5 md:mt-0">
        {productCategories.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, ease: "easeOut" }} // ✅ Removed lag-causing delay
            whileHover={{ scale: 1.03 }}
            className={`border rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ${themeStyles.card}`}
          >
            {/* Image */}
            <div className="w-full h-48 sm:h-56 bg-gray-100">
              <img
                src={product.Img}
                alt={product.Name}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://dentcareproducts.com/images/placeholder.jpg";
                }}
              />
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h2
                className={`font-semibold text-lg mb-1 ${
                  theme === "dark" ? "text-blue-400" : "text-blue-700"
                }`}
              >
                {product.Name}
              </h2>
              <p className={`text-sm mb-3 ${themeStyles.text}`}>
                {product.description}
              </p>
    <div className="flex justify-center">
      <Link to={`/ProductExplain/${index + 1}`}>
        <button
          className={`mt-3 px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-300 
            ${theme === "dark" 
              ? "bg-amber-500 text-black hover:bg-amber-400" 
              : "bg-blue-600 text-white hover:bg-blue-700"}
          `}
        >
          More Details →
        </button>
      </Link>
    </div>


            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductPortfolio;
