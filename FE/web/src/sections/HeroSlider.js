import React, { useState, useEffect } from 'react';
import { BASE_URL } from '../api/apiService';

const HeroSlider = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) {
      return <section className="h-screen bg-gray-800"></section>; // Placeholder loading
  }

  return (
    <section className="relative h-screen w-full flex items-center justify-center text-white overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide._id}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            currentIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ 
            backgroundImage: `url('${BASE_URL}${slide.imageUrl}')`,
            filter: 'brightness(0.7)'
          }}
        />
      ))}
      <div className="absolute inset-0 bg-black opacity-30"></div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <blockquote key={currentIndex} className="flex flex-col items-center animate-fade-in">
          <span className="text-8xl font-serif text-white/50 -mb-8 self-start">“</span>
          <p className="text-2xl md:text-4xl italic font-light leading-relaxed md:leading-loose">
            {slides[currentIndex].text}
          </p>
          <footer className="mt-8 text-md md:text-lg font-semibold tracking-wider">
            - {slides[currentIndex].author} -
          </footer>
        </blockquote>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex space-x-3">
        {slides.map((_, index) => (
            <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    currentIndex === index ? 'bg-white' : 'bg-white/40 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
            ></button>
        ))}
      </div>
    </section>
  );
};
export default HeroSlider;