import React from "react";
import { FaTeethOpen } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "..//component/Contexts/ThemeContext.jsx";

// Import local images
import fst1 from "../component/prophoto/metal.jpg";
import fst2 from "../component/prophoto/metal.jpg";
import fst3 from "../component/prophoto/metal.jpg";
import fst4 from "../component/prophoto/metal.jpg";

const ProductMenu = () => {
  const { theme } = useTheme();

  const themeStyles = {
    section: theme === "dark" ? "bg-gray-900" : "bg-gray-50",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
    card: theme === "dark" ? "bg-gray-800 text-gray-200 border-gray-700" : "bg-white text-gray-700 border-gray-200",
    shadow: theme === "dark" ? "shadow-gray-900/40" : "shadow-gray-200/80",
  };

  const products = [
    { id: 1, img: fst1, title: "Dental Crown Kit", desc: "High-quality zirconia crowns for lasting smiles." },
    { id: 2, img: fst2, title: "Ortho Braces Set", desc: "Modern and aesthetic orthodontic solutions." },
    { id: 3, img: fst3, title: "Whitening Gel", desc: "Professional-grade whitening for brighter teeth." },
    { id: 4, img: fst4, title: "Implant Tools", desc: "Precision instruments for dental implant surgery." },
  ];

  const TeethCard = ({ id, title, description, img }) => (
    <div
      className={`rounded-2xl overflow-hidden border transition-all duration-300 transform hover:-translate-y-2 ${themeStyles.card} ${themeStyles.shadow}`}
    >
      <img src={img} alt={title} className="w-full h-48 object-cover" />
      <div className="p-5 text-center">
        <h4 className="text-xl font-semibold text-blue-500 mb-2">{title}</h4>
        <p className={`text-sm mb-4 ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
          {description}
        </p>
        <Link
          to={`/productDetails/${id}`}
          className="inline-block bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700 transition-all duration-200"
        >
          Open
        </Link>
      </div>
    </div>
  );

  return (
    <section className={`relative py-20 overflow-hidden transition-colors duration-500 ${themeStyles.section}`}>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* ===== Section Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h3
            className={`text-4xl md:text-5xl font-bold flex items-center justify-center gap-3 mb-3 ${themeStyles.title}`}
          >
            Explore Our Premium Dental Product Range
            <FaTeethOpen
              className={`${theme === "dark" ? "text-gray-300" : "text-gray-700"} text-3xl`}
            />
          </h3>
          <p className={`max-w-2xl mx-auto ${themeStyles.subtitle}`}>
            Discover cutting-edge dental products designed to enhance your
            practice and deliver excellence in patient care.
          </p>
        </motion.div>

        {/* ===== Product Grid ===== */}
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
          {products.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="w-full max-w-xs"
            >
              <TeethCard
                id={item.id}
                title={item.title}
                description={item.desc}
                img={item.img}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductMenu;
