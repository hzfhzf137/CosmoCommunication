#!/usr/bin/env python3
"""
Image Optimization Script for Client Logos
Compresses images to reduce file size while maintaining quality
"""

import os
from pathlib import Path
from PIL import Image
import sys

# Define colors for terminal output
class Colors:
    RESET = '\033[0m'
    BRIGHT = '\033[1m'
    RED = '\033[91m'
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'

def log(message, color='RESET'):
    """Print colored message"""
    color_code = getattr(Colors, color, Colors.RESET)
    print(f"{color_code}{message}{Colors.RESET}")

def get_file_size(bytes_size):
    """Convert bytes to human-readable format"""
    if bytes_size < 1024:
        return f"{bytes_size} B"
    elif bytes_size < 1024 * 1024:
        return f"{bytes_size / 1024:.1f} KB"
    else:
        return f"{bytes_size / (1024 * 1024):.1f} MB"

def optimize_image(input_path, output_path, max_width=400, max_height=400, quality=75):
    """
    Optimize image by resizing and compressing
    """
    try:
        # Convert to string if Path object
        input_str = str(input_path)
        output_str = str(output_path)
        
        # Open image
        img = Image.open(input_str)
        
        # Convert RGBA to RGB if needed (for JPEG)
        if img.mode in ('RGBA', 'LA', 'P'):
            # Create white background
            background = Image.new('RGB', img.size, (255, 255, 255))
            background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = background
        
        # Resize if larger than max dimensions
        img.thumbnail((max_width, max_height), Image.Resampling.LANCZOS)
        
        # Save with optimization
        if input_str.lower().endswith('.png'):
            img.save(output_str, 'PNG', optimize=True)
        else:
            img.save(output_str, 'JPEG', quality=quality, optimize=True)
        
        return True
    except Exception as e:
        log(f"Error optimizing {input_path}: {str(e)}", 'RED')
        return False

def main():
    # Define paths
    script_dir = Path(__file__).parent
    images_dir = script_dir / 'src' / 'assets' / 'images'
    
    # Client logos to optimize
    logos = [
        'childProtectionLogo.jpg',
        'dareArqamLogo.png',
        'punjabSchoolLogo.png',
        'alkhidmatLogo.png',
        'manarCollegeLogo.jpg',
        'nespakLogo.png',
        'makkahFoundationLogo.jpg',
    ]
    
    log('\n🖼️  Starting Logo Optimization...\n', 'BRIGHT')
    
    # Check if source directory exists
    if not images_dir.exists():
        log(f'❌ Images directory not found at: {images_dir}\n', 'RED')
        sys.exit(1)
    
    total_before = 0
    total_after = 0
    results = []
    
    # Optimize each logo
    for logo_name in logos:
        input_path = images_dir / logo_name
        output_path = images_dir / f"optimized_{logo_name}"
        
        if not input_path.exists():
            log(f'⚠️  Skipping {logo_name} - file not found', 'YELLOW')
            continue
        
        # Get original size
        original_size = input_path.stat().st_size
        total_before += original_size
        
        # Optimize image
        if optimize_image(input_path, output_path, max_width=400, max_height=400, quality=75):
            # Get optimized size
            optimized_size = output_path.stat().st_size
            total_after += optimized_size
            
            # Calculate reduction
            reduction = ((original_size - optimized_size) / original_size) * 100
            
            results.append([
                logo_name,
                get_file_size(original_size),
                get_file_size(optimized_size),
                f"{reduction:.1f}%"
            ])
            
            log(f"✓ {logo_name}", 'GREEN')
            log(f"  Original:  {get_file_size(original_size)} → Optimized: {get_file_size(optimized_size)} ({reduction:.1f}% reduction)", 'CYAN')
    
    # Summary
    log('\n✅ Optimization Complete!\n', 'GREEN')
    log('📊 Optimization Results:', 'CYAN')
    log('─' * 80, 'CYAN')
    
    print(f"{Colors.CYAN}{'File Name':<30} {'Before':<12} {'After':<12} {'Reduction':<12}{Colors.RESET}")
    log('─' * 80, 'CYAN')
    
    for result in results:
        print(f"{Colors.CYAN}{result[0]:<30} {result[1]:<12} {result[2]:<12} {result[3]:<12}{Colors.RESET}")
    
    log('─' * 80, 'CYAN')
    print(f"{Colors.CYAN}{'TOTAL':<30} {get_file_size(total_before):<12} {get_file_size(total_after):<12}", end='')
    
    if total_before > 0:
        total_reduction = ((total_before - total_after) / total_before) * 100
        print(f" {total_reduction:.1f}%{Colors.RESET}")
    else:
        print(f"{Colors.RESET}")
    
    log(f'\n📂 Optimized files saved in: {images_dir}\n', 'YELLOW')
    
    log('📝 Next Steps:', 'YELLOW')
    log('   1. The optimized images are ready in the src/assets/images/ folder', 'CYAN')
    log('   2. Check the "optimized_" prefixed files for optimized versions', 'CYAN')
    log('   3. Update clientCardHolder.jsx to use the optimized versions', 'CYAN')
    log('   4. Clear browser cache and refresh to see changes\n', 'CYAN')

if __name__ == '__main__':
    main()
