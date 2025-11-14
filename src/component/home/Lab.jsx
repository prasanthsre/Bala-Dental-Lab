'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Building2, Users, Microscope, Award } from 'lucide-react';

export default function Lab() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const labImages = [
    { icon: Building2, title: 'State-of-the-Art Facility', description: 'Our 15,000 sq ft facility houses the latest dental technology', gradient: 'from-cyan-500 to-blue-600' },
    { icon: Microscope, title: 'Advanced Equipment', description: 'DMLS machines, CAD-CAM systems, and precision milling units', gradient: 'from-teal-500 to-cyan-600' },
    { icon: Users, title: 'Expert Team', description: 'Highly skilled technicians with decades of combined experience', gradient: 'from-blue-500 to-indigo-600' },
    { icon: Award, title: 'Quality Control', description: 'Rigorous quality checks ensure perfection in every restoration', gradient: 'from-emerald-500 to-teal-600' },
  ];

  const infrastructureFeatures = [
    { label: 'Laboratory Space', value: '15,000 sq ft' },
    { label: 'Production Capacity', value: '500+ units/day' },
    { label: 'Expert Technicians', value: '50+ specialists' },
    { label: 'Quality Standards', value: 'ISO Certified' },
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % labImages.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPaused, labImages.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % labImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + labImages.length) % labImages.length);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Our Laboratory & Infrastructure</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-lg sm:text-xl text-gray-300">World-class facility equipped with cutting-edge technology</p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          
          {/* Left Content */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Excellence in Every Detail</h3>
            <p className="text-base sm:text-lg md:text-lg text-gray-300 mb-6 leading-relaxed">
              Bala Dental Labs operates from a state-of-the-art facility designed to meet the highest standards of dental manufacturing. Our infrastructure combines advanced technology with skilled craftsmanship to deliver exceptional results.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 mb-6">
              {infrastructureFeatures.map((feature, idx) => (
                <motion.div key={idx} whileHover={{ scale: 1.05 }} className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-100 cursor-pointer">
                  <p className="text-sm text-gray-600 mb-1">{feature.label}</p>
                  <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{feature.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Tick Features */}
            <div className="space-y-3 sm:space-y-4">
              {['Climate-controlled environment for optimal material handling','Dedicated quality control and inspection areas','Secure digital workflow integration'].map((text, idx) => (
                <motion.div key={idx} whileHover={{ x: 5 }} className="flex items-start space-x-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs sm:text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-300 text-sm sm:text-base">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Slider */}
          <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <div className="overflow-hidden rounded-3xl shadow-2xl relative">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {labImages.map((slide, idx) => (
                  <motion.div key={idx} className="w-full flex-shrink-0 relative h-[300px] sm:h-[400px] md:h-[500px] rounded-3xl flex flex-col items-center justify-center p-6 sm:p-8"
                    initial={{ opacity: 0.5, scale: 0.95 }}
                    animate={{ opacity: idx === currentSlide ? 1 : 0.5, scale: idx === currentSlide ? 1 : 0.95 }}
                    transition={{ duration: 0.7 }}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} rounded-3xl opacity-80`}></div>
                    <div className="relative z-10 text-center">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-4 sm:mb-6 mx-auto">
                        <slide.icon className="w-12 h-12 sm:w-20 sm:h-20 text-white" />
                      </div>
                      <h4 className="text-2xl sm:text-3xl md:text-3xl font-bold mb-2 sm:mb-4">{slide.title}</h4>
                      <p className="text-sm sm:text-lg">{slide.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Slider Controls */}
              <button onClick={prevSlide} className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-all duration-300 border border-white/30 z-10">
                <ChevronLeft className="w-4 sm:w-6 h-4 sm:h-6 text-white" />
              </button>
              <button onClick={nextSlide} className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-all duration-300 border border-white/30 z-10">
                <ChevronRight className="w-4 sm:w-6 h-4 sm:h-6 text-white" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {labImages.map((_, idx) => (
                  <motion.button key={idx} onClick={() => setCurrentSlide(idx)} whileHover={{ scale: 1.3 }}
                    className={`transition-all duration-300 rounded-full ${idx === currentSlide ? 'w-6 sm:w-8 h-2 sm:h-3 bg-white' : 'w-2 sm:w-3 h-2 sm:h-3 bg-white/50 hover:bg-white/70'}`} />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Workflow Gallery */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 sm:p-8 md:p-12 text-white">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4">Our Workflow Gallery</h3>
            <p className="text-gray-300 text-sm sm:text-lg">Witness the precision and care in every step of our process</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-4 sm:gap-6">
            {[{ step: '01', title: 'Digital Scanning', icon: Microscope },
              { step: '02', title: 'CAD Design', icon: Building2 },
              { step: '03', title: 'Manufacturing', icon: Award },
              { step: '04', title: 'Quality Check', icon: Users },
            ].map((workflow, idx) => (
              <motion.div key={idx} whileHover={{ scale: 1.05, y: -5 }} className="group text-center p-4 sm:p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="text-2xl sm:text-4xl font-bold text-cyan-400 mb-1 sm:mb-2">{workflow.step}</div>
                <workflow.icon className="w-10 sm:w-12 h-10 sm:h-12 text-white mx-auto mb-2 sm:mb-3 opacity-80 group-hover:opacity-100 transition-opacity" />
                <h4 className="font-semibold text-sm sm:text-lg">{workflow.title}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
