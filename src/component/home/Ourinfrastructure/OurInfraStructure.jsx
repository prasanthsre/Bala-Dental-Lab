import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import './OurInfraStructure.css';

// Array of image URLs
const images = [
  'https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
];

// Optional titles/descriptions
const titles = [
  'Design Studio',
  'Workspace Collaboration',
  'Creative Meeting',
  'Modern Office',
  'Teamwork Culture',
  'Inspiring Environment',
  'Tech Setup',
  'Future Ready'
];

const OurInfraStructure = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToSlide = (index) => setCurrentIndex(index);
  const goToPrevious = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const toggleAutoPlay = () => setIsAutoPlay((prev) => !prev);

  const progress = ((currentIndex + 1) / images.length) * 100;

  return (
    <section id='infrastructure'>
    <div className="infra-slider-wrapper">
      {/* Floating Elements */}
      <div className="infra-floating-element infra-floating-circle"></div>
      <div className="infra-floating-element infra-floating-circle"></div>
      <div className="infra-floating-element infra-floating-circle"></div>

      <h3 className="infra-title-carousel">Our InfraStructure</h3>

      <div className="infra-slider-container">
        {/* Progress Bar */}
        <div className="infra-progress-bar">
          <div className="infra-progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Main Slider */}
        <div className="infra-main-slider">
          {images.map((src, index) => {
            const isActive = index === currentIndex;
            const isPrev =
              index === currentIndex - 1 ||
              (currentIndex === 0 && index === images.length - 1);
            const isNext =
              index === currentIndex + 1 ||
              (currentIndex === images.length - 1 && index === 0);

            let slideClass = 'infra-slide';
            if (isActive) slideClass += ' active';
            else if (isPrev) slideClass += ' prev';
            else if (isNext) slideClass += ' next';

            return (
              <div key={index} className={slideClass}>
                <img src={src} alt={`Slide ${index + 1}`} />
                <div className="infra-slide-overlay">
                  <h4 className="infra-slide-title">{titles[index] || `Slide ${index + 1}`}</h4>
                  <p className="infra-slide-description">Our amazing design #{index + 1}</p>
                </div>
              </div>
            );
          })}

          {/* Navigation Buttons */}
          <button className="infra-nav-button prev" onClick={goToPrevious}>
            <ChevronLeft />
          </button>
          <button className="infra-nav-button next" onClick={goToNext}>
            <ChevronRight />
          </button>
        </div>

        {/* Controls */}
        <div className="infra-slider-controls">
          <div className="infra-dots-container">
            {images.map((_, index) => (
              <button
                key={index}
                className={`infra-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="infra-control-buttons">
            <div className="infra-slide-counter">
              {currentIndex + 1} / {images.length}
            </div>
            <button className="infra-control-btn" onClick={toggleAutoPlay}>
              {isAutoPlay ? <Pause /> : <Play />}
              {isAutoPlay ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="infra-thumbnails">
          {images.map((src, index) => (
            <div
              key={index}
              className={`infra-thumbnail ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            >
              <img src={src} alt={`Thumbnail ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
};

export default OurInfraStructure;
