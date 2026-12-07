/**
 * Aadil Solar Energy - Main Application Controller
 * Handles reveal animations via IntersectionObserver, FAQ accordions, dynamic copyright year, and Back-to-Top.
 */

document.addEventListener('DOMContentLoaded', () => {
  const copyrightYearEl = document.getElementById('copyright-year');
  if (copyrightYearEl) {
    copyrightYearEl.textContent = new Date().getFullYear();
  }

  const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-in, .reveal-fade-left, .reveal-fade-right');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  const faqItems = document.querySelectorAll('.faq-item');
  const updateOpenFaqHeights = () => {
    faqItems.forEach(item => {
      if (!item.classList.contains('is-open')) return;
      const answerPanel = item.querySelector('.faq-answer');
      if (answerPanel) answerPanel.style.maxHeight = `${answerPanel.scrollHeight + 30}px`;
    });
  };

  window.addEventListener('resize', updateOpenFaqHeights, { passive: true });

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    questionBtn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('is-open')) {
          otherItem.classList.remove('is-open');
          const otherPanel = otherItem.querySelector('.faq-answer');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherPanel) otherPanel.style.maxHeight = null;
          otherBtn?.setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        item.classList.remove('is-open');
        if (answerPanel) answerPanel.style.maxHeight = null;
        questionBtn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-open');
        if (answerPanel) answerPanel.style.maxHeight = `${answerPanel.scrollHeight + 30}px`;
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    const updateBackToTopVisibility = () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    };

    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
