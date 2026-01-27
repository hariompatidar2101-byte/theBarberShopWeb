import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../data/mock';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="bg-black py-24 md:py-32 border-t border-gray-800">
      <div className="max-w-[900px] mx-auto px-6 md:px-12">

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-white text-3xl md:text-4xl font-light tracking-[0.15em] uppercase mb-4">
            Client Stories
          </h2>
          <div className="w-16 h-[1px] bg-gray-700 mx-auto"></div>
        </motion.div>

        {/* Dot Indicators - Top */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                  ? 'bg-white'
                  : 'bg-gray-700 hover:bg-gray-500'
                }`}
            />
          ))}
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-gray-800 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">

                {/* User Image with Gradient Border */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    {/* Gradient Border Container */}
                    <div
                      className="w-32 h-40 md:w-36 md:h-44 rounded-2xl p-[3px]"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(100,100,100,0.2) 50%, rgba(200,200,200,0.3) 100%)'
                      }}
                    >
                      <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-900">
                        <img
                          src={currentTestimonial.image}
                          alt={currentTestimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 border-2 border-gray-700 rounded-lg"></div>
                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-gray-800 rounded-full"></div>
                  </div>
                </div>

                {/* Quote Content */}
                <div className="flex-1 text-center md:text-left">
                  {/* Opening Quote Mark */}
                  <span className="text-gray-600 text-5xl md:text-6xl font-serif leading-none inline-block mb-2">
                    "
                  </span>

                  <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-6">
                    {currentTestimonial.quote}
                  </p>

                  {/* Closing Quote Mark */}
                  <span className="text-gray-600 text-5xl md:text-6xl font-serif leading-none inline-block mb-6">
                    "
                  </span>

                  {/* User Name */}
                  <p className="text-white text-base md:text-lg font-medium tracking-wide">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-gray-500 text-sm tracking-[0.1em] uppercase mt-1">
                    {currentTestimonial.service}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;

