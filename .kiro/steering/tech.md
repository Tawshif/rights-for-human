# Technology Stack & Build System

## Build System
- **Vite** - Modern build tool and dev server
- **Node.js** - Runtime environment
- **npm** - Package manager

## Frontend Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS custom properties
- **Vanilla JavaScript** - No framework dependencies
- **Bootstrap 5.3.2** - UI component library
- **Popper.js** - Tooltip and popover positioning
- **Lucide Icons** - Icon library via CDN

## CSS Architecture
- **Modular CSS** - Organized in `assets/css/` with clear separation:
  - `base/` - Reset, variables, typography, utilities
  - `components/` - Reusable UI components
  - `layout/` - Grid, header, footer
  - `sections/` - Page-specific sections
- **CSS Custom Properties** - Design tokens in `:root`
- **Mobile-first responsive design**
- **CSS imports** - Main file imports all partials

## Development Tools
- **PostCSS** - CSS processing
- **Autoprefixer** - Automatic vendor prefixes
- **EditorConfig** - Consistent coding style

## Common Commands

### Development
```bash
npm run dev          # Start development server (port 3000)
```

### Build & Deploy
```bash
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build
```

### File Structure
- `index.html` - Main entry point
- `assets/` - Static assets (CSS, JS, images, fonts)
- `src/` - Source files (currently minimal)
- `dist/` - Production build output
- `vite.config.js` - Build configuration

## Browser Support
- Modern browsers with ES6+ support
- Progressive enhancement approach
- Graceful degradation for older browsers