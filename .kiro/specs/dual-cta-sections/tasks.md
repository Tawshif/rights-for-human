# Implementation Plan

- [x] 1. Create CSS component file for dual CTA sections





  - Create new CSS file at `assets/css/sections/_dual-cta.css`
  - Define base container styles with CSS Grid layout for desktop and mobile responsive behavior
  - Implement CSS custom properties for consistent theming across both CTA cards
  - _Requirements: 3.1, 3.2, 4.1_

- [x] 2. Implement CTA card component styles





  - Write CSS classes for `.cta-card` base component with flexbox layout
  - Create visual differentiation styles for advocate CTA (light theme) and committee CTA (dark theme)
  - Implement hover effects and transitions for interactive elements
  - _Requirements: 3.1, 3.2, 3.3_

- [x] 3. Style CTA content elements





  - Implement typography styles for CTA titles, descriptions, and benefit lists
  - Create button styles that match existing website button patterns
  - Add icon container styles with proper sizing and positioning
  - _Requirements: 1.1, 2.1, 3.3_

- [x] 4. Add responsive design breakpoints





  - Write media queries for tablet (768px) and mobile (480px) breakpoints
  - Implement stacked layout for smaller screens with adjusted spacing
  - Ensure proper touch targets and readability on mobile devices
  - _Requirements: 4.1, 4.2_

- [x] 5. Create HTML structure for dual CTA sections





  - Add HTML markup for dual CTA container in `index.html` immediately after the Action Cards section
  - Implement semantic HTML structure with proper heading hierarchy
  - Add ARIA labels and accessibility attributes for screen readers
  - _Requirements: 1.1, 2.1, 4.2, 4.4_

- [x] 6. Add CTA content and configure links





  - Insert content for "Join as a Human Rights Advocate" CTA with compelling copy
  - Add content for "Register Your Committee" CTA with clear call-to-action
  - Configure button links to point to appropriate application/registration pages
  - _Requirements: 1.1, 1.3, 2.1, 2.3_

- [x] 7. Add icon placeholders using existing Lucide icons





  - Use existing Lucide icons from the current icon set (user-plus for advocate, users for committee)
  - Create flexible icon containers that can easily accommodate different icons or images later
  - Add CSS classes for easy icon/image replacement without code changes
  - _Requirements: 3.1, 3.2_

- [x] 8. Import and integrate new CSS file





  - Add import statement for `_dual-cta.css` in the main CSS architecture
  - Verify CSS cascade order doesn't conflict with existing styles
  - Test that new styles integrate properly with existing design system
  - _Requirements: 3.3, 4.3_

- [x] 9. Finalize template implementation





  - Review HTML structure and CSS styles for completeness
  - Ensure all visual elements are properly positioned and styled
  - Verify template matches the design specifications
  - _Requirements: 3.3, 4.1_