// Initialize Lucide icons after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Hero Slider Functionality
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Add active class to current slide and dot
    slides[index].classList.add('active');
    dots[index].classList.add('active');

    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 20000); // Change slide every 5 seconds
  }

  function stopSlideshow() {
    clearInterval(slideInterval);
  }

  // Event listeners for slider controls
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopSlideshow();
      startSlideshow(); // Restart auto-play
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopSlideshow();
      startSlideshow(); // Restart auto-play
    });
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      stopSlideshow();
      startSlideshow(); // Restart auto-play
    });
  });

  // Pause slider on hover
  const sliderContainer = document.querySelector('.hero-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopSlideshow);
    sliderContainer.addEventListener('mouseleave', startSlideshow);
  }

  // Start the slideshow
  if (slides.length > 0) {
    startSlideshow();
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Add click handlers for action buttons
  document.querySelectorAll('.action-btn, .cta-button, .donate-btn').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      // Add your action logic here
      console.log('Action button clicked:', this.textContent);

      // Example: Show alert for demo purposes
      if (this.classList.contains('donate-btn')) {
        alert('Thank you for your interest in donating to Amnesty International!');
      } else if (this.classList.contains('cta-button')) {
        alert('Learn more about breaking up with Big Tech');
      } else {
        alert('Take action for human rights!');
      }
    });
  });

  // Add hover effects for cards
  document.querySelectorAll('.action-card, .news-item, .trending-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Mobile menu functionality
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  const body = document.body;

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', function() {
      const isActive = mainNav.classList.contains('active');

      if (isActive) {
        // Close menu
        mainNav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        body.style.overflow = '';
      } else {
        // Open menu
        mainNav.classList.add('active');
        mobileMenuToggle.classList.add('active');
        body.style.overflow = 'hidden';
      }
    });

    // Close menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!mainNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mainNav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        body.style.overflow = '';
      }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        mainNav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }

  // Initialize Lucide icons is now handled in the HTML head
  // if (typeof lucide !== 'undefined') {
  //   lucide.createIcons();
  // }

  // Add scroll-based animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.action-card, .news-item, .info-card, .trending-item').forEach(el => {
    observer.observe(el);
  });

  // Add loading states for images
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
      this.classList.add('loaded');
    });

    if (img.complete) {
      img.classList.add('loaded');
    }
  });

  // Add search functionality (basic)
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      const searchTerm = e.target.value.toLowerCase();
      const searchableElements = document.querySelectorAll('.news-item, .action-card');

      searchableElements.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(searchTerm) || searchTerm === '') {
          element.style.display = '';
        } else {
          element.style.display = 'none';
        }
      });
    });
  }

  // Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Add keyboard navigation support
  document.addEventListener('keydown', (e) => {
    // ESC key to close mobile menu
    if (e.key === 'Escape' && mainNav && mainNav.classList.contains('active')) {
      mainNav.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
      body.style.overflow = '';
    }

    // Arrow keys for slider navigation
    if (e.key === 'ArrowLeft' && document.activeElement.closest('.hero-slider')) {
      prevSlide();
      stopSlideshow();
      startSlideshow();
    }

    if (e.key === 'ArrowRight' && document.activeElement.closest('.hero-slider')) {
      nextSlide();
      stopSlideshow();
      startSlideshow();
    }
  });

  // Newsletter Form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('.newsletter-input').value;

      if (email) {
        // Show success message (in a real app, this would send to a server)
        const btn = this.querySelector('.newsletter-btn');
        const originalText = btn.textContent;

        btn.textContent = 'SUBSCRIBED!';
        btn.style.background = '#28a745';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          this.reset();
        }, 3000);

        console.log('Newsletter subscription:', email);
      }
    });
  }

  console.log("Bangladesh Human Rights Parishad (BHRP) website ready ✅");
});



