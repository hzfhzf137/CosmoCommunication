/**
 * Schema.org Structured Data for SEO
 * Helps search engines understand your content and display rich snippets
 */

export const createOrganizationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Cosmo Communication',
    'url': 'https://cosmocommunication.com',
    'logo': 'https://cosmocommunication.com/logo.png',
    'description': 'High-volume B2B offset and digital printing solutions exported globally from Pakistan.',
    'sameAs': [
      'https://www.facebook.com/cosmocommunication',
      'https://twitter.com/cosmocommunication',
      'https://www.linkedin.com/company/cosmo-communication',
    ],
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Karachi, Pakistan',
      'addressCountry': 'PK'
    },
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+92-XXX-XXXXXXX',
      'contactType': 'Sales'
    },
    'founder': {
      '@type': 'Person',
      'name': 'Cosmo Communication Team'
    }
  };
};

export const createProductSchema = (product) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': product.name,
    'description': product.description,
    'brand': {
      '@type': 'Brand',
      'name': 'Cosmo Communication'
    },
    'offers': {
      '@type': 'AggregateOffer',
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/InStock'
    }
  };
};

export const createBlogPostSchema = (post) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'image': post.image,
    'datePublished': post.date,
    'dateModified': post.date,
    'author': {
      '@type': 'Organization',
      'name': post.author,
      'url': 'https://cosmocommunication.com'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Cosmo Communication',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://cosmocommunication.com/logo.png'
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://cosmocommunication.com/blog/${post.slug}`
    }
  };
};

export const createFAQSchema = (faqs) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
};

export const injectSchemaTag = (schema) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
};
