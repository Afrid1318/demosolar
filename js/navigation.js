/**
 * Aadil Solar Energy - Navigation Module
 * Handles sticky header transitions, mobile menu toggle, accessibility & keyboard navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const toggleMobileMenu = (forceState) => {
    if (!menuToggle || !mobileNav) return;
    const shouldOpen = typeof forceState === 'boolean' ? forceState : !menuToggle.classList.contains('is-active');

    menuToggle.classList.toggle('is-active', shouldOpen);
    menuToggle.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.classList.toggle('is-open', shouldOpen);
    mobileNav.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');

    if (shouldOpen) {
      document.body.style.overflow = 'hidden';
      const firstLink = mobileNav.querySelector('a');
      requestAnimationFrame(() => {
        if (menuToggle.classList.contains('is-active')) firstLink?.focus();
      });
    } else {
      document.body.style.overflow = '';
    }
  };

  menuToggle?.addEventListener('click', () => toggleMobileMenu());

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMobileMenu(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!menuToggle?.classList.contains('is-active')) return;

    if (e.key === 'Escape') {
      toggleMobileMenu(false);
      menuToggle.focus();
      return;
    }

    if (e.key !== 'Tab' || !mobileNav) return;

    const focusableElements = Array.from(
      mobileNav.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    if (focusableElements.length === 0) {
      e.preventDefault();
      menuToggle.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (!mobileNav.contains(document.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? lastElement : firstElement).focus();
    } else if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100 && menuToggle?.classList.contains('is-active')) {
      toggleMobileMenu(false);
      header?.querySelector('.nav-link')?.focus();
    }
  }, { passive: true });

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
});
