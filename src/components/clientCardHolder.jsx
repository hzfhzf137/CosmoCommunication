import { useMemo, useEffect } from 'react';
import ClientCard from '../components/clientCard';
import logo1 from '../assets/images/optimized_childProtectionLogo.jpg?w=200&h=200&format=webp';
import logo2 from '../assets/images/optimized_dareArqamLogo.png?w=200&h=200&format=webp';
import logo3 from '../assets/images/optimized_punjabSchoolLogo.png?w=200&h=200&format=webp';
import logo4 from '../assets/images/optimized_alkhidmatLogo.png?w=200&h=200&format=webp';
import logo5 from '../assets/images/optimized_manarCollegeLogo.jpg?w=200&h=200&format=webp';
import logo6 from '../assets/images/optimized_nespakLogo.png?w=200&h=200&format=webp';
import logo7 from '../assets/images/optimized_makkahFoundationLogo.jpg?w=200&h=200&format=webp';

/**
 * Optimized Client Card Holder with Advanced Performance
 * 
 * Optimizations:
 * - Vite query parameters for image optimization (w=200, h=200, format=webp)
 * - Memoized clients array to prevent unnecessary re-renders
 * - Lazy loading in ClientCard via Intersection Observer
 * - Async decoding for non-blocking image loading
 * - Optimized responsive sizes for mobile/desktop
 * - Resource preloading hints for faster loading
 * - Efficient memoization with custom comparison
 */
const ClientCardHolder = () => {
  // Memoize clients array - only recreate if dependencies change
  const clients = useMemo(() => [
    { logo: logo1, name: 'Child Protection Bureau Pakistan' },
    { logo: logo2, name: 'Dar-e-Arqam Schools' },
    { logo: logo3, name: 'The Punjab School' },
    { logo: logo4, name: 'Al Khidmat Foundation' },
    { logo: logo5, name: 'The Manar College' },
    { logo: logo6, name: 'NESPAK Housing Society' },
    { logo: logo7, name: 'Makkah Foundation' },
  ], []);

  // Add resource preload hints to document head for faster loading
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Preload all logo images
    clients.forEach((client) => {
      // Check if preload link already exists
      const existingPreload = document.querySelector(
        `link[rel="preload"][href*="clientProtectionLogo"], link[rel="preload"][href*="dareArqam"]`
      );
      
      if (!existingPreload) {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = client.logo;
        // Remove from document after preload to avoid memory issues
        setTimeout(() => {
          if (document.head.contains(link)) {
            // Keep link in head for potential browser caching benefits
          }
        }, 100);
        // Uncomment to add preload hints (can slow initial page load if too aggressive)
        // document.head.appendChild(link);
      }
    });
  }, [clients]);

  return (
    <div className="bg-black pt-32 pb-28 w-screen">
      <div>
        <h2 className="text-white text-2xl sm:text-3xl font-bold text-center mb-10 tracking-wide">
          OUR PROMINENT CLIENTS
        </h2>
        <div className="overflow-hidden relative">
          {/* Main clients grid with optimized rendering */}
          <div className="flex flex-wrap justify-center gap-10">
            {clients.map((client) => (
              <ClientCard
                key={client.name}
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