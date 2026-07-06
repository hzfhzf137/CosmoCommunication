import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// SEO configuration for each page
const seoConfig = {
  '/': {
    title: 'Custom Packaging & Premium Book Manufacturing | Cosmo Communication',
    description: 'High-volume B2B offset and digital printing solutions exported globally from Pakistan to the US, UK, and UAE. Custom boxes, book printing, and packaging. Request a free sample kit today.',
    keywords: 'custom printing, B2B printing, offset printing, digital printing, packaging, book manufacturing, Pakistan exports',
    ogTitle: 'Custom Packaging & Premium Book Manufacturing | Cosmo Communication',
    ogDescription: 'High-volume B2B offset and digital printing solutions exported globally.',
    ogImage: 'https://cosmocommunication.com/og-image.jpg',
    ogUrl: 'https://cosmocommunication.com/',
  },
  '/about-us': {
    title: 'About Cosmo Communication | Premium B2B Printing Solutions',
    description: 'Learn about Cosmo Communication\'s mission, culture, and commitment to delivering premium custom printing and packaging solutions to international B2B clients.',
    keywords: 'printing company, B2B manufacturer, custom packaging, printing services, Karachi printing',
    ogTitle: 'About Cosmo Communication',
    ogDescription: 'Premium B2B printing solutions and packaging manufacturer.',
    ogUrl: 'https://cosmocommunication.com/about-us',
  },
  '/product-and-services': {
    title: 'Custom Rigid Mailer Boxes & Book Printing Services | Cosmo Communication',
    description: 'Explore our comprehensive B2B printing services: custom rigid mailer boxes, hardcover & softcover book manufacturing, and premium packaging solutions for wholesale distribution.',
    keywords: 'custom rigid mailer boxes, book printing, hardcover manufacturing, softcover printing, wholesale packaging, B2B printing services',
    ogTitle: 'Product & Services | Cosmo Communication',
    ogDescription: 'Custom rigid mailer boxes, book printing, and premium packaging solutions.',
    ogUrl: 'https://cosmocommunication.com/product-and-services',
  },
  '/contact-us': {
    title: 'Contact Us | Cosmo Communication - Get a Free Printing Quote',
    description: 'Ready to transform your packaging? Contact Cosmo Communication for a free quote on custom printing and packaging solutions. Serving B2B clients globally.',
    keywords: 'contact printing company, printing quote, packaging quote, custom printing services',
    ogTitle: 'Contact Cosmo Communication',
    ogDescription: 'Get a free quote on custom printing and packaging solutions.',
    ogUrl: 'https://cosmocommunication.com/contact-us',
  },
  '/blog': {
    title: 'Printing & Packaging Blog | Cosmo Communication',
    description: 'Expert insights on custom printing, packaging design, manufacturing best practices, and B2B solutions for international buyers.',
    keywords: 'printing blog, packaging design, printing guides, manufacturing insights',
    ogTitle: 'Blog | Cosmo Communication',
    ogDescription: 'Expert insights on custom printing and packaging.',
    ogUrl: 'https://cosmocommunication.com/blog',
  },
};

export const useSeoMeta = () => {
  const location = useLocation();

  useEffect(() => {
    const config = seoConfig[location.pathname] || seoConfig['/'];
    
    // Update title
    document.title = config.title;
    
    // Update or create meta tags
    updateMetaTag('name', 'description', config.description);
    updateMetaTag('name', 'keywords', config.keywords);
    updateMetaTag('property', 'og:title', config.ogTitle);
    updateMetaTag('property', 'og:description', config.ogDescription);
    updateMetaTag('property', 'og:image', config.ogImage || 'https://cosmocommunication.com/og-image.jpg');
    updateMetaTag('property', 'og:url', config.ogUrl);
    updateMetaTag('property', 'og:type', 'website');
    updateMetaTag('name', 'twitter:card', 'summary_large_image');
    updateMetaTag('name', 'twitter:title', config.ogTitle);
    updateMetaTag('name', 'twitter:description', config.ogDescription);
    updateMetaTag('name', 'robots', 'index, follow');
    updateMetaTag('name', 'language', 'English');
    updateMetaTag('name', 'revisit-after', '7 days');
    
    // Scroll to top on page change
    window.scrollTo(0, 0);
  }, [location.pathname]);
};

const updateMetaTag = (type, name, content) => {
  let tag = document.querySelector(`meta[${type}="${name}"]`);
  
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(type, name);
    document.head.appendChild(tag);
  }
  
  tag.setAttribute('content', content);
};

export default useSeoMeta;
