/**
 * Image Optimization Guide & Setup
 * 
 * This file guides you through creating optimized favicon and og-image from cosmoLogo.png
 * 
 * QUICK SETUP:
 * 
 * 1. FAVICON CREATION (Free Online Tools - 2 minutes)
 *    - Go to: https://www.favicon-generator.org/
 *    - Upload: src/assets/images/cosmoLogo.png
 *    - Download favicon package
 *    - Extract files to: public/
 *    Files needed:
 *      - favicon.ico (or favicon-32x32.png)
 *      - favicon-16x16.png
 *      - apple-touch-icon.png (180x180)
 * 
 * 2. OG-IMAGE CREATION (Social Media Preview)
 *    - Go to: https://www.canva.com/create/open-graph-image/
 *    - Use cosmoLogo.png as base
 *    - Dimensions: 1200px x 630px
 *    - Export as: og-image.jpg
 *    - Save to: public/og-image.jpg
 * 
 * 3. ALTERNATIVE: Using Command Line (ImageMagick)
 *    
 *    Install ImageMagick if you don't have it:
 *    Windows: choco install imagemagick
 *    Mac: brew install imagemagick
 *    Linux: sudo apt-get install imagemagick
 *    
 *    Then run these commands in terminal:
 *    
 *    # Create favicon (convert to .ico format)
 *    magick convert src/assets/images/cosmoLogo.png \
 *      -define icon:auto-resize=256,128,96,64,48,32,16 \
 *      public/favicon.ico
 *    
 *    # Create favicon PNG versions
 *    magick convert src/assets/images/cosmoLogo.png \
 *      -resize 32x32 public/favicon-32x32.png
 *    
 *    magick convert src/assets/images/cosmoLogo.png \
 *      -resize 16x16 public/favicon-16x16.png
 *    
 *    # Create Apple Touch Icon
 *    magick convert src/assets/images/cosmoLogo.png \
 *      -resize 180x180 -background white -gravity center \
 *      -extent 180x180 public/apple-touch-icon.png
 *    
 *    # Create OG Image (1200x630 for social media)
 *    magick convert src/assets/images/cosmoLogo.png \
 *      -resize 600x300 -background '#ffffff' -gravity center \
 *      -extent 1200x630 -quality 85 public/og-image.jpg
 * 
 * 4. VERIFY FILES
 *    After creation, verify these files exist:
 *    - public/favicon.ico
 *    - public/favicon-16x16.png
 *    - public/favicon-32x32.png
 *    - public/apple-touch-icon.png
 *    - public/og-image.jpg
 * 
 * 5. TEST
 *    Open DevTools (F12) → Application → Manifest
 *    You should see your favicon displayed
 * 
 * 6. SOCIAL MEDIA TEST
 *    Go to: https://www.opengraph.xyz/
 *    Paste your URL: https://cosmocommunication.com/
 *    Should see og-image preview
 */

// Alternative: Use Sharp library for Node.js image processing
// Install: npm install sharp
// Then use this script:

/*
const sharp = require('sharp');
const path = require('path');

const logoPath = path.join(__dirname, '../src/assets/images/cosmoLogo.png');
const publicPath = path.join(__dirname, '../public');

async function generateImages() {
  try {
    // Generate 32x32 favicon
    await sharp(logoPath)
      .resize(32, 32)
      .png()
      .toFile(path.join(publicPath, 'favicon-32x32.png'));
    console.log('✓ Created favicon-32x32.png');

    // Generate 16x16 favicon
    await sharp(logoPath)
      .resize(16, 16)
      .png()
      .toFile(path.join(publicPath, 'favicon-16x16.png'));
    console.log('✓ Created favicon-16x16.png');

    // Generate Apple Touch Icon (180x180)
    await sharp(logoPath)
      .resize(180, 180, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .png()
      .toFile(path.join(publicPath, 'apple-touch-icon.png'));
    console.log('✓ Created apple-touch-icon.png');

    // Generate OG Image (1200x630) - for social media
    await sharp(logoPath)
      .resize(600, 300, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .extend({
        top: 165,
        bottom: 165,
        left: 300,
        right: 300,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .jpeg({ quality: 85 })
      .toFile(path.join(publicPath, 'og-image.jpg'));
    console.log('✓ Created og-image.jpg');

    console.log('\n✅ All images generated successfully!');
  } catch (error) {
    console.error('Error generating images:', error);
  }
}

generateImages();
*/

export const imageOptimizationGuide = {
  favicon: {
    purpose: 'Browser tab icon and bookmarks',
    sizes: ['16x16', '32x32', '48x48', '64x64'],
    files: [
      'favicon-16x16.png',
      'favicon-32x32.png',
      'favicon.ico'
    ]
  },
  appleIcon: {
    purpose: 'iOS home screen icon',
    size: '180x180',
    file: 'apple-touch-icon.png'
  },
  ogImage: {
    purpose: 'Social media preview (Facebook, Twitter, LinkedIn)',
    size: '1200x630',
    format: 'jpg (85% quality)',
    file: 'og-image.jpg'
  },
  twitter: {
    purpose: 'Twitter card image',
    size: '1200x630',
    file: 'twitter-image.jpg'
  }
};

export default imageOptimizationGuide;
