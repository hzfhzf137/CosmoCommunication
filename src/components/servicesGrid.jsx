import React, { useEffect, useRef, useState } from 'react';

/* ─────────────────────────────────────────────
   SERVICE CATALOGUE  (international terminology)
───────────────────────────────────────────── */
const services = [
  { name: 'Custom Packaging & Rigid Mailer Boxes', color: 'bg-orange-100', type: 'packaging' },
  { name: 'Hardcover & Softcover Book Manufacturing', color: 'bg-blue-100', type: 'books' },
  { name: 'Annual Reports & Corporate Publications', color: 'bg-gray-200', type: 'books' },
  { name: 'Textbooks & Academic Workbooks', color: 'bg-gray-300', type: 'books' },
  { name: 'Branded Brochures & Marketing Collateral', color: 'bg-indigo-200', type: 'stationery' },
  { name: 'Catalogues & Product Lookbooks', color: 'bg-blue-200', type: 'stationery' },
  { name: 'Corporate Stationery Suites', color: 'bg-teal-200', type: 'stationery' },
  { name: 'Business Cards & Executive Cards', color: 'bg-indigo-300', type: 'stationery' },
  { name: 'Booklets & Saddle-Stitched Publications', color: 'bg-blue-300', type: 'books' },
  { name: 'Calendars & Planner Printing', color: 'bg-green-200', type: 'stationery' },
  { name: 'Carbonless NCR Books & Forms', color: 'bg-yellow-200', type: 'stationery' },
  { name: 'Corporate Gift Packaging', color: 'bg-pink-200', type: 'packaging' },
  { name: 'Custom Envelopes & Mailing Sleeves', color: 'bg-emerald-200', type: 'stationery' },
  { name: 'Flyers & Promotional Inserts', color: 'bg-cyan-200', type: 'stationery' },
  { name: 'Labels & Product Stickers', color: 'bg-lime-200', type: 'stationery' },
  { name: 'Letterheads & Official Stationery', color: 'bg-amber-200', type: 'stationery' },
  { name: 'Technical Manuals & Instruction Booklets', color: 'bg-rose-200', type: 'books' },
  { name: 'Memo Pads & Notepads', color: 'bg-sky-200', type: 'stationery' },
  { name: 'Restaurant Menus & Hospitality Print', color: 'bg-red-200', type: 'stationery' },
  { name: 'Newsletters & Internal Communications', color: 'bg-blue-300', type: 'stationery' },
  { name: 'Posters & Large-Format Display Print', color: 'bg-orange-300', type: 'stationery' },
  { name: 'Paper Supplies & Bulk Stock', color: 'bg-yellow-300', type: 'stationery' },
  { name: 'Personal Stationery & Invitations', color: 'bg-teal-300', type: 'stationery' },
  { name: 'Coupons & Promotional Vouchers', color: 'bg-purple-200', type: 'stationery' },
];

/* ─────────────────────────────────────────────
   LOGISTICS DATA
───────────────────────────────────────────── */
const logisticsChannels = [
  {
    icon: '✈',
    mode: 'Air Freight',
    partners: 'DHL · FedEx',
    description:
      'Ideal for sample kits, luxury rigid boxes, and time-sensitive orders. Fully tracked door-to-door delivery to the US, UK, UAE, and beyond. Transit times typically 3–7 business days from dispatch.',
    badge: 'Fast Delivery',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: '🚢',
    mode: 'Sea Freight',
    partners: 'Karachi Port (KICT / SAPT)',
    description:
      'Cost-optimised for high-volume bulk orders: full container (FCL) or shared container (LCL) shipments. Standard transit to European and North American ports is 18–28 days. Significant savings per unit at scale.',
    badge: 'Bulk Orders',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: '📋',
    mode: 'Export Compliance',
    partners: 'FOB · CIF Incoterms',
    description:
      'We prepare all commercial invoices, packing lists, certificates of origin, and customs documentation. Orders can be quoted on FOB Karachi or CIF destination port terms — whichever fits your procurement workflow.',
    badge: 'Full Documentation',
    badgeColor: 'bg-green-100 text-green-700',
  },
];

/* ─────────────────────────────────────────────
   ARTWORK SPECS
───────────────────────────────────────────── */
const artworkSpecs = [
  {
    label: 'Accepted File Formats',
    value: '.AI · .EPS · .PDF (vector-based)',
    note: 'All fonts must be outlined; linked images must be embedded before submission.',
  },
  {
    label: 'Colour Profile',
    value: 'CMYK or Pantone (PMS)',
    note: 'RGB files will be rejected at pre-press stage. Convert all colours to CMYK or supply Pantone solid coated references.',
  },
  {
    label: 'Resolution',
    value: '300 DPI minimum',
    note: 'Raster elements (photographs, textures) must be 300 DPI at final print size. Lower resolution images cannot be corrected in production.',
  },
  {
    label: 'Bleed & Safe Zone',
    value: '3 mm bleed on all sides',
    note: 'Keep all critical text and logos at least 5 mm inside the trim line. Bleed area must be filled with your background colour or image — do not leave it white.',
  },
];

/* ─────────────────────────────────────────────
   ANIMATED CARD HOOK
───────────────────────────────────────────── */
const useReveal = (count) => {
  const [animated, setAnimated] = useState(Array(count).fill(false));
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setAnimated((prev) => {
              const next = [...prev];
              next[idx] = true;
              return next;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    refs.current.forEach((r) => { if (r) observer.observe(r); });
    return () => { refs.current.forEach((r) => { if (r) observer.unobserve(r); }); };
  }, []);

  return { animated, refs };
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const ServicesGrid = () => {
  const serviceReveal = useReveal(services.length);
  const logisticsReveal = useReveal(logisticsChannels.length);
  const artworkReveal = useReveal(artworkSpecs.length);

  return (
    <>
      {/* ════════════════════════════════
          SECTION 1 — SERVICE CATALOGUE
      ════════════════════════════════ */}
      <section className="w-screen py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-xs font-semibold tracking-widest uppercase mb-2">
              Production Requirements
            </p>


            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Minimum Order Quantities
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto">
              Our production lines are optimized for commercial manufacturing and
              export orders.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border rounded-xl p-6">
              <h3 className="font-bold text-xl mb-2">
                Packaging & Rigid Boxes
              </h3>
              <p className="text-orange-500 text-4xl font-bold">
                500+
              </p>
              <p className="text-gray-500">Units MOQ</p>
            </div>

            <div className="border rounded-xl p-6">
              <h3 className="font-bold text-xl mb-2">
                Hardcover & Softcover Books
              </h3>
              <p className="text-orange-500 text-4xl font-bold">
                250+
              </p>
              <p className="text-gray-500">Units MOQ</p>
            </div>

            <div className="border rounded-xl p-6">
              <h3 className="font-bold text-xl mb-2">
                Catalogs & Brochures
              </h3>
              <p className="text-orange-500 text-4xl font-bold">
                1,000+
              </p>
              <p className="text-gray-500">Units MOQ</p>
            </div>
          </div>

        </div>
      </section>

      <section className="w-screen py-16 bg-gray-50">
        <div className="px-6 sm:px-12 md:px-16 lg:px-24 mb-10 text-center">
          <p className="text-orange-500 text-xs font-semibold tracking-widest uppercase mb-2">
            What We Produce
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Our Full Manufacturing Catalogue
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
            Every category below is produced entirely in-house at our Lahore facility.
            MOQs, lead times, and unit pricing available on request.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-6 sm:px-12 md:px-16 lg:px-24">
          {services.map((service, i) => (
            <div
              key={i}
              data-index={i}
              ref={(el) => (serviceReveal.refs.current[i] = el)}
              className={`${serviceReveal.animated[i] ? 'animate-fadeInUp' : 'opacity-0'} ${service.color}
                text-gray-900 p-5 rounded-xl shadow-sm hover:shadow-md
                transform transition-all duration-300 hover:scale-105
                flex items-center justify-center text-center min-h-[80px]`}
            >
              <h3 className="text-sm sm:text-base font-semibold font-roboto leading-snug">
                {service.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          SECTION 2 — GLOBAL LOGISTICS
      ════════════════════════════════ */}
      <section className="w-screen py-16 bg-gray-100">
  <div className="max-w-6xl mx-auto px-6">


<div className="text-center mb-12">
  <p className="text-orange-500 text-xs font-semibold tracking-widest uppercase mb-2">
    Production Infrastructure
  </p>

  <h2 className="text-3xl font-bold text-gray-900">
    Manufacturing Capabilities
  </h2>
</div>

<div className="grid md:grid-cols-2 gap-8">

  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h3 className="font-bold text-xl mb-4">
      Printing & Finishing
    </h3>

    <ul className="space-y-3 text-gray-600">
      <li>✓ Heidelberg Offset Printing Presses</li>
      <li>✓ High-Speed Digital Printing</li>
      <li>✓ Spot UV Coating</li>
      <li>✓ Foil Stamping</li>
      <li>✓ Matte & Gloss Lamination</li>
      <li>✓ Embossing & Debossing</li>
    </ul>
  </div>

  <div className="bg-white p-6 rounded-xl shadow-sm">
    <h3 className="font-bold text-xl mb-4">
      Packaging & Binding
    </h3>

    <ul className="space-y-3 text-gray-600">
      <li>✓ Automated Die-Cutting</li>
      <li>✓ Rigid Box Manufacturing</li>
      <li>✓ Hardcover Case Making</li>
      <li>✓ Perfect Binding</li>
      <li>✓ Saddle Stitching</li>
      <li>✓ Export Packaging Preparation</li>
    </ul>
  </div>

</div>


  </div>
</section>

      <section id="global-logistics" className="w-screen py-16 bg-gray-900 text-white">
        <div className="px-6 sm:px-12 md:px-16 lg:px-24">

          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-orange-400 text-xs font-semibold tracking-widest uppercase mb-2">
              Export Infrastructure
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Global Shipping &amp; Logistics
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
              We manage the full export chain from our production floor in Lahore to your
              warehouse door — anywhere in the world. All shipments are supported with
              complete customs documentation.
            </p>
          </div>

          {/* Channel cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {logisticsChannels.map((ch, i) => (
              <div
                key={i}
                data-index={i}
                ref={(el) => (logisticsReveal.refs.current[i] = el)}
                className={`${logisticsReveal.animated[i] ? 'animate-fadeInUp' : 'opacity-0'}
                  bg-gray-800 border border-gray-700 rounded-xl p-6
                  flex flex-col gap-4 hover:border-orange-500/50 transition-colors duration-300`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-3xl">{ch.icon}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${ch.badgeColor}`}>
                    {ch.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-0.5">{ch.mode}</h3>
                  <p className="text-orange-400 text-xs font-medium tracking-wide">{ch.partners}</p>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{ch.description}</p>
              </div>
            ))}
          </div>

          {/* Incoterms callout bar */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-orange-400 text-xl flex-shrink-0">⚖</span>
            <div>
              <p className="text-white font-semibold text-sm sm:text-base mb-0.5">
                International Incoterms Supported: FOB &amp; CIF
              </p>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                <strong className="text-gray-300">FOB Karachi</strong> — we cover all costs and risk until goods are loaded
                aboard the vessel at Karachi Port. You arrange onward freight and insurance.&nbsp;
                <strong className="text-gray-300">CIF (Cost, Insurance &amp; Freight)</strong> — we quote inclusive of freight
                and marine insurance to your named destination port. Both terms include full
                commercial export documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SECTION 3 — ARTWORK GUIDELINES
      ════════════════════════════════ */}
      <section className="w-screen py-14 bg-white">
        <center>

          {/* Header */}
          <div className="max-w-3xl mb-10">
            <p className="text-orange-500 text-xs font-semibold tracking-widest uppercase mb-2">
              For Graphic Designers & Creative Studios
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Artwork &amp; File Submission Guidelines
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              To ensure your artwork prints exactly as intended, please prepare all files
              to the specifications below before submitting. Files that do not meet these
              requirements will be flagged at pre-press and may delay your production
              schedule.
            </p>
          </div>

          {/* Spec rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-5xl">
            {artworkSpecs.map((spec, i) => (
              <div
                key={i}
                data-index={i}
                ref={(el) => (artworkReveal.refs.current[i] = el)}
                className={`${artworkReveal.animated[i] ? 'animate-fadeInUp' : 'opacity-0'}
                  border border-gray-200 rounded-xl p-5 hover:border-orange-300 transition-colors duration-300`}
              >
                <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1.5">
                  {spec.label}
                </p>
                <p className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                  {spec.value}
                </p>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  {spec.note}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="mt-8 flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 max-w-5xl">
            <span className="text-orange-500 text-lg flex-shrink-0 mt-0.5">ℹ</span>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              <strong className="text-gray-800">Unsure about your file?</strong> Send us your artwork before placing an order and our
              pre-press team will review it at no charge. Email files or a WeTransfer link to{' '}
              <a
                href="mailto:cosmo72@yahoo.com?subject=Artwork%20Pre-Press%20Check"
                className="text-orange-500 hover:text-orange-400 underline underline-offset-2 transition-colors duration-200"
              >
                cosmo72@yahoo.com
              </a>
              {' '}with the subject line <em>"Artwork Pre-Press Check"</em>.
            </p>
          </div>
        </center>
      </section>
    </>
  );
};

export default ServicesGrid;