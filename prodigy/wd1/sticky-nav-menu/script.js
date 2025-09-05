// script.js

// Sticky Navigation Menu JavaScript
// Handles scroll effects, mobile menu toggle, and active section highlighting

class StickyNavigation {
  constructor() {
    // DOM elements
    this.header = document.querySelector('header');
    this.navbar = document.querySelector('.navbar');
    this.mobileToggle = document.querySelector('.mobile-menu-toggle');
    this.navList = document.querySelector('.nav-list');
    this.navLinks = document.querySelectorAll('.nav-list a');
    this.sections = document.querySelectorAll('section');
    
    // State
    this.isMenuOpen = false;
    this.lastScrollY = window.scrollY;
    
    // Initialize
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupIntersectionObserver();
    this.handleScroll(); // Initial state check
    this.setInitialBackground(); // Set initial page background
  }

  // Set initial page background based on first visible section
  setInitialBackground() {
    // Set default to home section
    this.changePageBackground('home');
  }

  setupEventListeners() {
    // Scroll handler with throttling - FIXED
    window.addEventListener('scroll', () => {
      this.handleScroll();
    }, { passive: true });

    // Mobile menu toggle
    this.mobileToggle.addEventListener('click', () => this.toggleMobileMenu());

    // Close mobile menu when clicking a link
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (this.isMenuOpen) {
          this.closeMobileMenu();
        }
      });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeydown(e));

    // Close mobile menu on window resize if open
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && this.isMenuOpen) {
        this.closeMobileMenu();
      }
    });
  }

  // Handle scroll effects - ENHANCED DEBUGGING
  handleScroll() {
    const scrollY = window.scrollY;
    
    // Enhanced debugging
    console.log('Scroll position:', scrollY);
    console.log('Header element:', this.header);
    console.log('Current classes:', this.header.className);
    
    // Add/remove scrolled class with lower threshold for easier testing
    if (scrollY > 20) {
      this.header.classList.add('nav--scrolled');
      console.log('✅ Added nav--scrolled class');
      console.log('Header classes after add:', this.header.className);
    } else {
      this.header.classList.remove('nav--scrolled');
      console.log('❌ Removed nav--scrolled class');
      console.log('Header classes after remove:', this.header.className);
    }
    
    this.lastScrollY = scrollY;
  }

  // Setup Intersection Observer for active section highlighting
  setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: '-70px 0px -70px 0px', // Offset for fixed header
      threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.setActiveLink(entry.target.id);
        }
      });
    }, options);

    this.sections.forEach(section => {
      observer.observe(section);
    });
  }

  // Set active navigation link and change page background
  setActiveLink(sectionId) {
    // Remove active class from all links
    this.navLinks.forEach(link => {
      link.classList.remove('is-active');
    });

    // Add active class to current section link
    const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
    if (activeLink) {
      activeLink.classList.add('is-active');
    }

    // Change page background based on current section
    this.changePageBackground(sectionId);
  }

  // Change page background color based on current section
  changePageBackground(sectionId) {
    const body = document.body;
    
    // Remove any existing background classes
    body.classList.remove('bg-home', 'bg-about', 'bg-services', 'bg-contact');
    
    // Add new background class based on section
    switch(sectionId) {
      case 'home':
        body.classList.add('bg-home');
        break;
      case 'about':
        body.classList.add('bg-about');
        break;
      case 'services':
        body.classList.add('bg-services');
        break;
      case 'contact':
        body.classList.add('bg-contact');
        break;
    }
    
    console.log(`🎨 Changed page background to: ${sectionId}`);
  }

  // Toggle mobile menu
  toggleMobileMenu() {
    if (this.isMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }

  // Open mobile menu
  openMobileMenu() {
    this.navbar.classList.add('menu-open');
    this.mobileToggle.setAttribute('aria-expanded', 'true');
    this.isMenuOpen = true;
    
    // Focus first nav link for accessibility
    const firstLink = this.navList.querySelector('a');
    if (firstLink) {
      firstLink.focus();
    }
  }

  // Close mobile menu
  closeMobileMenu() {
    this.navbar.classList.remove('menu-open');
    this.mobileToggle.setAttribute('aria-expanded', 'false');
    this.isMenuOpen = false;
    
    // Return focus to toggle button
    this.mobileToggle.focus();
  }

  // Handle keyboard navigation
  handleKeydown(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && this.isMenuOpen) {
      this.closeMobileMenu();
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new StickyNavigation();
});

// Smooth scrolling for anchor links (with offset for fixed header)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});