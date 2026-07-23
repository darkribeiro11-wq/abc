// Modal Component Script

(function() {
  'use strict';

  class Modal {
    constructor(selector) {
      this.modal = document.querySelector(selector);
      this.overlay = this.modal?.querySelector('.modal-overlay');
      this.closeBtn = this.modal?.querySelector('[data-modal-close]');
      this.init();
    }

    init() {
      if (!this.modal) return;
      this.bindEvents();
    }

    bindEvents() {
      if (this.closeBtn) {
        this.closeBtn.addEventListener('click', () => this.close());
      }

      if (this.overlay) {
        this.overlay.addEventListener('click', () => this.close());
      }
    }

    open() {
      if (this.modal) {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }

    close() {
      if (this.modal) {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    }

    toggle() {
      if (this.modal?.classList.contains('active')) {
        this.close();
      } else {
        this.open();
      }
    }
  }

  // Export Modal to global scope
  window.Modal = Modal;
})();
