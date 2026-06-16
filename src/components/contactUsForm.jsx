import React, { useState } from 'react';

const ContactUsForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    const formData = new FormData(event.target);

    try {
      const response = await fetch('https://formspree.io/f/mldrnwag', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (response.ok) {
        setSubmitMessage('Thank you. Our export team will contact you within 24 hours.');
        event.target.reset();
        setTimeout(() => setSubmitMessage(''), 5000);
      } else {
        setSubmitMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-blue-900 w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
      <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Request a Sample Kit
          </h1>
          <p className="text-neutral-400 text-sm">
            Fill out your printing metrics below for direct export processing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="company_name"
            required
            placeholder="Company / Brand Name"
            className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-sm transition"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Business Email Address"
            className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-sm transition"
          />
        </div>

        <input
          type="text"
          name="shipping_country"
          required
          placeholder="Shipping Country (e.g. USA, UK, UAE)"
          className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-sm transition"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            name="product_interest"
            required
            className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:border-orange-500 text-sm transition"
          >
            <option value="" className="text-neutral-500">Product of Interest</option>
            <option value="Custom Packaging">Custom Packaging</option>
            <option value="Book Manufacturing">Book Manufacturing</option>
            <option value="Corporate Stationery">Corporate Stationery</option>
          </select>

          <select
            name="gsm_preference"
            className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white focus:outline-none focus:border-orange-500 text-sm transition"
          >
            <option value="">Paper / GSM Preference (Optional)</option>
            <option value="70-90 GSM">70–90 GSM (Light Paper)</option>
            <option value="100-130 GSM">100–130 GSM (Standard)</option>
            <option value="150-250 GSM">150–250 GSM (Premium)</option>
            <option value="300+ GSM">300+ GSM (Packaging / Boxes)</option>
          </select>
        </div>

        <label className="text-neutral-300 flex items-center gap-3 text-sm select-none cursor-pointer py-1">
          <input 
            type="checkbox" 
            name="gsm_testing" 
            className="w-4 h-4 rounded border-neutral-700 bg-neutral-800 text-orange-500 focus:ring-0 focus:ring-offset-0 accent-orange-500"
          />
          I want physical GSM / material samples included
        </label>

        <textarea
          name="requirements"
          rows="4"
          placeholder="Please specify custom box dimensions, paper coating preferences (matte, gloss, kraft), or specific printing requirements..."
          className="p-3.5 rounded-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 text-sm transition resize-none"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-lg shadow-xl hover:scale-[1.01] transition-all duration-200 text-sm sm:text-base tracking-wide"
        >
          {isSubmitting ? 'Processing Submission...' : 'Send Request'}
        </button>
      </form>

      {submitMessage && (
        <div className="mt-4 p-3 bg-neutral-800 border border-neutral-700 rounded-lg text-center text-sm font-medium text-orange-400 animate-fade-in">
          {submitMessage}
        </div>
      )}
    </div>
  );
};

export default ContactUsForm;