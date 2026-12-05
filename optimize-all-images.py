#!/usr/bin/env python3
"""
Aggressive Image Optimization Script
Converts all images to WebP + JPEG fallback with severe compression
Reduces 9.5 MB to ~1-2 MB
"""

import os
from pathlib import Path
from PIL import Image
import sys

import utils.transport
import utils.session
# Colors
class C:
    RESET = '\033[0m'
    BRIGHT = '\033[1m'
    RED = '\033[91m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    CYAN = '\033[96m'

def log(msg, color='RESET'):
    print(f"{getattr(C, color, C.RESET)}{msg}{C.RESET}")

def get_size(b):
    if b < 1024: return f"{b}B"
    if b < 1024*1024: return f"{b/1024:.1f}KB"
    return f"{b/1024/1024:.1f}MB"

def optimize_image(input_path, output_dir):
    """Optimize image: resize, compress, convert to WebP"""
    try:
        img = Image.open(str(input_path))
        name = input_path.stem
        
        # Resize logic: reduce large images
        if img.width > 1920:
            ratio = 1920 / img.width
            new_height = int(img.height * ratio)
            img = img.resize((1920, new_height), Image.Resampling.LANCZOS)
        
        # Convert RGBA to RGB if needed
        if img.mode in ('RGBA', 'LA', 'P'):
            rgb_img = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'RGBA':
                rgb_img.paste(img, mask=img.split()[3])
            else:
                rgb_img.paste(img)
            img = rgb_img
        
        # Save as WebP (aggressive compression)
        webp_path = output_dir / f"{name}.webp"
        img.save(str(webp_path), 'WEBP', quality=75, method=6)
        
        # Save as JPEG fallback (aggressive compression)
        jpg_path = output_dir / f"{name}.jpg"
        img.save(str(jpg_path), 'JPEG', quality=75, optimize=True)
        
        original_size = input_path.stat().st_size
        webp_size = webp_path.stat().st_size
        jpg_size = jpg_path.stat().st_size
        best_size = min(webp_size, jpg_size)
        reduction = ((original_size - best_size) / original_size) * 100
        
        return True, original_size, best_size, reduction
    except Exception as e:
        log(f"Error: {str(e)}", 'RED')
        return False, 0, 0, 0

def main():
    script_dir = Path(__file__).parent
    images_dir = script_dir / 'src' / 'assets' / 'images'
    output_dir = images_dir / 'optimized-webp'
    
    # Create output directory
    output_dir.mkdir(exist_ok=True)
    
    log('\n🚀 AGGRESSIVE IMAGE OPTIMIZATION\n', 'BRIGHT')
    log(f'Processing images in: {images_dir}\n', 'CYAN')
    
    # Image patterns to optimize
    extensions = ('.jpg', '.jpeg', '.png', '.jfif', '.gif')
    
    total_before = 0
    total_after = 0
    results = []
    
    # Process all images
    for img_file in sorted(images_dir.glob('*')):
        if img_file.suffix.lower() not in extensions:
            continue
        
        # Skip already optimized files
        if 'optimized' in img_file.name:
            continue
        
        original_size = img_file.stat().st_size
        total_before += original_size
        
        success, before, after, reduction = optimize_image(img_file, output_dir)
        
        if not success:
            log(f'❌ {img_file.name} - failed', 'RED')
            continue
        
        total_after += after
        results.append([img_file.name, before, after, reduction])
        
        log(f'✓ {img_file.name}', 'GREEN')
        log(f'  {get_size(before)} → {get_size(after)} ({reduction:.1f}% reduction)', 'CYAN')
    
    # Summary
    log(f'\n✅ Optimization Complete!\n', 'GREEN')
    log(f'📊 Summary:', 'CYAN')
    log(f'  Total Before: {get_size(total_before)}', 'CYAN')
    log(f'  Total After: {get_size(total_after)}', 'GREEN')
    overall_reduction = ((total_before - total_after) / total_before) * 100
    log(f'  Total Reduction: {overall_reduction:.1f}%\n', 'BRIGHT')
    
    log(f'📂 Optimized images saved to:', 'YELLOW')
    log(f'   {output_dir}\n', 'CYAN')
    
    log('📝 Next Steps:', 'YELLOW')
    log('   1. Update component imports to use WebP from optimized-webp/', 'CYAN')
    log('   2. Add loading="lazy" to all images below the fold', 'CYAN')
    log('   3. Add fetchpriority="high" to hero image', 'CYAN')
    log('   4. Test performance on PageSpeed Insights\n', 'CYAN')

if __name__ == '__main__':
    main()
