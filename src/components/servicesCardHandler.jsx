import { useRef, useEffect, useState } from 'react';
import ServicesCard from './servicesCard';
import conceptAndDesign    from '../assets/images/optimized-webp/conceptAndDesign.webp';
import bindingAndPackaging from '../assets/images/optimized-webp/bindingAndPackaging.webp';
import binding             from '../assets/images/optimized-webp/binding.webp';
import printing            from '../assets/images/optimized-webp/printing.webp';

const ServicesCardHandler = () => {
  const [visibleCards, setVisibleCards] = useState({});
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute('data-index');
            setVisibleCards((prev) => ({ ...prev, [index]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    sectionRefs.current.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => { sectionRefs.current.forEach((ref) => { if (ref) observer.unobserve(ref); }); };
  }, []);

  const services = [
    {
      title: 'GRAPHIC DESIGN & PRE-PRESS',
      image: conceptAndDesign,
      description:
        'Full creative and technical pre-press services — from initial concept through to print-ready files. We work in Adobe Illustrator, InDesign, and Photoshop, and can adapt your existing brand guidelines or develop artwork from scratch. Every file is checked for colour profile, bleed, and resolution compliance before going to press.',
      bgColor: 'bg-gray-200',
    },
    {
      title: 'BOOK BINDING & FINISHING',
      image: binding,
      description:
        'Perfect binding, saddle-stitching, case binding, and section sewn — all executed in-house. Suitable for paperback novels, hardcover editions, corporate reports, academic textbooks, and branded journals. Finishing options include head and tail bands, ribbon markers, and custom endpapers.',
      bgColor: 'bg-yellow-200',
    },
    {
      title: 'CUSTOM PACKAGING & RIGID MAILER BOXES',
      image: bindingAndPackaging,
      description:
        'Premium unboxing packaging engineered for e-commerce and luxury retail. Options include rigid setup boxes, collapsible mailer boxes, slipcase packaging, and custom inserts. Available with Spot UV, Matte/Gloss Lamination, Foil Stamping, Embossing, and Debossing finishes to match your brand identity.',
      bgColor: 'bg-green-200',
    },
    {
      title: 'OFFSET & DIGITAL PRINT PRODUCTION',
      image: printing,
      description:
        'High-speed, high-fidelity offset printing for runs from 500 to 500,000 units. Four-colour CMYK process as standard; Pantone spot colour on request. Substrates include coated and uncoated art paper, kraft, board, and specialty stocks. Every print run undergoes colour-bar quality control before approval.',
      bgColor: 'bg-blue-200',
    },
  ];

  return (
    <div className="w-screen grid grid-cols-1 sm:grid-cols-2 gap-6 p-8 mb-10">
      {services.map((service, index) => (
        <div
          key={index}
          ref={(el) => (sectionRefs.current[index] = el)}
          data-index={index}
          className={`opacity-0 translate-y-10 ${
            visibleCards[index] ? 'opacity-100 translate-y-0 transition-all duration-1000' : ''
          }`}
        >
          <ServicesCard
            title={service.title}
            image={service.image}
            description={service.description}
            bgColor={service.bgColor}
          />
        </div>
      ))}
    </div>
  );
};

export default ServicesCardHandler;