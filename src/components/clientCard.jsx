import React from 'react';

const ClientCard = ({ logoUrl, name, isVisible, delay }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`flex flex-col items-center h-auto w-28 md:w-36 
        transform transition-transform duration-700 ease-out
        ${isVisible ? 'animate-fadeInUp' : 'opacity-0 scale-75'}`}
    >
      <div
        className="h-24 w-24 md:w-32 md:h-32 flex justify-center items-center 
        overflow-hidden shadow-lg rounded-xl bg-black 
        hover:scale-110 hover:shadow-2xl transition-all duration-500 animate-float"
      >
        <img
          src={logoUrl}
          alt="Client Logo"
          className="object-contain h-full w-full"
        />
      </div>
      <p className="text-white text-sm md:text-base font-medium text-center mt-3 tracking-wide">
        {name}
      </p>
    </div>
  );
};

export default ClientCard;
