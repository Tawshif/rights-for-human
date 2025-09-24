# Design Document

## Overview

This design document outlines the implementation of two distinct Call-to-Action (CTA) sections for the Bangladesh Human Rights Parishad website. The CTAs will be strategically positioned to encourage user engagement through two primary pathways: individual advocacy participation and committee registration. The design follows the existing website's visual language while creating distinct, compelling sections that drive user action.

## Architecture

### Section Placement
The dual CTA sections will be positioned prominently after the Action Cards section, making it one of the first major engagement opportunities users encounter. This strategic placement ensures maximum visibility for these critical calls-to-action that align with the site's primary objectives of recruiting advocates and registering committees.

### Layout Structure
```
Hero Slider (existing)
↓
Action Cards Section (existing)
↓
Dual CTA Sections (new) ← HIGH PRIORITY PLACEMENT
├── Join as Human Rights Advocate CTA
└── Register Your Committee CTA
↓
Mission Statement (existing)
↓
Latest News (existing)
↓
Info Sections (existing)
↓
Trending (existing)
↓
Newsletter (existing)
↓
Footer (existing)
```

## Components and Interfaces

### 1. Container Component (.dual-cta-section)
- **Purpose**: Main wrapper for both CTA sections
- **Layout**: CSS Grid with two equal columns on desktop, stacked on mobile
- **Background**: Gradient background to distinguish from surrounding sections
- **Padding**: Consistent with existing sections (140px vertical on desktop)

### 2. Individual CTA Component (.cta-card)
Each CTA will be implemented as a card component with the following structure:

#### Visual Hierarchy
1. **Icon/Visual Element**: Distinctive icon representing the action
2. **Headline**: Clear, action-oriented title
3. **Description**: Brief explanation of the opportunity/process
4. **Call-to-Action Button**: Primary action button
5. **Secondary Information**: Additional context or benefits

#### CTA Card Structure
```html
<div class="cta-card advocate-cta">
  <div class="cta-icon">
    <!-- Icon representing individual advocacy -->
  </div>
  <div class="cta-content">
    <h3 class="cta-title">Join as a Human Rights Advocate</h3>
    <p class="cta-description">Make a difference in your local community...</p>
    <a href="#" class="cta-button primary">BECOME AN ADVOCATE</a>
    <ul class="cta-benefits">
      <li>Connect with local activists</li>
      <li>Access training resources</li>
      <li>Lead community initiatives</li>
    </ul>
  </div>
</div>
```

### 3. Visual Differentiation Strategy

#### Advocate CTA (Left Side)
- **Color Scheme**: Primary green (#87e64b) with warm accent
- **Icon**: Individual person or raised fist symbol
- **Visual Style**: Energetic, personal, grassroots feel
- **Typography**: Bold, inspiring language

#### Committee CTA (Right Side)
- **Color Scheme**: Complementary dark theme with green accents
- **Icon**: Group/organization symbol or official document
- **Visual Style**: Professional, structured, institutional feel
- **Typography**: Clear, authoritative language

## Data Models

### CTA Configuration Object
```javascript
const ctaConfig = {
  advocate: {
    title: "Join as a Human Rights Advocate",
    description: "Make a difference in your local community by becoming a certified human rights advocate.",
    buttonText: "BECOME AN ADVOCATE",
    buttonLink: "/advocate-application",
    benefits: [
      "Connect with local activists",
      "Access training resources", 
      "Lead community initiatives"
    ],
    icon: "user-plus",
    theme: "light"
  },
  committee: {
    title: "Register Your Committee", 
    description: "Get your local human rights committee officially recognized and approved.",
    buttonText: "REGISTER COMMITTEE",
    buttonLink: "/committee-registration",
    benefits: [
      "Official recognition",
      "Access to resources",
      "Network with other committees"
    ],
    icon: "users",
    theme: "dark"
  }
}
```

## Error Handling

### Responsive Behavior
- **Desktop (>768px)**: Side-by-side layout with equal width cards
- **Tablet (768px-480px)**: Stacked layout with full-width cards
- **Mobile (<480px)**: Compact stacked layout with adjusted padding

### Accessibility Considerations
- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard accessibility for all interactive elements
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Focus States**: Clear focus indicators for all interactive elements

### Fallback States
- **Missing Icons**: Graceful degradation with text-only fallbacks
- **Long Content**: Text truncation with ellipsis for overflow
- **Slow Loading**: Progressive enhancement with CSS-only base styles

## Testing Strategy

### Visual Testing
1. **Cross-browser Compatibility**: Chrome, Firefox, Safari, Edge
2. **Responsive Design**: Test across all breakpoints
3. **Visual Regression**: Compare against design mockups
4. **Print Styles**: Ensure proper print layout

### Functional Testing
1. **Link Validation**: Verify all CTA buttons link correctly
2. **Form Integration**: Test integration with application/registration forms
3. **Analytics Tracking**: Implement click tracking for conversion metrics

### Accessibility Testing
1. **Screen Reader Testing**: NVDA, JAWS, VoiceOver compatibility
2. **Keyboard Navigation**: Tab order and focus management
3. **Color Blindness**: Test with color vision simulators
4. **WCAG Compliance**: Automated and manual accessibility audits

### Performance Testing
1. **Load Time**: Measure impact on page load speed
2. **Image Optimization**: Ensure icons are properly optimized
3. **CSS Efficiency**: Minimize CSS bloat and unused styles

## Implementation Notes

### CSS Architecture
- Follow existing BEM-like naming conventions
- Create modular CSS in `/assets/css/sections/_dual-cta.css`
- Maintain consistency with existing color variables and typography scales

### Integration Points
- Insert HTML structure before the footer in `index.html`
- Import new CSS file in main stylesheet
- Ensure proper z-index stacking with existing elements

### Content Management
- Design for easy content updates without code changes
- Consider future internationalization needs
- Plan for A/B testing different messaging approaches