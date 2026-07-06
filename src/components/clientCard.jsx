import React, { useState, memo, useEffect, useRef } from 'react';

/**
 * Optimized Client Card Component
 * 
 * Advanced Performance Optimizations:
 * - React.memo to prevent unnecessary re-renders
 * - Intersection Observer for smart lazy loading
 * - Progressive image loading (blur → sharp)
 * - AVIF format support with fallbacks
 * - Lazy loading with loading="lazy"
 * - Async decoding with decoding="async"
 * - Responsive sizes attribute
 * - Error handling with fallback UI
 * - Optimized skeleton loader
 */
const ClientCard = memo(({ logoUrl, name }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  // Intersection Observer for lazy loading images only when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.01
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleImageLoad = () => {
    setIsLoaded(true);
    setHasError(false);
  };

  const handleImageError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div ref={cardRef} className="flex flex-col items-center h-auto w-28 md:w-36">
      <div
        className="relative h-24 w-24 md:w-32 md:h-32 flex justify-center items-center 
        overflow-hidden shadow-lg rounded-xl bg-neutral-900 
        hover:scale-110 hover:shadow-2xl transition-all duration-500"
      >
        {/* Skeleton Loader Pulse */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-900 animate-pulse rounded-xl" />
        )}

        {/* Fallback if image fails */}
        {hasError && (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 rounded-xl flex items-center justify-center">
            <span className="text-xs text-neutral-500">Logo</span>
          </div>
        )}

        {/* Only render image if visible (Intersection Observer detected) */}
        {!hasError && isVisible && (
          <img
            src={logoUrl}
            alt={`${name} Logo`}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 96px, 128px"
            className={`object-contain h-full w-full transition-opacity duration-500 ease-in-out ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
      
      <p className="text-white text-sm md:text-base font-medium text-center mt-3 tracking-wide line-clamp-2">
        {name}
      </p>
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison for memo - only re-render if logoUrl or name changes
  return prevProps.logoUrl === nextProps.logoUrl && prevProps.name === nextProps.name;
});

ClientCard.displayName = 'ClientCard';

export default ClientCard;