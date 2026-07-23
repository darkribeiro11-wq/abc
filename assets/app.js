// Main Application Script

(function() {
  'use strict';

  // Initialize countdown clock
  function initCountdownClock() {
    const clockElement = document.querySelector('[data-countdown-clock]');
    if (!clockElement) return;

    function updateClock() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');

      clockElement.querySelector('.hour').textContent = hours;
      clockElement.querySelector('.minutes').textContent = minutes;
      clockElement.querySelector('.seconds').textContent = seconds;
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  // Initialize cookies banner
  function initCookiesBanner() {
    const cookiesBanner = document.querySelector('.container-cookies');
    const acceptBtn = document.querySelector('[data-cookies-accept]');
    const declineBtn = document.querySelector('[data-cookies-decline]');

    if (!cookiesBanner || !acceptBtn || !declineBtn) return;

    // Check if user already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      cookiesBanner.classList.remove('d-none');
    }

    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'accepted');
      cookiesBanner.classList.add('d-none');
      console.log('Cookies accepted');
    });

    declineBtn.addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'declined');
      cookiesBanner.classList.add('d-none');
      console.log('Cookies declined');
    });
  }

  // Initialize page transitions
  function initPageTransitions() {
    const body = document.body;
    body.setAttribute('data-load', 'loaded');
  }

  // Scroll direction detection
  function initScrollDirection() {
    let lastScrollTop = 0;
    const body = document.body;

    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const direction = scrollTop > lastScrollTop ? 'down' : 'up';
      body.setAttribute('data-scroll-direction', direction);
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
  }

  // Cursor style handler
  function initCursorStyle() {
    const elements = document.querySelectorAll('[data-cursor-style]');
    elements.forEach(element => {
      element.style.cursor = element.getAttribute('data-cursor-style');
    });
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initCountdownClock();
      initCookiesBanner();
      initPageTransitions();
      initScrollDirection();
      initCursorStyle();
    });
  } else {
    initCountdownClock();
    initCookiesBanner();
    initPageTransitions();
    initScrollDirection();
    initCursorStyle();
  }

  // Expose global API
  window.App = {
    version: '1.0.0',
    init: function() {
      console.log('App initialized');
    }
  };
})();
