import React, { useState, useEffect } from 'react';
import image1 from '../assets/images/machine1.jpg';
import image2 from '../assets/images/machine2.jpg';
import image3 from '../assets/images/machine3.jpg';

const WeAreCosmo = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [image1, image2, image3];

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
        <img
          key={currentImageIndex}
          src={images[currentImageIndex]}
          alt="Cosmo Communication manufacturing floor"
          className="w-screen h-full object-cover transition-opacity duration-1000 ease-in-out"
        />
        {/* Gradient overlay: darker at top (nav) and bottom (strip), mid reads cleanly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-black opacity-70" />
      </div>

      {/* ── Hero content ── */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6 md:px-16 pt-16">

        {/* Eyebrow */}
        <p className="text-orange-400 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase mb-5 animate-fade-in">
          Lahore, Pakistan &nbsp;&middot;&nbsp; Export-Ready Since 1999
        </p>

        {/* Primary headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 animate-slide-in max-w-5xl">
          Premium Print &amp; Packaging,{' '}
          <span className="text-orange-400">Manufactured for Global Markets</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg md:text-xl text-gray-100 max-w-2xl leading-relaxed text-justify mb-8 animate-fade-in">
          High-volume, cost-competitive production with world-class finishes — Spot UV,
          Matte Lamination, and Foil Embossing — delivered to e-commerce brands,
          independent publishers, and marketing agencies across the US, UK, and UAE.
        </p>

        {/* Capability chips */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 animate-fade-in">
          {[
            'Spot UV',
            'Matte Lamination',
            'Foil Embossing',
            'Rigid Mailer Boxes',
            'Hardcover Book Manufacturing',
            'FOB & CIF Incoterms',
          ].map((tag) => (
            <span
              key={tag}
              className="border border-white/25 bg-white/10 backdrop-blur-sm text-white text-xs sm:text-sm px-4 py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
          <a
            href="mailto:cosmo72@yahoo.com?subject=Sample%20Kit%20Request"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
          >
            Request a Sample Kit
          </a>
          <a
            href="#global-logistics"
            className="border border-white/40 hover:border-white/80 bg-transparent text-white font-medium px-8 py-3.5 rounded-lg transition-all duration-300 text-sm sm:text-base"
          >
            View Shipping Options
          </a>
        </div>
      </div>

      {/* ── Bottom category strip ── */}
      <div className="absolute bottom-0 left-0 w-full bg-black/55 backdrop-blur-sm py-3 px-4">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {[
            'Offset Printing',
            'Custom Packaging & Rigid Mailer Boxes',
            'Hardcover & Softcover Book Manufacturing',
            'Corporate Stationery',
            'Graphic Design & Pre-Press',
          ].map((item, i, arr) => (
            <React.Fragment key={item}>
              <span className="text-gray-100 text-xs sm:text-sm tracking-wide">{item}</span>
              {i < arr.length - 1 && (
                <span className="text-gray-600 hidden sm:inline">&middot;</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeAreCosmo;