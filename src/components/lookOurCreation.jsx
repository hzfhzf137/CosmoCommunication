import React, { useRef, useEffect, useState } from 'react';

const LookOurCreation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  const fadeUp = `transition-all duration-700 ${
    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`;

  return (
    <div
      ref={sectionRef}
      className="bg-black text-white w-screen px-8 py-16 sm:px-14 md:px-20 lg:px-32"
    >
      <center>
      {/* ── Section label ── */}
      <p className={`text-orange-400 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4 ${fadeUp}`}>
        Who We Are
      </p>

      {/* ── Headline ── */}
      <h2
        className={`text-xl sm:text-2xl md:text-3xl font-bold mb-8 max-w-3xl leading-snug ${fadeUp} delay-100`}
      >
        A manufacturer built for international procurement — not just local walk-ins.
      </h2>

      {/* ── Two-column body copy ── */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl ${fadeUp} delay-200`}>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed text-justify">
          Cosmo Communication is a privately-owned offset printing and packaging
          manufacturer based in Lahore, Pakistan, with over 25 years of continuous
          production experience. We operate a modern in-house press capable of
          handling purchase orders from 500 to 500,000 units — at lead times and
          unit costs that simply cannot be matched by Western manufacturers.
        </p>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed text-justify">
          We work directly with international buyers: e-commerce brands sourcing
          premium unboxing packaging, independent authors commissioning hardcover
          and softcover print runs, and marketing agencies fulfilling branded
          collateral at scale. Every order ships export-ready from Karachi Port
          or via DHL/FedEx air courier, with full documentation under FOB and
          CIF Incoterms. To discuss a project or request a physical sample kit,
          email us at{' '}
          <a
            href="mailto:cosmo72@yahoo.com"
            className="text-orange-400 hover:text-orange-300 underline underline-offset-2 transition-colors duration-200"
          >
            cosmo72@yahoo.com
          </a>.
        </p>
      </div>

      {/* ── Stat strip ── */}
      <div
        className={`mt-12 border-t border-gray-800 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl ${fadeUp} delay-300`}
      >
        {[
          { value: '25+', label: 'Years in Production' },
          { value: '70+', label: 'International Clients' },
          { value: '500K+', label: 'Max Units Per Run' },
          { value: '3', label: 'Export Channels' },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl sm:text-3xl font-extrabold text-orange-400">{stat.value}</p>
            <p className="text-gray-500 text-xs sm:text-sm mt-1 leading-snug">{stat.label}</p>
          </div>
        ))}
      </div>
      </center>
    </div>
  );
};

export default LookOurCreation;