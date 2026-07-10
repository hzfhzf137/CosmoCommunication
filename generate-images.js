#!/usr/bin/env node

/**
 * Image Generation Script - Auto-Generate Favicons & OG Images
 * 
 * This script generates favicon and og-image from cosmoLogo.png
 * 
 * Quick Start:
 *   npm install sharp
 *   node generate-images.js
 * 
 * Generated Files:
 *   ✓ public/favicon-16x16.png      (browser tabs - old browsers)
 *   ✓ public/favicon-32x32.png      (browser tabs - modern browsers)
 *   ✓ public/favicon.png             (PNG fallback)
 *   ✓ public/apple-touch-icon.png   (iOS home screen - 180x180)
 *   ✓ public/og-image.jpg           (Facebook/LinkedIn - 1200x630)
 *   ✓ public/twitter-image.jpg      (Twitter/X - 1200x630)
 */

import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';

// Colored console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// Get __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Check if sharp is installed and load it
let sharp;
async function loadSharp() {
  try {
    sharp = (await import('sharp')).default;
    return true;
  } catch (error) {
    log('\n❌ Sharp library not found!\n', 'red');
    log('Install with:', 'yellow');
    log('  npm install sharp\n', 'cyan');
    log('Then run:', 'yellow');
    log('  node generate-images.js\n', 'cyan');
    log('Alternative: Use free online tools (no installation needed):', 'yellow');
    log('  1. Favicon: https://www.favicon-generator.org/', 'cyan');
    log('  2. OG Image: https://www.canva.com/create/open-graph-image/\n', 'cyan');
    return false;
  }
}

/**
 * Get file size in human-readable format
 */
function getFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

/**
 * Generate all images
 */
async function generateImages() {
  const logoPath = path.join(__dirname, 'assets/cosmoLogo-C0-OtQs9.png');
  const publicPath = path.join(__dirname, 'public');

  // Verify logo exists
  if (!fs.existsSync(logoPath)) {
    log(`\n❌ Logo not found at:\n  ${logoPath}\n`, 'red');
    return false;
  }

  try {
    log('\n🖼️  Generating optimized images from cosmoLogo.png...\n', 'bright');

    // Create public directory if it doesn't exist
    if (!fs.existsSync(publicPath)) {
      fs.mkdirSync(publicPath, { recursive: true });
    }

    // Track file sizes
    const results = [];

    // 1. Generate 16x16 favicon PNG - Preserve transparency
    const file1 = path.join(publicPath, 'favicon-16x16.png');
    await sharp(logoPath)
      .resize(16, 16, { 
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png({ 
        compressionLevel: 9
      })
      .toFile(file1);
    const size1 = fs.statSync(file1).size;
    results.push(['favicon-16x16.png', size1, '16×16px (legacy)']);
    log(`✓ favicon-16x16.png (${getFileSize(size1)})`, 'green');

    // 2. Generate 32x32 favicon PNG - Preserve transparency
    const file2 = path.join(publicPath, 'favicon-32x32.png');
    await sharp(logoPath)
      .resize(32, 32, { 
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png({ 
        compressionLevel: 9
      })
      .toFile(file2);
    const size2 = fs.statSync(file2).size;
    results.push(['favicon-32x32.png', size2, '32×32px (modern)']);
    log(`✓ favicon-32x32.png (${getFileSize(size2)})`, 'green');

    // 3. Generate PNG fallback - Preserve transparency
    const file3 = path.join(publicPath, 'favicon.png');
    await sharp(logoPath)
      .resize(32, 32, { 
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png({ 
        compressionLevel: 9
      })
      .toFile(file3);
    const size3 = fs.statSync(file3).size;
    results.push(['favicon.png', size3, '32×32px (fallback)']);
    log(`✓ favicon.png (${getFileSize(size3)})`, 'green');

    // 4. Generate Apple Touch Icon (180x180) - White background for iOS
    const file4 = path.join(publicPath, 'apple-touch-icon.png');
    await sharp(logoPath)
      .resize(160, 160, {
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .extend({
        top: 10,
        bottom: 10,
        left: 10,
        right: 10,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .png({
        compressionLevel: 9,
        quality: 100
      })
      .toFile(file4);
    const size4 = fs.statSync(file4).size;
    results.push(['apple-touch-icon.png', size4, '180×180px (iOS)']);
    log(`✓ apple-touch-icon.png (${getFileSize(size4)})`, 'green');

    // 5. Generate OG Image (1200x630) for social media - White background
    const file5 = path.join(publicPath, 'og-image.jpg');
    await sharp(logoPath)
      .resize(500, 350, {
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .extend({
        top: 140,
        bottom: 140,
        left: 350,
        right: 350,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .jpeg({ quality: 95, progressive: true, mozjpeg: true })
      .toFile(file5);
    const size5 = fs.statSync(file5).size;
    results.push(['og-image.jpg', size5, '1200×630px (Facebook/LinkedIn)']);
    log(`✓ og-image.jpg (${getFileSize(size5)})`, 'green');

    // 6. Generate Twitter Card Image - White background
    const file6 = path.join(publicPath, 'twitter-image.jpg');
    await sharp(logoPath)
      .resize(500, 350, {
        fit: 'contain',
        kernel: 'lanczos3',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .extend({
        top: 140,
        bottom: 140,
        left: 350,
        right: 350,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .jpeg({ quality: 95, progressive: true, mozjpeg: true })
      .toFile(file6);
    const size6 = fs.statSync(file6).size;
    results.push(['twitter-image.jpg', size6, '1200×630px (Twitter/X)']);
    log(`✓ twitter-image.jpg (${getFileSize(size6)})`, 'green');

    // Summary
    const totalSize = size1 + size2 + size3 + size4 + size5 + size6;
    log('\n✅ All images generated successfully!', 'green');
    
    log('\n📊 Generated Files Summary:', 'cyan');
    results.forEach(([name, size, desc]) => {
      log(`   ${name.padEnd(24)} ${getFileSize(size).padStart(8)}  (${desc})`, 'cyan');
    });
    log(`   ${'─'.repeat(60)}`, 'cyan');
    log(`   ${'Total Size'.padEnd(24)} ${getFileSize(totalSize).padStart(8)}`, 'bright');

    log('\n📂 Files created in:', 'yellow');
    log(`   ${publicPath}\n`, 'cyan');

    log('📝 Next Steps:', 'yellow');
    log('   1. Hard refresh browser: Ctrl+Shift+R (or Cmd+Shift+R on Mac)', 'cyan');
    log('   2. Check favicon in browser tab', 'cyan');
    log('   3. Test OG image: https://www.opengraph.xyz/', 'cyan');
    log('   4. Deploy your website', 'cyan');
    log('   5. Share on social media to see preview\n', 'cyan');

    return true;
  } catch (error) {
    log(`\n❌ Error generating images: ${error.message}\n`, 'red');
    console.error(error);
    return false;
  }
}

// Run the script
async function main() {
  log('\n🚀 Starting Image Generation...\n', 'bright');
  
  // Load sharp first
  const sharpLoaded = await loadSharp();
  if (!sharpLoaded) {
    process.exit(1);
  }
  
  const success = await generateImages();
  if (!success) {
    process.exit(1);
  }
}

main();
