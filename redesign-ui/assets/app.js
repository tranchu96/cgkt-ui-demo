/*
  CGKT Interactive Engine v3.0
  Theme + Scroll Reveal (IntersectionObserver) + Navbar Scroll + Interactive Controls
*/

(function () {
  const CGKT = {};

  // 1. Theme Manager (Light / Dark) with crisp SVG icons
  const sunSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const moonSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  CGKT.initTheme = function () {
    const saved = localStorage.getItem('cgkt-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.className = 'theme-toggle-btn';
      btn.setAttribute('aria-label', 'Chuyển giao diện sáng/tối');
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', current);
        localStorage.setItem('cgkt-theme', current);
        CGKT.updateThemeIcons(current);
      });
    });
    CGKT.updateThemeIcons(saved);
  };

  CGKT.updateThemeIcons = function (theme) {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = theme === 'dark'
        ? `${sunSvg}<span>Sáng</span>`
        : `${moonSvg}<span>Tối</span>`;
    });
  };

  // 2. Scroll Reveal (IntersectionObserver), Media Reveal & Smart Navbar
  CGKT.initScrollEffects = function () {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const targets = document.querySelectorAll('.reveal, .media-reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  };

  // 2b. Micro-interaction: wrap trailing arrows in .btn for smooth glide
  CGKT.initButtonArrows = function () {
    document.querySelectorAll('.btn').forEach((btn) => {
      if (btn.querySelector('.btn-arrow') || btn.querySelector('.btn-circle-arrow')) return;
      const text = btn.innerHTML;
      if (text.includes('→')) {
        btn.innerHTML = text.replace(/→/g, '<span class="btn-arrow" aria-hidden="true">→</span>');
      }
    });
  };

  // 2d. Avenira Vertical Text-Mask Hover for Navbar CTA Pills
  CGKT.initButtonTextMask = function () {
    document.querySelectorAll('.navbar .btn-pill').forEach((btn) => {
      if (btn.querySelector('.btn-mask') || btn.children.length > 0) return;
      const label = btn.textContent.trim();
      if (!label) return;
      btn.innerHTML = `<span class="btn-mask"><span class="btn-mask-inner"><span>${label}</span><span aria-hidden="true">${label}</span></span></span>`;
    });
  };

  // 2e. Footer Newsletter Subscription
  CGKT.initFooterNewsletter = function () {
    document.querySelectorAll('.footer-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('.footer-form-input');
        if (input && input.value.trim()) {
          CGKT.toast('Đã đăng ký nhận bản tin Thuế & Chứng từ: ' + input.value.trim());
          input.value = '';
        }
      });
    });
  };
  // 2c. Smooth Count-up for Metrics Strip ([data-count-to])
  CGKT.initCountUp = function () {
    const els = document.querySelectorAll('[data-count-to]');
    if (!els.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = (el) => {
      const target = parseFloat(el.getAttribute('data-count-to'));
      const suffix = el.getAttribute('data-count-suffix') || '';
      const useDot = el.getAttribute('data-count-format') === 'dot';
      if (isNaN(target)) return;
      if (reduced) {
        el.textContent = (useDot ? target.toLocaleString('vi-VN') : target) + suffix;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(target * eased);
        el.textContent = (useDot ? val.toLocaleString('vi-VN') : val) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach(animate);
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    els.forEach((el) => obs.observe(el));
  };

  // 3. Toast Notification
  CGKT.toast = function (message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 180ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3000);
  };

  // 4. Copy to Clipboard
  CGKT.initCopyButtons = function () {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).catch(() => {});
        }
        CGKT.toast('Đã sao chép: ' + value);
      });
    });
  };

  // 5. Dropdowns & Animated Mobile Drawer (auto-mounted on any navbar with .nav-links)
  CGKT.initNavigation = function () {
    document.querySelectorAll('[data-dropdown-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.closest('.dropdown').classList.toggle('open');
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown.open').forEach((d) => d.classList.remove('open'));
    });

    const navbar = document.querySelector('.navbar');
    if (navbar) {
      const navLinks = navbar.querySelector('.nav-links');
      const navActions = navbar.querySelector('.nav-actions');
      let toggleBtn = navbar.querySelector('[data-mobile-toggle]');
      let drawer = navbar.querySelector('.mobile-drawer');

      if (!toggleBtn && navLinks && navActions) {
        toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.setAttribute('data-mobile-toggle', '');
        toggleBtn.setAttribute('aria-label', 'Mở menu điều hướng');
        toggleBtn.setAttribute('aria-expanded', 'false');
        navActions.appendChild(toggleBtn);
      }

      if (toggleBtn) {
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.innerHTML = '<span class="hamburger-line"></span><span class="hamburger-line"></span><span class="hamburger-line"></span>';
      }

      if (!drawer && navLinks) {
        drawer = document.createElement('div');
        drawer.className = 'mobile-drawer';
        const linksHtml = Array.from(navLinks.querySelectorAll('a')).map((a) => a.outerHTML).join('');
        drawer.innerHTML = `<div class="mobile-drawer-inner"><div class="mobile-drawer-content">${linksHtml}</div></div>`;
        navbar.appendChild(drawer);
      } else if (drawer && !drawer.querySelector('.mobile-drawer-inner')) {
        const innerContent = drawer.innerHTML;
        drawer.innerHTML = `<div class="mobile-drawer-inner"><div class="mobile-drawer-content">${innerContent}</div></div>`;
      }

      if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', () => {
          const isOpen = drawer.classList.toggle('open');
          toggleBtn.classList.toggle('is-open', isOpen);
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }
    }
  };

  // 6. Tabs
  CGKT.initTabs = function () {
    document.querySelectorAll('[data-tab-group]').forEach((group) => {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-tab-target');
          buttons.forEach((b) => b.classList.toggle('active', b === btn));
          panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-tab-panel') === target));
        });
      });
    });
  };

  // 7. Modals
  CGKT.openModal = function (id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('open');
  };

  CGKT.closeModal = function (id) {
    const modal = id ? document.getElementById(id) : document.querySelector('.modal-backdrop.open');
    if (modal) modal.classList.remove('open');
  };

  CGKT.initModals = function () {
    document.querySelectorAll('[data-modal-open]').forEach((btn) => {
      btn.addEventListener('click', () => CGKT.openModal(btn.getAttribute('data-modal-open')));
    });
    document.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const backdrop = btn.closest('.modal-backdrop');
        if (backdrop) backdrop.classList.remove('open');
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') CGKT.closeModal();
    });
  };

  // 8. Countdown Timer
  CGKT.startTimer = function (el, totalSeconds, onExpire) {
    if (!el) return;
    let remaining = totalSeconds;
    const render = () => {
      const m = String(Math.floor(remaining / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      el.textContent = `${m}:${s}`;
      if (remaining <= 60) el.classList.add('text-danger');
    };
    render();
    const interval = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(interval);
        el.textContent = '00:00';
        if (typeof onExpire === 'function') onExpire();
      } else {
        render();
      }
    }, 1000);
    return interval;
  };

  // 9. CSV Export
  CGKT.exportCsv = function (filename, rows) {
    const csv = '\uFEFF' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    CGKT.toast('Đã tải xuống ' + filename);
  };

  document.addEventListener('DOMContentLoaded', () => {
    CGKT.initTheme();
    CGKT.initScrollEffects();
    CGKT.initButtonArrows();
    CGKT.initButtonTextMask();
    CGKT.initFooterNewsletter();
    CGKT.initCountUp();
    CGKT.initCopyButtons();
    CGKT.initNavigation();
    CGKT.initTabs();
    CGKT.initModals();
  });

  window.CGKT = CGKT;
})();
