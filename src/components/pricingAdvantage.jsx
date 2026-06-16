import React from 'react';

const PricingAdvantage = () => {
return ( <section className="bg-[#0d0d0d] py-20 px-6"> <div className="max-w-6xl mx-auto"> <h2 className="text-white text-4xl font-bold mb-10">
Why Source Printing From Pakistan? </h2>


    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-[#181818] p-6 rounded-xl">
        <h3 className="text-orange-400 font-bold mb-3">
          Up To 40% Cost Savings
        </h3>
        <p className="text-gray-300">
          Reduce production costs compared to local Western print shops.
        </p>
      </div>

      <div className="bg-[#181818] p-6 rounded-xl">
        <h3 className="text-orange-400 font-bold mb-3">
          Transparent Pricing
        </h3>
        <p className="text-gray-300">
          No hidden setup fees, plate charges, or surprise costs.
        </p>
      </div>

      <div className="bg-[#181818] p-6 rounded-xl">
        <h3 className="text-orange-400 font-bold mb-3">
          Freight Clarity
        </h3>
        <p className="text-gray-300">
          Itemized invoices with separate freight calculations.
        </p>
      </div>
    </div>
  </div>
</section>


);
};

export default PricingAdvantage;
