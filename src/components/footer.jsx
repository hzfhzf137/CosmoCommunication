import React from 'react';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 w-screen pt-12 pb-8">
      <div className="container mx-auto px-6 sm:px-12">

        {/* ── Top row: brand + nav columns ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-10 border-b border-gray-800">

          {/* Brand column */}
          <div>
            <p className="text-white font-bold text-base tracking-wide mb-2">
              Cosmo Communication
            </p>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
              Premium offset printing and packaging manufacturer based in Lahore,
              Pakistan. Exporting to the US, UK, UAE, and beyond since 1999.
            </p>

            <div className="mb-4">

              {/* EMAIL */}
              <a
                href="mailto:cosmo72@yahoo.com?subject=International%20Enquiry"
                className="text-orange-400 hover:text-orange-300 text-xs sm:text-sm underline underline-offset-2 transition-colors duration-200 block mb-2"
              >
                cosmo72@yahoo.com
              </a>

              {/* 🔥 NEW TRUST BADGE */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
                <p className="text-gray-300 text-[11px] sm:text-xs leading-snug">
                  <span className="text-orange-400 font-semibold">
                    B2B Global Support:
                  </span>{' '}
                  Active communication across US (EST), UK (GMT), and UAE (GST)
                  standard business hours for fast production coordination and artwork approvals.
                </p>
              </div>

            </div>
          </div>

          {/* Export info column */}
          <div>
            <p className="text-gray-200 text-xs font-semibold tracking-widest uppercase mb-3">
              Export &amp; Logistics
            </p>
            <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
              <li>Air Freight via DHL &amp; FedEx</li>
              <li>Sea Freight via Karachi Port</li>
              <li>FOB &amp; CIF Incoterms supported</li>
              <li>Full customs documentation</li>
              <li>Sample kits available globally</li>
            </ul>
          </div>

          {/* Markets column */}
          <div>
            <p className="text-gray-200 text-xs font-semibold tracking-widest uppercase mb-3">
              Markets We Serve
            </p>
            <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
              <li>E-commerce brands (US, UK, UAE)</li>
              <li>Independent &amp; self-publishing authors</li>
              <li>Marketing &amp; creative agencies</li>
              <li>Corporate procurement teams</li>
              <li>Retail packaging buyers</li>
            </ul>
          </div>

        </div>

        {/* ── Social row ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-8">
          <p className="text-gray-400 text-xs sm:text-sm">
            Connect with us for project updates and production snapshots:
          </p>

          <div className="flex space-x-4">
            <a
              href="https://api.whatsapp.com/send?phone=923008423278"
              className="text-green-400 hover:text-green-500 transition-transform duration-300 hover:scale-110"
              aria-label="Chat on WhatsApp"
            >
              <FaWhatsapp size={34} />
            </a>

            <a
              href="https://www.instagram.com/cosmocommunication27"
              className="text-pink-500 hover:text-pink-400 transition-transform duration-300 hover:scale-110"
              aria-label="Follow on Instagram"
            >
              <FaInstagram size={34} />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61564328393848&mibextid=LQQJ4d"
              className="text-blue-500 hover:text-blue-400 transition-transform duration-300 hover:scale-110"
              aria-label="Follow on Facebook"
            >
              <FaFacebook size={34} />
            </a>
          </div>
        </div>

        {/* ── Copyright */}
        <div className="mt-8 border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            &copy; {new Date().getFullYear()} Cosmo Communication, Lahore, Pakistan. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;