# Project Structure & Organization

## Root Level Files
- `index.html` - Main HTML entry point
- `style.css` - Legacy CSS file (being migrated to modular structure)
- `package.json` - Dependencies and scripts
- `vite.config.js` - Build configuration
- `README.md` - Project documentation
- `.editorconfig` - Code formatting rules
- `.gitignore` - Git ignore patterns

## Assets Organization (`assets/`)

### CSS Structure (`assets/css/`)
```
assets/css/
├── main.css              # Main import file
├── base/                 # Foundation styles
│   ├── _reset.css
│   ├── _variables.css
│   ├── _typography.css
│   ├── _utilities.css
│   ├── _animations.css
│   └── _helpers.css
├── components/           # Reusable UI components
│   ├── _buttons.css
│   ├── _cards.css
│   ├── _forms.css
│   ├── _navigation.css
│   ├── _back-to-top.css
│   └── _section-title.css
├── layout/              # Page layout
│   ├── _grid.css
│   ├── _header.css
│   └── _footer.css
└── sections/            # Page sections
    ├── _hero.css
    ├── _action-cards.css
    ├── _mission-statement.css
    ├── _news.css
    ├── _info.css
    ├── _trending.css
    └── _newsletter.css
```

### Other Assets
- `assets/js/main.js` - Main JavaScript functionality
- `assets/img/` - Images and graphics
- `assets/fonts/` - Custom fonts (currently empty)

## Source Files (`src/`)
- `src/main.js` - Alternative entry point (minimal usage)

## Configuration Files
- `.kiro/` - Kiro AI assistant configuration
- `.vscode/` - VS Code settings
- `.idea/` - JetBrains IDE settings
- `node_modules/` - Dependencies

## Naming Conventions
- **CSS files**: Underscore prefix for partials (`_component.css`)
- **Images**: Descriptive names, web-optimized formats (`.webp`, `.jpeg`)
- **Classes**: BEM-inspired naming (`.action-card`, `.hero-slider`)
- **Variables**: CSS custom properties with `--` prefix

## File Organization Principles
1. **Separation of concerns** - CSS organized by purpose
2. **Modular architecture** - Small, focused files
3. **Import-based** - Main CSS file imports all partials
4. **Semantic naming** - Clear, descriptive file and class names
5. **Progressive enhancement** - Core functionality works without JavaScript

## Development Workflow
1. Edit CSS partials in appropriate directories
2. Main CSS file automatically includes changes via imports
3. Vite handles bundling and optimization
4. Images should be optimized and use modern formats when possible