import React, { useEffect } from 'react';
import Navbar from './navbar';
import Footer from './footer';
import HeroSection from '../components/heroSection';
import ServicesGrid from '../components/servicesGrid';
import ClientCardHolder from './clientCardHolder';
import YearsAndClients from './yearsAndClients';
import PricingAdvantage from '../components/pricingAdvantage';

const ProductAndServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <Navbar />
      <HeroSection />
      <PricingAdvantage/>
      <ServicesGrid />
      <YearsAndClients/>
      <ClientCardHolder/>
      <Footer />
    </div>
  );
};

export default ProductAndServices;
