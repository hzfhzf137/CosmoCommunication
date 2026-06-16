import React from 'react';
import ClientCard from '../components/clientCard';
import logo1 from '../assets/images/childProtectionLogo.jpg';
import logo2 from '../assets/images/dareArqamLogo.png';
import logo3 from '../assets/images/punjabSchoolLogo.png';
import logo4 from '../assets/images/alkhidmatLogo.png';
import logo5 from '../assets/images/manarCollegeLogo.jpg';
import logo6 from '../assets/images/nespakLogo.png';
import logo7 from '../assets/images/makkahFoundationLogo.jpg';

const ClientCardHolder = () => {
  const clients = [
    { logo: logo1, name: 'Child Protection Bureau Pakistan' },
    { logo: logo2, name: 'Dar-e-Arqam Schools' },
    { logo: logo3, name: 'The Punjab School' },
    { logo: logo4, name: 'Al Khidmat Foundation' },
    { logo: logo5, name: 'The Manar College' },
    { logo: logo6, name: 'NESPAK Housing Society' },
    { logo: logo7, name: 'Makkah Foundation' },
  ];

  return (
    <div className="bg-black pt-32 pb-28 w-screen">
      <div>
        <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-10 tracking-wide">
          OUR PROMINENT CLIENTS
        </h2>
        <div className="overflow-hidden relative">
          <div className="flex flex-wrap justify-center gap-10">
            {clients.map((client, index) => (
              <ClientCard
                key={index}
                logoUrl={client.logo}
                name={client.name}
                isVisible={true}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientCardHolder;