# Chok Chok Lab - Copilot Instructions

## Project Overview
This is a K-Beauty e-commerce website for "Chok Chok Lab" - an Italian platform specializing in Korean skincare and beauty products. The site is built with vanilla HTML/CSS/JavaScript and follows a multi-page structure with shared components.

## Architecture & File Structure

### Core Structure
- `HTML/` - All page templates (index.html is main landing page)
- `CSS/` - Centralized styling (index.css contains all styles)
- `JS/` - JavaScript functionality (index.js handles main interactions)
- `asset/media/` - Images organized by type (logo/, products/, all icon/)

### Key Design Patterns
- **Monolithic CSS**: All styles consolidated in `CSS/index.css` with clear section separators
- **Component-based HTML**: Reusable navigation and layout patterns across pages
- **Asset organization**: Images grouped by purpose in nested folders

## Development Conventions

### CSS Organization
```css
/* Main sections follow this order: */
1. Global/body styles
2. Animation keyframes (@keyframes)
3. Header/navigation (.stickySignup, .navbar)
4. Page sections (.vegan-promo, .ChiSiamo, .containerNuoviArrivi)
5. Responsive breakpoints (@media queries)
```

### Color Palette & Branding
- Primary brand colors: `#d67387` (pink), `#382b43` (dark purple), `#d16221` (orange)
- Background: `#fdf6f6` (light pink)
- Text hierarchy: Brand headers use serif fonts, body text uses Arial/sans-serif

### JavaScript Patterns
- **Product Gallery**: Interactive carousel in `JS/index.js` with fade transitions
- **Animation System**: Falling leaves effect with SVG creation and cleanup
- **Message Rotation**: Sticky header messages cycle every 5 seconds
- **Error Handling**: Image fallbacks with `onerror` attributes

## Critical Implementation Details

### Product Gallery System
Located in `containerNuoviArrivi` section - displays 3 products (prev/main/next) with:
- Products array defines all data (name, description, price, image paths)
- Navigation with fade animations and automatic cleanup
- Responsive design hides side products on mobile

### Navigation Structure
Complex dropdown menus with external links to `https://www.chokchoklab.com/` subpages:
- Skincare categories (struccante, detergente, tonico, etc.)
- Skin conditions (acne, pelle-secca, etc.)
- Brand pages (anua, beauty-of-joseon, etc.)

### Asset Path Conventions
All assets use relative paths from HTML files: `../asset/media/[category]/[filename]`
- Logo: `A_minimalist_logo1.png`
- Background: `a background image.jpg`
- Products: numbered/named files in `products/` folder

## Performance Considerations
- Image fallbacks implemented for broken product images
- CSS animations use `transform` and `opacity` for hardware acceleration
- JavaScript includes cleanup for dynamically created elements (falling leaves)

## Testing & Development
- `test-animation.js` is a temporary file for testing gallery animations
- Most pages (`contactUs.html`, `preferiti.html`) are placeholder templates
- Main functionality concentrated in `index.html` and supporting files

## Language & Localization
- Primary language: Italian (lang="it")
- SEO optimized with Italian keywords for K-Beauty market
- Language selector in navbar (IT/EN) - currently display-only

When modifying this codebase:
1. Maintain the existing monolithic CSS structure
2. Use the established color palette and font hierarchy
3. Follow the asset path conventions for new images
4. Test gallery animations with the existing product data structure
5. Keep Italian language consistency for new content