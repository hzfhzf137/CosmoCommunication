import React, { useState } from 'react';

const ClientCard = ({ logoUrl, name }) => {
  const [isLoaded, setIsLoaded] = useState(false);

<<<<<<< HEAD
  return (
    <div className="flex flex-col items-center h-auto w-28 md:w-36">
      <div
        className="relative h-24 w-24 md:w-32 md:h-32 flex justify-center items-center 
        overflow-hidden shadow-lg rounded-xl bg-neutral-900 
=======
const ClientCard = ({ logoUrl, name }) => {
  return (
    <div className="flex flex-col items-center h-auto w-28 md:w-36">
      <div
        className="h-24 w-24 md:w-32 md:h-32 flex justify-center items-center 
        overflow-hidden shadow-lg rounded-xl bg-black 
>>>>>>> 0f0338ad33395c49885542ef3cf3c28fb1cfd048
        hover:scale-110 hover:shadow-2xl transition-all duration-500"
      >
        {/* Skeleton Loader Pulse — Displays instantly and disappears only when the asset is ready */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-neutral-800 animate-pulse rounded-xl" />
        )}

        <img
          src={logoUrl}
          alt={`${name} Logo`}
<<<<<<< HEAD
          onLoad={() => setIsLoaded(true)}
          className={`object-contain h-full w-full transition-opacity duration-500 ease-in-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
=======
          className="object-contain h-full w-full"
>>>>>>> 0f0338ad33395c49885542ef3cf3c28fb1cfd048
        />
      </div>
      
      <p className="text-white text-sm md:text-base font-medium text-center mt-3 tracking-wide">
        {name}
      </p>
    </div>
  );
};

export default ClientCard;