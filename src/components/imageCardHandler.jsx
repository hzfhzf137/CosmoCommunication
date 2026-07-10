import { useState, useRef, useEffect } from 'react';
import ImageCard from '../components/imageCard';
import image1 from '../assets/images/optimized-webp/imageCreation2.webp';
import image2 from '../assets/images/optimized-webp/imageCreation3.webp';
import image3 from '../assets/images/optimized-webp/imageCreation4.webp';
import image4 from '../assets/images/optimized-webp/imageCreation5.webp';
import image5 from '../assets/images/optimized-webp/imageCreation6.webp';
import image6 from '../assets/images/optimized-webp/imageCreation1.webp';
import image7 from '../assets/images/optimized-webp/imageCreation7.webp';
import image8 from '../assets/images/optimized-webp/imageCreation8.webp';
import image9 from '../assets/images/optimized-webp/imageCreation9.webp';
import image10 from '../assets/images/optimized-webp/imageCreation10.webp';
import image11 from '../assets/images/optimized-webp/imageCreation11.webp';
import image12 from '../assets/images/optimized-webp/imageCreation12.webp';



const ImageCardHandler = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [visibleImages, setVisibleImages] = useState({});
  const galleryRef = useRef(null);

  const imagesData = [
    { id: 1, imageUrl: image1 },
    { id: 2, imageUrl: image2 },
    { id: 3, imageUrl: image3 },
    { id: 4, imageUrl: image4 },
    { id: 5, imageUrl: image5 },
    { id: 6, imageUrl: image6 },
    { id: 7, imageUrl: image7 },
    { id: 8, imageUrl: image8 },
    { id: 9, imageUrl: image9 },
    { id: 10, imageUrl: image10 },
    { id: 11, imageUrl: image11 },
    { id: 12, imageUrl: image12 },

  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleImages((prevVisible) => ({
              ...prevVisible,
              [entry.target.dataset.id]: true,
            }));
            observer.unobserve(entry.target); 
          }
        });
      },
      { threshold: 0.3 }
    );

    if (galleryRef.current) {
      galleryRef.current.childNodes.forEach((child) => {
        observer.observe(child);
      });
    }

    return () => {
      if (galleryRef.current) {
        galleryRef.current.childNodes.forEach((child) => {
          observer.unobserve(child);
        });
      }
    };
  }, []);

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className='bg-gray-900 w-screen'>
      <h2
        className={`text-base sm:text-lg md:text-xl lg:text-2xl font-bold pt-10 text-white`}
      >
        Our Recent Creations
      </h2>
    <div
      ref={galleryRef}
      className="grid grid-cols-2 rounded-sm sm:grid-cols-3 md:grid-cols-4 gap-4  pt-10 pb-5"
    >
      {imagesData.map((image) => (
        <ImageCard
          key={image.id}
          imageUrl={image.imageUrl}
          onClick={() => handleImageClick(image.imageUrl)}
          isVisible={visibleImages[image.id]}
          id={image.id}
        />
      ))}

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 rounded-sm flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[75vh] max-w-[75vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Selected"
              className="object-contain max-h-[75vh] max-w-[75vw] rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default ImageCardHandler;
