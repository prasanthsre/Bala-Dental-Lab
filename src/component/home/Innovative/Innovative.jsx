import React, { useState } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import "./Innovative.css";

// 🖼️ Image Imports
import Al from "../Innovative/innovaPhoto/Aligners01.jpg";
import Al1 from "../Innovative/innovaPhoto/Aligners02.jpg";
import Zi from "../Innovative/innovaPhoto/zirconia01.jpg";
import Zi1 from "../Innovative/innovaPhoto/zirconia.jpg";
 import Sf from "../Innovative/innovaPhoto/Fullyflexible01.jpg";
  import Sf1 from "../Innovative/innovaPhoto/Fullyflexible01.jpg";

 import Ac from "../Innovative/innovaPhoto/Acrylic02.jpg";
import Ac1 from "../Innovative/innovaPhoto/Acrylic01.jpg";
import Ff from "../Innovative/innovaPhoto/Fullyflexible02.jpg";
import Ff1 from "../Innovative/innovaPhoto/Fullyflexible01.jpg";
 import Pa from "../Innovative/innovaPhoto/CastPartial Denture.jpg";

  import Pa1 from "../Innovative/innovaPhoto/CastPartial Denture.jpg";

// ✅ Added missing image imports
import Ce from "../Innovative/innovaPhoto/Ceramic.jpg";
import Ce1 from "../Innovative/innovaPhoto/Ceramic.jpg";
import Go from "../Innovative/innovaPhoto/916 Gold Teeth dental.jpg";
import Go1 from "../Innovative/innovaPhoto/916 Gold Teeth dental.jpg";
import Hy from "../Innovative/innovaPhoto/Hybrid Dentures.jpeg";
import Hy1 from "../Innovative/innovaPhoto/Hybrid Dentures.jpeg";

// 🦷 Dental Solutions Data
const dentalSolutions = [
  {
    id: 1,
    img1: Zi,
    img2: Zi1,
    alt: "Zirconia Dental Solution",
    title: "Zirconia",
    number: "01",
    description:
      "Discover high-translucency zirconia restorations offering exceptional strength, precision, and lifelike aesthetics.",
    color: "#8b5cf6",
    bgGradient: "linear-gradient(135deg, #5a1c71 0%, #D76077 100%)",
  },
  {
    id: 2,
    img1: Ce,
    img2: Ce1,
    alt: "Ceramic Restorations",
    title: "Ceramic  ",
    number: "02",
    description:
      "Experience premium ceramic crowns and veneers that combine beauty with long-lasting durability.",
    color: "#f97316",
    bgGradient: "linear-gradient(135deg, #d98dbbff 0%, #347777ff 100%)",
  },
  {
    id: 3,
    img1: Al,
    img2: Al1,
    alt: "Clear Aligners",
    title: "Aligners",
    number: "03",
    description:
      "Transform smiles with our advanced clear aligner solutions — digitally designed for precision and comfort.",
    color: "#6366f1",
    bgGradient: "linear-gradient(135deg, #0D1452 0%, #004e92 100%)",
  },
  {
    id: 4,
    img1: Sf,
    img2: Sf1,
    alt: "Flexible Dentures",
    title: "Flexible Dentures",
    number: "04",
    description:
      "Lightweight and biocompatible dentures designed for flexibility, comfort, and a natural appearance.",
    color: "#06b6d4",
    bgGradient: "linear-gradient(135deg, #00b4db 0%, #0083b0 100%)",
  },
  {
    id: 5,
    img1: Pa,
    img2: Pa1,
    alt: "Cast Partial Denture",
    title: "Cast Partial Denture",
    number: "05",
    description:
      "A durable metal-based removable denture that ensures strength, stability, and natural aesthetics for partial tooth replacement.",
    color: "#f59e0b",
    bgGradient: "linear-gradient(135deg, #e84545 0%, #2b2e4a 100%)",
  },
  {
    id: 6,
    img1: Ac,
    img2: Ac1,
    alt: "Acrylic Dentures",
    title: "Acrylic Dentures",
    number: "06",
    description:
      "High-quality, affordable acrylic dentures offering excellent comfort, fit, and functionality for full or partial cases.",
    color: "#ef4444",
    bgGradient: "linear-gradient(135deg, #040c0c 0%, #f50948 100%)",
  },
  {
    id: 7,
    img1: Go,
    img2: Go1,
    alt: "Gold Dental Restoration",
    title: "916 Gold Teeth",
    number: "07",
    description:
      "Classic gold restorations known for unmatched biocompatibility, longevity, and precision fit.",
    color: "#facc15",
    bgGradient: "linear-gradient(135deg, #234528ff 0%, #574d18ff 100%)",
  },
  {
    id: 8,
    img1: Ff,
    img2: Ff1,
    alt: "Implant Malo Bridge",
    title: "Implant Malo Bridge",
    number: "08",
    description:
      "A full-arch, screw-retained implant bridge offering superior strength, function, and esthetics for complete rehabilitation.",
    color: "#10b981",
    bgGradient: "linear-gradient(135deg, #00b09b 0%, #96c93d 100%)",
  },
  {
    id: 9,
    img1: Hy,
    img2: Hy1,
    alt: "Hybrid Dentures",
    title: "Hybrid Dentures",
    number: "09",
    description:
      "Implant-supported hybrid dentures providing the stability of fixed restorations with the convenience of removability.",
    color: "#14b8a6",
    bgGradient: "linear-gradient(135deg, #0f2027 0%, #2c5364 100%)",
  },
];

// ⚙️ Main Component
const InnovativeDental = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = dentalSolutions[activeIndex];

  const handleSlideChange = (splide, newIndex) => {
    setActiveIndex(newIndex);
  };

  return (
    <div
      className="innovative-container"
      style={{
        background: activeItem.bgGradient,
      }}
    >
      {/* Header Section */}
      <div className="header-section">
        <div className="header-content">
          <h1 className="main-title">
            <span className="title-word">Innovative</span>
            <span className="title-word gradient-text">Dental</span>
            <span className="title-word">Solutions</span>
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-wrapper">
        {/* Image Section */}
        <div className="image-gallery">
          <div className="image-stack">
            <div className="image-card primary-card">
              <div
                className="card-glow"
                style={{ background: activeItem.color }}
              ></div>
              <img
                src={activeItem.img1}
                alt={activeItem.alt}
                className="card-image"
              />
              <div className="card-overlay">
                <div className="overlay-content">
                  <span className="product-number">{activeItem.number}</span>
                  <h3 className="product-title">{activeItem.title}</h3>
                </div>
              </div>
            </div>

            {activeItem.img2 && (
              <div className="image-card secondary-card">
                <div
                  className="card-glow"
                  style={{ background: activeItem.color }}
                ></div>
                <img
                  src={activeItem.img2}
                  alt={activeItem.alt}
                  className="card-image"
                />
              </div>
            )}
          </div>
        </div>

        {/* Product Carousel */}
        <div className="product-carousel">
          <div className="carousel-header">
            <h3>Our Products</h3>
            <div className="progress-indicator">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${((activeIndex + 1) / dentalSolutions.length) * 100}%`,
                    background: activeItem.color,
                  }}
                ></div>
              </div>
              <span>{String(dentalSolutions.length).padStart(2, "0")}</span>
            </div>
          </div>

          <Splide
            options={{
              type: "loop",
              direction: "ttb",
              height: "450px",
              perPage: 3,
              focus: "center",
              arrows: true,
              pagination: false,
              drag: false,
              wheel: false,
              autoplay: true,
              interval: 4000,
              pauseOnHover: true,
              speed: 800,
              touch: false,
              releaseWheel: false,
            }}
            onMove={handleSlideChange}
            aria-label="Dental Product Carousel"
            className="custom-splide"
          >
            {dentalSolutions.map((product, index) => (
              <SplideSlide key={product.id}>
                <div
                  className={`product-slide ${
                    index === activeIndex ? "active" : ""
                  }`}
                  style={{
                    "--accent-color": product.color,
                    background:
                      index === activeIndex
                        ? `linear-gradient(135deg, ${product.color}15, ${product.color}05)`
                        : "transparent",
                  }}
                >
                  <div
                    className="slide-number"
                    style={{ color: product.color }}
                  >
                    {product.number}
                  </div>
                  <h4 className="slide-title">{product.title}</h4>
                  <p className="slide-description">{product.description}</p>
                  <div
                    className="slide-indicator"
                    style={{ background: product.color }}
                  ></div>
                </div>
              </SplideSlide>
            ))}
          </Splide>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">
        <div className="nav-dots">
          {dentalSolutions.map((_, index) => (
            <button
              key={index}
              className={`nav-dot ${index === activeIndex ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
              style={{
                background:
                  index === activeIndex ? activeItem.color : "transparent",
                borderColor: activeItem.color,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InnovativeDental;
