import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import profileImg from "..//prophoto/metal.jpg"

const CeramicCard = () => {
  const [showSocial, setShowSocial] = useState(false);

  return (
    <div
      className="relative w-80 bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 font-[Lato] cursor-pointer"
      onMouseEnter={() => setShowSocial(true)}
      onMouseLeave={() => setShowSocial(false)}
    >
      {/* Profile Image */}
      <div className="relative h-60 overflow-hidden group">
        <img
          src={profileImg}
          alt="Profile"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-extrabold text-gray-800 mb-1">Jane Doe</h2>
        <p className="text-[13px] font-bold tracking-[1.5px] uppercase text-yellow-500 mb-3">
          Frontend Developer
        </p>
        <p className="text-gray-500 pb-4 text-sm leading-relaxed">
          Passionate about crafting beautiful user experiences with modern
          front-end technologies and clean, responsive design.
        </p>
      </div>

      {/* Social Links - Animated Reveal */}
      <div
        className={`absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center transition-all duration-500 overflow-hidden ${
          showSocial ? "h-16 opacity-100" : "h-0 opacity-0"
        }`}
      >
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex justify-center items-center text-pink-500 hover:bg-pink-500 hover:text-white text-xl transition-all duration-300"
        >
          <FontAwesomeIcon icon={faInstagram} />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex justify-center items-center text-blue-600 border-x border-gray-200 hover:bg-blue-600 hover:text-white text-xl transition-all duration-300"
        >
          <FontAwesomeIcon icon={faLinkedin} />
        </a>

        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex justify-center items-center text-sky-500 hover:bg-sky-500 hover:text-white text-xl transition-all duration-300"
        >
          <FontAwesomeIcon icon={faTwitter} />
        </a>
      </div>
    </div>
  );
};

export default CeramicCard;
