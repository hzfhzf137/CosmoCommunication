import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
<<<<<<< HEAD
import image1 from '../../assets/machine11.png';
import image2 from '../../assets/machine22.png';
import image3 from '../../assets/machine33.png';
import image4 from '../../assets/machine44.png';
=======
import image1 from '../assets/images/machine1.jpg';
import image2 from '../assets/images/machine2.jpg';
import image3 from '../assets/images/machine3.jpg';
>>>>>>> 0f0338ad33395c49885542ef3cf3c28fb1cfd048

const WeAreCosmo = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [image1, image2, image3, image4];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Background slideshow ── */}
      <div className="fixed top-0 left-0 h-full w-screen z-[-1]">
        {images.map((imgSrc, index) => (
          <img
            key={index}
            src={imgSrc}
            alt="Cosmo Communication manufacturing floor"
            className={`absolute inset-0 w-screen h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Gradient overlay: darker at top (nav) and bottom (strip), mid reads cleanly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black opacity-70" />
      </div>

      {/* ── Hero content ── */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 md:px-16 pt-16">

        {/* Eyebrow */}
        <p className="text-orange-400 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase mb-5 animate-fade-in">
          Export-Ready Since 1999
        </p>

        {/* Primary headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 animate-slide-in max-w-5xl">
          Premium Print &amp; Packaging,{' '}
          <span className="text-orange-400">Manufactured for Global Markets</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg md:text-xl text-gray-100 max-w-2xl leading-relaxed text-justify mb-8 animate-fade-in">
          High-volume, cost-competitive production with world-class finishes — delivered to e-commerce brands,
          independent publishers, and marketing agencies across the World.
        </p>

        {/* Capability chips */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 animate-fade-in">
          {[
            'Offset Printing',
            'Spot UV',
            'Matte Lamination',
            'Custom Packaging',
            'Corporate Stationery',
            'Custom Boxes',
            'Hardcover & Softcover Book Manufacturing',
          ].map((tag) => (
            <span
              key={tag}
              className=" glass-card text-white text-sm sm:text-base px-4 py-1.5 "
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          <Link
<<<<<<< HEAD
            to="/contact-us"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-lg shadow-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base tracking-wide text-center inline-block"
          >
            Request a Sample Kit
          </Link>
=======
  to="/contact-us"
  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-lg shadow-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base tracking-wide text-center inline-block"
>
  Request a Sample Kit
</Link>
>>>>>>> 0f0338ad33395c49885542ef3cf3c28fb1cfd048
          <Link
            to="/product-and-services"
            className="border border-white/40 hover:border-white/80 bg-transparent text-white font-medium px-8 py-3.5 rounded-lg transition-all duration-300 text-sm sm:text-base"
          >
            View Shipping Options
          </Link>
        </div>
      </div>

    </div>
  );
};

export default WeAreCosmo;