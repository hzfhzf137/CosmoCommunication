import React, { useEffect } from 'react';
import Navbar from '../components/navbar';
import WeAreCosmo from '../components/weAreCosmo';
import PricingAdvantage from './pricingAdvantage';
import HowWeWork from './howWeWork';
import LookOurCreation from '../components/lookOurCreation';
import ImageCardHandler from '../components/imageCardHandler';
import YearsAndClients from './yearsAndClients';
import ClientCardHolder from '../components/clientCardHolder';
import Footer from '../components/footer';
import '../App.css';

function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <Navbar />
      <WeAreCosmo />
      <LookOurCreation />
      <ImageCardHandler />
      <YearsAndClients />
      <PricingAdvantage />
      <HowWeWork />
      <ClientCardHolder />
      <Footer />
    </React.Fragment>
  );
}

export default Home;
