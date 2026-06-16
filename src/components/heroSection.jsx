import React, { useEffect, useRef, useState } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-screen bg-gradient-to-r from-gray-900 to-black py-24 px-6 text-center ${
        isVisible ? 'animate-fadeInUp' : 'opacity-0'
      }`}
    >
      {/* Eyebrow */}
      <p className="text-orange-400 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
        Manufacturing Capabilities
      </p>

      {/* Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 pt-6 text-gray-100 font-roboto">
        Products &amp; Services
      </h1>

      {/* Sub-copy */}
      <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-400 font-roboto mb-6">
        From high-volume offset print runs to premium custom packaging and hardcover
        book manufacturing — every product is produced in-house at our Lahore facility
        and shipped internationally under FOB and CIF terms.
      </p>

      {/* Inline trust signals */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {[
          'ISO-Compliant Pre-Press',
          'Spot UV & Embossing In-House',
          'Air & Sea Freight Export',
          'Sample Kits Available',
        ].map((point) => (
          <span key={point} className="text-gray-500 text-xs sm:text-sm flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
            {point}
          </span>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;