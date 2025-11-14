import React, { useState, useEffect } from "react";
import { useTheme } from "../../Contexts/ThemeContext.jsx";

const teamMembers = [
  {
    name: "Emily Kim",
    role: "Founder",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    name: "Michael Steward",
    role: "Creative Director",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    name: "Emma Rodriguez",
    role: "Lead Developer",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  },
  {
    name: "Julia Gimmel",
    role: "UX Designer",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  },
  {
    name: "Lisa Anderson",
    role: "Marketing Manager",
    img: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
  },
  {
    name: "James Wilson",
    role: "Product Manager",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
];

const OurTeam = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { theme } = useTheme();

  const themeStyles = {
    section: theme === "dark" ? "bg-gray-900" : "bg-gray-50",
    title: theme === "dark" ? "text-white" : "text-gray-900",
    subtitle: theme === "dark" ? "text-gray-400" : "text-gray-700",
  };

  const updateIndex = (newIndex) => {
    const total = teamMembers.length;
    if (newIndex < 0) setCurrentIndex(total - 1);
    else if (newIndex >= total) setCurrentIndex(0);
    else setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") updateIndex(currentIndex - 1);
      if (e.key === "ArrowRight") updateIndex(currentIndex + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex]);

  return (
    <section
      id="our-team"
      className={`flex flex-col items-center overflow-hidden pt-10 sm:pt-20 transition-colors duration-500 ${themeStyles.section}`}
    >
      {/* Title */}
      <h1
        className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-center mb-10
        bg-gradient-to-r from-sky-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-md"
      >
        OUR TEAM
      </h1>

      {/* Carousel */}
      <div className="relative w-full max-w-6xl h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] flex items-center justify-center [perspective:1000px]">
        {/* Left Arrow */}
        <button
          className="absolute left-2 sm:left-4 md:left-6 bg-purple-700/60 hover:bg-purple-800 text-white w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center z-10 transition-transform duration-300 hover:scale-110"
          onClick={() => updateIndex(currentIndex - 1)}
        >
          ‹
        </button>

        {/* Track */}
        <div className="relative w-full h-full flex justify-center items-center [transform-style:preserve-3d] transition-all duration-700">
          {teamMembers.map((member, index) => {
            let position = "hidden";

            if (index === currentIndex)
              position = "z-20 scale-105 md:scale-110 translate-z-0";
            else if (index === (currentIndex + 1) % teamMembers.length)
              position =
                "z-10 scale-90 md:scale-95 translate-x-40 md:translate-x-52 translate-z-[-100px] grayscale opacity-80";
            else if (
              index === (currentIndex - 1 + teamMembers.length) % teamMembers.length
            )
              position =
                "z-10 scale-90 md:scale-95 -translate-x-40 md:-translate-x-52 translate-z-[-100px] grayscale opacity-80";
            else if (index === (currentIndex + 2) % teamMembers.length)
              position =
                "z-0 scale-80 md:scale-85 translate-x-72 md:translate-x-96 translate-z-[-300px] grayscale opacity-60";
            else if (
              index === (currentIndex - 2 + teamMembers.length) % teamMembers.length
            )
              position =
                "z-0 scale-80 md:scale-85 -translate-x-72 md:-translate-x-96 translate-z-[-300px] grayscale opacity-60";

            return (
              <div
                key={index}
                className={`absolute w-56 sm:w-64 md:w-72 h-80 sm:h-96 md:h-[450px] rounded-2xl overflow-hidden shadow-lg transition-all duration-700 cursor-pointer ${position}`}
                onClick={() => updateIndex(index)}
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          className="absolute right-2 sm:right-4 md:right-6 bg-purple-700/60 hover:bg-purple-800 text-white w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center z-10 transition-transform duration-300 hover:scale-110"
          onClick={() => updateIndex(currentIndex + 1)}
        >
          ›
        </button>
      </div>

      {/* Member Info */}
      <div className="mt-10 text-center">
        <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${themeStyles.title}`}>
          {teamMembers[currentIndex].name}
        </h2>
        <p
          className={`text-sm sm:text-lg md:text-xl uppercase tracking-wider mt-2 ${themeStyles.subtitle}`}
        >
          {teamMembers[currentIndex].role}
        </p>
      </div>

      {/* Dots */}
      <div className="flex gap-3 mt-6 mb-10">
        {teamMembers.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === index
                ? "bg-purple-700 scale-125"
                : "bg-purple-300"
            }`}
            onClick={() => updateIndex(index)}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default OurTeam;
