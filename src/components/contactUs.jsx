import React, { useEffect } from 'react';
import Navbar from './navbar';
import MapComponent from './mapComponent';
import Address from './address';
import ContactUsForm from './contactUsForm';
import Footer from './footer';

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col justify-between overflow-x-hidden">
      <Navbar />
      
      {/* Container wrapper ensuring clean top clearance for the navbar and grid alignment */}
      <div className="max-w-6xl w-full mx-auto px-4 pt-32 pb-16 flex-grow">
        <div className="bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-white/5 flex flex-col md:flex-row">
          <Address />
          <ContactUsForm />
        </div>
      </div>

      <MapComponent />
      <Footer />
    </div>
  );
};

export default ContactUs;