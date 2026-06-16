import React from 'react';

const steps = [
{
title: 'Digital Blueprinting',
text: 'Upload AI or PDF artwork. Our prepress team verifies bleed lines, CMYK profiles and specifications.',
},
{
title: 'Physical Proofing',
text: 'Receive a structural prototype or physical sample for final approval.',
},
{
title: 'Mass Production & QA',
text: 'Production begins with color matching, binding checks and quality control.',
},
{
title: 'Customs & Freight',
text: 'Air or sea freight with customs documents and shipment tracking.',
},
];

const HowWeWork = () => {
return ( <section className="bg-black py-24"> <div className="max-w-6xl mx-auto px-6"> <h2 className="text-white text-center text-4xl font-bold mb-16">
How We Work </h2>


    <div className="grid md:grid-cols-4 gap-6">
      {steps.map((step, index) => (
        <div key={index} className="bg-[#151515] p-6 rounded-xl">
          <div className="text-orange-400 text-3xl font-bold mb-4">
            {index + 1}
          </div>
          <h3 className="text-white font-bold mb-3">
            {step.title}
          </h3>
          <p className="text-gray-400">
            {step.text}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


);
};

export default HowWeWork;
