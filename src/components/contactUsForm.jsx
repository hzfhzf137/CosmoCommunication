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
    setSubmitMessage(
      'Thank you. Our export team will contact you within 24 hours.'
    );

    event.target.reset();

    setTimeout(() => {
      setSubmitMessage('');
    }, 5000);
  } else {
    setSubmitMessage('Something went wrong. Please try again.');
  }
} catch (error) {
  setSubmitMessage('Something went wrong. Please try again.');
} finally {
  setIsSubmitting(false);
}


};

return ( <div className="bg-blue-900 w-screen md:w-1/2 p-8 flex flex-col justify-center"> <form className="flex flex-col space-y-4" onSubmit={handleSubmit}> <h1 className="text-xl font-bold text-white text-center">
Request a Sample Kit </h1>


    <input
      type="text"
      name="company_name"
      required
      placeholder="Company Name"
      className="p-3 rounded bg-blue-800 text-white"
    />

    <input
      type="email"
      name="email"
      required
      placeholder="Business Email"
      className="p-3 rounded bg-blue-800 text-white"
    />

    <input
      type="text"
      name="shipping_country"
      required
      placeholder="Target Shipping Country"
      className="p-3 rounded bg-blue-800 text-white"
    />

    <select
      name="niche"
      required
      className="p-3 rounded bg-blue-800 text-white"
    >
      <option value="">Select Product Category</option>
      <option value="Packaging">Packaging</option>
      <option value="Books">Books</option>
      <option value="Corporate Printing">Corporate Printing</option>
    </select>

    <label className="text-white flex items-center gap-2">
      <input type="checkbox" name="gsm_testing" />
      I want to test specific GSM stocks
    </label>

    <textarea
      name="requirements"
      rows="5"
      placeholder="Tell us about your project..."
      className="p-3 rounded bg-blue-800 text-white"
    />

    <button
      type="submit"
      disabled={isSubmitting}
      className="bg-orange-500 py-3 rounded text-white font-semibold"
    >
      {isSubmitting ? 'Submitting...' : 'Request Sample Kit'}
    </button>
  </form>

  {submitMessage && (
    <p className="text-center text-white mt-4">{submitMessage}</p>
  )}
</div>


);
};

export default ContactUsForm;
