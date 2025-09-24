// Import Bootstrap JS
import 'bootstrap';

// Import main SCSS file
import '../scss/main.scss';

// Initialize Lucide Icons
if (window.lucide) {
  lucide.createIcons();
}

// Add any custom JavaScript here
document.addEventListener('DOMContentLoaded', () => {
  console.log('Application initialized');
  
  // Back to top button functionality
  const backToTopButton = document.querySelector('.back-to-top');
  if (backToTopButton) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
      } else {
        backToTopButton.classList.remove('show');
      }
    });

    backToTopButton.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
