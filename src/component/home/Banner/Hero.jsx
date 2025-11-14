import React, { useState, useEffect } from "react";
import { ChevronDown, Activity, Play } from "lucide-react";
import BT1 from "../Banner/BannerPhoto/BT01.png";
import BT2 from "../Banner/BannerPhoto/BT3.png";

const carouselImages = [
  {
    src: BT1,
    alt: "Modern Dental Lab Equipment",
    title: "Bala Dental Lab",
    subtitle: "Crafting Smiles with Advanced Technology",
  },
  {
    src: BT2,
    alt: "Dental Technician at Work",
    title: "Bala Dental Lab",
    subtitle: "Where Innovation Meets Perfection",
  },
  {
    src: "https://images.pexels.com/photos/3779704/pexels-photo-3779704.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
    alt: "Smile Design",
    title: "Digital Smile Design",
    subtitle: "Transforming Confidence, One Smile at a Time",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="relative w-screen h-screen overflow-hidden">
      {/* Carousel */}
      <div className="absolute inset-0">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-900/30" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full backdrop-blur-sm bg-white/20 text-white">
          <Activity size={20} />
          <span className="text-sm font-semibold tracking-wide">
            Bala DENTAL LAB
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight mb-4 text-white drop-shadow-lg">
          Creating <span className="text-blue-300">Perfect Smiles</span>
          <br /> with Precision & Care
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
          Bala dental lab solutions for crowns, bridges, implants, and digital
          smile design.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mb-12">
          <button
            onClick={scrollToServices}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Explore Our Services
          </button>
          <button className="flex items-center gap-2 px-6 py-3 border border-white/70 text-white rounded-xl hover:bg-white/10 transition">
            <Play size={18} />
            <span>Watch Lab Tour</span>
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-white">1000+</div>
            <div className="text-sm text-blue-100">Happy Patients</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">500+</div>
            <div className="text-sm text-blue-100">Dental Clinics Served</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">10+</div>
            <div className="text-sm text-blue-100">Years Experience</div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-blue-500" : "bg-white/50"
            }`}
          ></button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 right-6 z-10 flex flex-col items-center">
        <button
          onClick={scrollToServices}
          className="animate-bounce p-2 rounded-full border border-white/50 hover:bg-white/10"
        >
          <ChevronDown size={24} className="text-white" />
        </button>
        <span className="text-xs mt-2 text-blue-100">Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
