import React from 'react';

const Address = () => {
  return (
    <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white w-full md:w-5/12 p-8 md:p-12 flex flex-col justify-between">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-orange-100 block mb-3">
          Global Logistics Hub
        </span>
        <h2 className="text-3xl font-extrabold mb-6 tracking-tight">
          Cosmo Communication
        </h2>
        <p className="leading-relaxed text-orange-50 text-base mb-8">
          Abbot Road, Lakshmi Chowk,<br />
          Lahore-54000<br />
          Punjab, Pakistan.
        </p>
      </div>

      <div className="space-y-4 border-t border-white/20 pt-6">
        <p className="flex flex-col text-sm">
          <span className="text-orange-200 font-medium text-xs uppercase tracking-wider mb-0.5">Email</span>
          <a href="mailto:cosmo72@yahoo.com" className="text-base font-semibold hover:underline">
            cosmo72@yahoo.com
          </a>
        </p>
        <p className="flex flex-col text-sm">
          <span className="text-orange-200 font-medium text-xs uppercase tracking-wider mb-0.5">WhatsApp</span>
          <a href="https://wa.me/923056719654" className="text-base font-semibold hover:underline">
            +92 305 671 9654
          </a>
        </p>
        <p className="flex flex-col text-sm">
          <span className="text-orange-200 font-medium text-xs uppercase tracking-wider mb-0.5">Telephone</span>
          <a href="tel:+924236283501" className="text-base font-semibold hover:underline">
            +92 42 36283501
          </a>
        </p>
      </div>
    </div>
  );
};

export default Address;