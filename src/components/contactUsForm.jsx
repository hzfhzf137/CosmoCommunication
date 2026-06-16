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

    return (
        <div className="bg-blue-900 w-screen md:w-1/2 p-8 flex flex-col justify-center">

            <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>

                {/* TITLE */}
                <h1 className="text-xl font-bold text-white text-center">
                    Request a Sample Kit
                </h1>

                {/* COMPANY */}
                <input
                    type="text"
                    name="company_name"
                    required
                    placeholder="Company / Brand Name"
                    className="p-3 rounded bg-blue-800 text-white"
                />

                {/* EMAIL */}
                <input
                    type="email"
                    name="email"
                    required
                    placeholder="Business Email Address"
                    className="p-3 rounded bg-blue-800 text-white"
                />

                {/* SHIPPING COUNTRY */}
                <input
                    type="text"
                    name="shipping_country"
                    required
                    placeholder="Shipping Country (e.g. USA, UK, UAE)"
                    className="p-3 rounded bg-blue-800 text-white"
                />

                {/* PRODUCT INTEREST */}
                <select
                    name="product_interest"
                    required
                    className="p-3 rounded bg-blue-800 text-white"
                >
                    <option value="">Product of Interest</option>
                    <option value="Custom Packaging">Custom Packaging</option>
                    <option value="Book Manufacturing">Book Manufacturing</option>
                    <option value="Corporate Stationery">Corporate Stationery</option>
                </select>

                {/* GSM / MATERIAL OPTION */}
                <select
                    name="gsm_preference"
                    className="p-3 rounded bg-blue-800 text-white"
                >
                    <option value="">Paper / GSM Preference (Optional)</option>
                    <option value="70-90 GSM">70–90 GSM (Light Paper)</option>
                    <option value="100-130 GSM">100–130 GSM (Standard)</option>
                    <option value="150-250 GSM">150–250 GSM (Premium)</option>
                    <option value="300+ GSM">300+ GSM (Packaging / Boxes)</option>
                </select>

                {/* CHECKBOX */}
                <label className="text-white flex items-center gap-2 text-sm">
                    <input type="checkbox" name="gsm_testing" />
                    I want physical GSM / material samples included
                </label>

                {/* MESSAGE */}
                <textarea
                    name="requirements"
                    rows="5"
                    placeholder="Please specify:
- Preferred box dimensions
- Paper coating (matte / gloss / kraft)
- Printing requirements
- Any reference samples you want us to match"
                    className="p-3 rounded bg-blue-800 text-white"
                />

                {/* SUBMIT */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-orange-500 py-3 rounded text-white font-semibold hover:bg-orange-600 transition"
                >
                    {isSubmitting ? 'Submitting...' : 'Request Sample Kit'}
                </button>
            </form>

            {/* MESSAGE */}
            {submitMessage && (
                <p className="text-center text-white mt-4">{submitMessage}</p>
            )}
        </div>
    );
};

export default ContactUsForm;