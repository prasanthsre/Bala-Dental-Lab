import React, { useState } from "react";
import { motion } from "framer-motion";
import imgs from "..//prophoto/metal.jpg"; // ✅ fixed path

const BaliCards = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex justify-center items-center py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <motion.div
        className="relative w-[350px] sm:w-[420px] rounded-2xl overflow-hidden shadow-2xl border border-transparent bg-white/60 backdrop-blur-md cursor-pointer"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{
          scale: 1.03,
          boxShadow: "0 25px 60px -15px rgba(0,0,0,0.4)",
          borderColor: "rgba(255,255,255,0.3)",
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        {/* Header Section */}
        <motion.div
          className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.svg
            width="34px"
            height="34px"
            fill="white"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            whileHover={{ rotate: 10, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path d="M4 10.4V4a1 1 0 0 1 1-1h5V1h4v2h5a1 1 0 0 1 1 1v6.4l1.086.326a1 1 0 0 1 .682 1.2l-1.516 6.068A4.992 4.992 0 0 1 16 16 4.992 4.992 0 0 1 12 18a4.992 4.992 0 0 1-4-2 4.992 4.992 0 0 1-4.252 1.994l-1.516-6.068a1 1 0 0 1 .682-1.2L4 10.4zM6 9.8V5h12v4.8l-1.437-.431-1.809-.543L12 8 6 9.8z" />
          </motion.svg>

          <motion.button
            className="p-2 rounded-full bg-white/80 text-black hover:bg-blue-500 hover:text-white transition-all duration-300"
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 15px rgba(96,165,250,0.6)",
            }}
            whileTap={{ scale: 0.9 }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </motion.button>
        </motion.div>

        {/* Content Section */}
        <div className="px-6 pb-6">
          {/* Title */}
          <motion.h2
            className="mt-6 text-3xl font-extrabold text-blue-700 text-center leading-tight"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            BALI <br />
            ISLAND
          </motion.h2>

          {/* Image Section */}
          <motion.div
            className="relative mt-6 overflow-hidden rounded-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            {/* Background Blur */}
            <motion.div
              className="absolute inset-0 overflow-hidden rounded-xl"
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            >
              <img
                src={imgs}
                alt="Bali Blurred Background"
                className="w-full h-full object-cover filter blur-md opacity-70"
              />
            </motion.div>

            {/* Foreground Image */}
            <motion.div
              className="relative z-10"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 150 }}
            >
              <img
                src={imgs}
                alt="Bali Island"
                className="rounded-xl w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p
            className="mt-6 text-center text-gray-600 font-medium leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            Experience the breathtaking beauty of Bali Island, where pristine
            beaches meet lush tropical forests and ancient temples await your
            discovery.
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default BaliCards;
