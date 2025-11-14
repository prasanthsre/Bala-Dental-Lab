import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ai1 from "./BannerPhoto/banner1.png";
import ai2 from "./BannerPhoto/banner2.png";
import ai3 from "./BannerPhoto/banner3.png";
import ai4 from "./BannerPhoto/banner4.png";

const slides = [
  {
    image: ai1,
    title: "Natural Beautiful Smile",
    text: "Advanced dental solutions for confident smiles and healthier lives.",
  },
  {
    image: ai2,
    title: "Natural Beautiful Smile",
    text: "Advanced dental solutions for confident smiles and healthier lives.",
  },
  {
    image: ai3,
    title: "Bala Dental Lab",
    text: "Praesent commodo cursus magna.",
  },
  {
    image: ai4,
    title: "Bala Dental Lab",
    text: "Praesent commodo cursus magna.",
  },
];

const Banner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mt-16 w-full overflow-hidden rounded-3xl shadow-2xl">
      <div className="relative h-[90vh] w-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[index].image}
            src={slides[index].image}
            alt={slides[index].title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/40 via-black/40 to-transparent"></div>

        {/* Text Content */}
        <motion.div
          key={slides[index].title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-24 left-1/2 z-20 w-full max-w-3xl -translate-x-1/2 text-center px-6"
        >
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white drop-shadow-lg">
            {slides[index].title}
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-blue-100 font-medium drop-shadow">
            {slides[index].text}
          </p>
        </motion.div>

        {/* Controls */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center space-x-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                i === index ? "bg-white scale-125" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Below Banner Text */}
      <div className="text-center py-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-blue-700 uppercase tracking-widest"
        >
          Natural Beautiful Smile
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-gray-600 font-medium max-w-xl mx-auto"
        >
          Lorem ipsum dolor sit amet, consectetur exceptur error laborum a!
        </motion.p>
      </div>
    </div>
  );
};

export default Banner;
