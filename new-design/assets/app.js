/**
 * Bình Vũ | Chị Gái Kế Toán — Core Interactive Engine (app.js)
 * Zero-build, Standalone file:// compatible, Backend-ready
 */
(function () {
  const scriptEl = document.currentScript || document.querySelector('script[src*="assets/app.js"]');
  const src = scriptEl ? scriptEl.getAttribute('src') : 'assets/app.js';
  const ROOT = src.replace(/assets\/app\.js.*$/, ''); // "" when at root, "../" when in subfolder

  const BV = {
    root: ROOT,
    formatVND: (n) => new Intl.NumberFormat('vi-VN').format(n) + '₫',

    /* === THEME === */
    initTheme() {
      const saved = localStorage.getItem('bv-theme') || 'light';
      document.documentElement.setAttribute('data-theme', saved);
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-theme-toggle]');
        if (!btn) return;
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('bv-theme', next);
        BV.toast(`Đã chuyển sang giao diện ${next === 'dark' ? 'Tối (Dark)' : 'Sáng (Light)'}`);
      });
    },

    /* === TOAST === */
    toast(msg) {
      let box = document.getElementById('bv-toast-container');
      if (!box) {
        box = document.createElement('div');
        box.id = 'bv-toast-container';
        box.className = 'toast-container';
        document.body.appendChild(box);
      }
      const item = document.createElement('div');
      item.className = 'toast';
      item.innerHTML = `<span>✓</span><span>${msg}</span>`;
      box.appendChild(item);
      setTimeout(() => { item.style.opacity = '0'; setTimeout(() => item.remove(), 250); }, 3200);
    },

    /* === SHARED CHROME (Header, Mobile Drawer, Footer, Floating Contact, Consult Modal) === */
    injectChrome() {
      const headerHost = document.getElementById('bv-header');
      if (headerHost) {
        headerHost.innerHTML = `
        <header class="site-header">
          <div class="container nav-inner">
            <a href="${ROOT}02-public-portal/home.html" class="brand-logo">
              <img src="${ROOT}media/images/logo-binhvu.png" alt="Bình Vũ — Đam mê dẫn lối thành công" class="brand-logo-img" />
            </a>

            <nav class="nav-menu" aria-label="Điều hướng chính">
              <div class="nav-item">
                <a href="${ROOT}02-public-portal/home.html" class="nav-link">Trang chủ</a>
              </div>
              <div class="nav-item">
                <a href="${ROOT}02-public-portal/about.html" class="nav-link">Giới thiệu</a>
              </div>
              <div class="nav-item has-mega">
                <a href="${ROOT}02-public-portal/courses.html" class="nav-link">
                  <span>Khóa học</span>
                  <svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </a>
                <div class="mega-menu" role="region" aria-label="Danh mục khóa học">
                  <div class="mega-intro">
                    <div class="mega-intro-icon" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                      </svg>
                    </div>
                    <h3 class="mega-intro-title">Khóa học</h3>
                    <p class="mega-intro-desc">Các chương trình đào tạo thực chiến dành cho kế toán và chủ doanh nghiệp.</p>
                  </div>
                  <div class="mega-list">
                    <a href="${ROOT}02-public-portal/courses.html?cat=workshop" class="mega-list-item">
                      <span class="mega-list-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                      </span>
                      <span class="mega-list-label">Workshop</span>
                      <svg class="mega-list-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                    </a>
                    <a href="${ROOT}02-public-portal/courses.html?cat=bctc" class="mega-list-item">
                      <span class="mega-list-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
                          <path d="M9 22v-4h6v4"/>
                          <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>
                        </svg>
                      </span>
                      <span class="mega-list-label">Lớp dành cho Chủ doanh nghiệp</span>
                      <svg class="mega-list-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                    </a>
                    <a href="${ROOT}02-public-portal/courses.html?cat=thue" class="mega-list-item">
                      <span class="mega-list-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <rect width="16" height="20" x="4" y="2" rx="2"/>
                          <line x1="8" x2="16" y1="6" y2="6"/>
                          <line x1="16" x2="16" y1="14" y2="18"/>
                          <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>
                        </svg>
                      </span>
                      <span class="mega-list-label">Lớp dành cho Kế toán doanh nghiệp</span>
                      <svg class="mega-list-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                    </a>
                    <a href="${ROOT}02-public-portal/courses.html?cat=hkd" class="mega-list-item">
                      <span class="mega-list-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                          <polyline points="14 2 14 8 20 8"/>
                          <path d="M8 13h2v4H8zM12 11h2v6h-2zM16 14h0"/>
                        </svg>
                      </span>
                      <span class="mega-list-label">Lớp dành cho Kế toán Hộ kinh doanh</span>
                      <svg class="mega-list-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                    </a>
                  </div>
                </div>
              </div>
              <div class="nav-item">
                <a href="${ROOT}02-public-portal/news.html" class="nav-link">Tin tức & Sự kiện</a>
              </div>
              <div class="nav-item">
                <a href="${ROOT}02-public-portal/resources.html" class="nav-link">Tài nguyên</a>
              </div>
              <div class="nav-item">
                <a href="${ROOT}02-public-portal/contact.html" class="nav-link">Liên hệ</a>
              </div>
            </nav>

            <div class="flex gap-2 header-actions" style="align-items:center;">
              <button class="search-trigger" id="bv-cmd-open" type="button" title="Tìm kiếm nhanh (Ctrl+K)" aria-label="Tìm kiếm nhanh (Ctrl+K)">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"></circle>
                  <path d="m20 20-3.5-3.5"></path>
                </svg>
              </button>
              <button class="btn btn-ghost btn-sm header-theme-btn" data-theme-toggle title="Đổi giao diện Sáng/Tối">🌓</button>
              <button class="btn btn-primary btn-sm header-consult-btn" data-modal-open="modal-consult">Tư vấn ngay</button>

              <div class="user-dropdown">
                <button class="avatar-btn" id="bv-user-btn" type="button">
                  <span class="avatar-circle">MA</span>
                  <span class="text-xs font-semibold user-name-label">Minh Anh ▾</span>
                </button>
                <div class="dropdown-menu" id="bv-user-menu">
                  <a href="${ROOT}03-student-portal/my-courses.html" class="dropdown-item">🎓 Khóa học của tôi</a>
                  <a href="${ROOT}03-student-portal/learning-player.html" class="dropdown-item">▶ Vào học LMS</a>
                  <a href="${ROOT}03-student-portal/profile.html" class="dropdown-item">🏅 Hồ sơ & Chứng chỉ</a>
                  <hr style="border:none;border-top:1px solid var(--border);margin:6px 0;" />
                  <a href="${ROOT}04-admin-dashboard/overview.html" class="dropdown-item">⚙️ Quản trị Admin</a>
                  <a href="${ROOT}01-shared-auth/auth-flow.html" class="dropdown-item">🔐 Đăng nhập / Đăng ký</a>
                  <a href="${ROOT}INDEX.html" class="dropdown-item">🗂 Hub toàn bộ màn hình</a>
                </div>
              </div>

              <button class="mobile-toggle" id="bv-mobile-open" aria-label="Mở menu">☰</button>
            </div>
          </div>
        </header>

        <div class="mobile-drawer" id="bv-mobile-drawer">
          <div class="drawer-backdrop" id="bv-mobile-close-bg"></div>
          <div class="drawer-panel">
            <div class="flex-between mb-4">
              <img src="${ROOT}media/images/logo-binhvu.png" alt="Bình Vũ" style="height:38px;width:auto;border-radius:6px;" />
              <button class="btn btn-ghost btn-sm" id="bv-mobile-close">✕</button>
            </div>
            <a href="${ROOT}02-public-portal/home.html" class="nav-link">Trang chủ</a>
            <a href="${ROOT}02-public-portal/about.html" class="nav-link">Giới thiệu Ms. Bình Vũ</a>
            <a href="${ROOT}02-public-portal/courses.html" class="nav-link">Danh sách Khóa học</a>
            <a href="${ROOT}02-public-portal/news.html" class="nav-link">Tin tức & Hội thảo</a>
            <a href="${ROOT}02-public-portal/resources.html" class="nav-link">Tài nguyên miễn phí</a>
            <a href="${ROOT}02-public-portal/contact.html" class="nav-link">Liên hệ & Tư vấn</a>
            <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;" />
            <a href="${ROOT}03-student-portal/my-courses.html" class="nav-link">🎓 Student Portal</a>
            <a href="${ROOT}04-admin-dashboard/overview.html" class="nav-link">⚙️ Admin Dashboard</a>
            <button type="button" class="btn btn-outline btn-sm mt-2" data-theme-toggle style="justify-content:flex-start;">🌓 Đổi giao diện Sáng / Tối</button>
            <button type="button" class="btn btn-outline" data-modal-open="modal-consult">✉ Tư vấn ngay 1-1</button>
            <a href="${ROOT}01-shared-auth/auth-flow.html" class="btn btn-primary">Đăng nhập / Đăng ký</a>
          </div>
        </div>`;
        const curPage = location.pathname.split('/').pop() || '';
        if (curPage) {
          headerHost.querySelectorAll('.nav-link[href]').forEach((lnk) => {
            if (lnk.getAttribute('href').split('/').pop() === curPage) lnk.classList.add('active');
          });
        }
      }

      const footerHost = document.getElementById('bv-footer');
      if (footerHost) {
        const iconCheck = `<svg class="footer-item-icon is-check" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.5" fill="currentColor"/><path d="M6.4 10.2 8.8 12.6 13.7 7.6" stroke="#082334" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const iconPhone = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
        const iconMail = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
        const iconInfo = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`;
        const iconUser = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
        const iconCalendar = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>`;
        const iconFolder = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`;
        const iconHeadset = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
        const iconChat = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
        const iconGuide = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`;
        const iconCard = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`;
        const iconShield = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`;
        const iconDoc = `<svg class="footer-item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>`;

        footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col footer-col-brand">
                <a href="${ROOT}02-public-portal/home.html" class="footer-brand">
                  <svg class="footer-tree-icon" viewBox="0 0 48 48" fill="none" stroke="#BEF264" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M24 44V22"/>
                    <path d="M20 44h8"/>
                    <path d="M24 31l-7-6"/>
                    <path d="M24 28l7-5"/>
                    <path d="M24 22l-4-6"/>
                    <path d="M24 22l4-6"/>
                    <path d="M15 33c-4.5 0-8-3.2-8-7.4 0-3.1 2-5.8 4.8-6.9-.4-3.7 2.4-7 6.2-7.3 1.4-2.8 4.2-4.4 7-4.4s5.6 1.6 7 4.4c3.8.3 6.6 3.6 6.2 7.3 2.8 1.1 4.8 3.8 4.8 6.9 0 4.2-3.5 7.4-8 7.4"/>
                    <path d="M13.5 21.5c1.5-.8 3.3-.6 4.6.4"/>
                    <path d="M30 21c1.3-1 3.1-1.2 4.6-.4"/>
                    <path d="M19.5 15.5c1.3-1.1 3-1.4 4.5-.8"/>
                    <path d="M24 14.7c1.5-.6 3.2-.3 4.5.8"/>
                    <path d="M18 33h12"/>
                  </svg>
                  <div class="footer-brand-meta">
                    <div class="footer-brand-title">Chị Gái Kế Toán</div>
                    <span class="footer-tagline">Đào tạo – Tư vấn – Chia sẻ</span>
                  </div>
                </a>
                <p class="footer-desc">Nền tảng đào tạo, tư vấn và chia sẻ kiến thức Kế toán – Thuế – Tài chính dành cho kế toán, chủ doanh nghiệp và hộ kinh doanh.</p>
                <div class="footer-contact-list">
                  <a href="tel:0986213681" class="footer-contact-item">
                    ${iconPhone}
                    <span>Hotline: <strong>0986 213 681</strong></span>
                  </a>
                  <a href="mailto:binh.vu@ketoanbinhvu.vn" class="footer-contact-item">
                    ${iconMail}
                    <span>Email: <strong>binh.vu@ketoanbinhvu.vn</strong></span>
                  </a>
                </div>
                <div class="footer-social-row">
                  <a href="https://www.facebook.com/BinhVuACC" target="_blank" rel="noopener noreferrer" class="footer-social-pill is-fb">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.77l-.44 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12c0-5.52-4.48-10-10-10z"/></svg>
                    <span>Facebook</span>
                  </a>
                  <a href="https://www.tiktok.com/@chi.gai.ke.toan" target="_blank" rel="noopener noreferrer" class="footer-social-pill is-tiktok">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.7a8.18 8.18 0 0 0 4.78 1.54V6.79a4.85 4.85 0 0 1-1.01-.1z"/></svg>
                    <span>TikTok</span>
                  </a>
                  <a href="https://www.youtube.com/@ChigaiKetoan" target="_blank" rel="noopener noreferrer" class="footer-social-pill is-yt">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.27 3.6-6.27 3.6z"/></svg>
                    <span>YouTube</span>
                  </a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Chương trình đào tạo</h4>
                <ul class="footer-link-list">
                  <li><a href="${ROOT}02-public-portal/news.html?topic=workshop" class="footer-icon-link">${iconCheck}<span>Workshop chuyên đề</span></a></li>
                  <li><a href="${ROOT}02-public-portal/courses.html?cat=bctc" class="footer-icon-link">${iconCheck}<span>Lớp dành cho chủ doanh nghiệp</span></a></li>
                  <li><a href="${ROOT}02-public-portal/courses.html?cat=thue" class="footer-icon-link">${iconCheck}<span>Lớp dành cho kế toán doanh nghiệp</span></a></li>
                  <li><a href="${ROOT}02-public-portal/courses.html?cat=hkd" class="footer-icon-link">${iconCheck}<span>Lớp dành cho kế toán hộ kinh doanh</span></a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Thông tin &amp; Tài nguyên</h4>
                <ul class="footer-link-list">
                  <li><a href="${ROOT}02-public-portal/about.html" class="footer-icon-link">${iconInfo}<span>Giới thiệu</span></a></li>
                  <li><a href="${ROOT}02-public-portal/about.html#expert-profile" class="footer-icon-link">${iconUser}<span>Hồ sơ chuyên gia</span></a></li>
                  <li><a href="${ROOT}02-public-portal/news.html" class="footer-icon-link">${iconCalendar}<span>Tin tức &amp; Sự kiện</span></a></li>
                  <li><a href="${ROOT}02-public-portal/resources.html" class="footer-icon-link">${iconFolder}<span>Kho tài nguyên</span></a></li>
                  <li><button type="button" class="footer-icon-link" data-modal-open="modal-consult">${iconHeadset}<span>Tư vấn chuyên sâu 1-1</span></button></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Hỗ trợ khách hàng</h4>
                <ul class="footer-link-list">
                  <li><a href="${ROOT}02-public-portal/contact.html" class="footer-icon-link">${iconChat}<span>Liên hệ</span></a></li>
                  <li><a href="${ROOT}02-public-portal/policy.html?doc=huong-dan-dang-ky" class="footer-icon-link">${iconGuide}<span>Hướng dẫn đăng ký</span></a></li>
                  <li><a href="${ROOT}02-public-portal/policy.html?doc=chinh-sach-thanh-toan" class="footer-icon-link">${iconCard}<span>Chính sách thanh toán</span></a></li>
                  <li><a href="${ROOT}02-public-portal/policy.html?doc=chinh-sach-bao-mat" class="footer-icon-link">${iconShield}<span>Chính sách bảo mật</span></a></li>
                  <li><a href="${ROOT}02-public-portal/policy.html?doc=dieu-khoan-su-dung" class="footer-icon-link">${iconDoc}<span>Điều khoản sử dụng</span></a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© 2026 Chị Gái Kế Toán. Bản quyền thuộc về Chị Gái Kế Toán.</span>
            </div>
          </div>
        </footer>`;
      }

      // Spotlight Command Palette + Floating Contact + Consult Modal
      if (!document.getElementById('bv-cmd-backdrop')) {
        const cmd = document.createElement('div');
        cmd.className = 'cmd-backdrop no-print';
        cmd.id = 'bv-cmd-backdrop';
        cmd.setAttribute('role', 'dialog');
        cmd.setAttribute('aria-modal', 'true');
        cmd.setAttribute('aria-label', 'Tìm kiếm nhanh Bình Vũ LMS');
        cmd.innerHTML = `
          <div class="cmd-palette">
            <div class="cmd-input-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-3.5-3.5"></path>
              </svg>
              <input type="search" class="cmd-input" id="bv-cmd-input" placeholder="Tìm khóa học, Thông tư 99, Thuế HKD, tài liệu..." autocomplete="off" />
              <button type="button" class="btn btn-ghost btn-sm" id="bv-cmd-close">Esc</button>
            </div>
            <div class="cmd-chips">
              <span class="text-xs text-muted font-semibold">Từ khóa hot:</span>
              <button type="button" class="cmd-chip" data-cmd-tag="Thông tư 99">Thông tư 99</button>
              <button type="button" class="cmd-chip" data-cmd-tag="Hộ Kinh Doanh">Thuế HKD</button>
              <button type="button" class="cmd-chip" data-cmd-tag="AI">AI Kế toán</button>
              <button type="button" class="cmd-chip" data-cmd-tag="BCTC">BCTC</button>
              <button type="button" class="cmd-chip" data-cmd-tag="MISA">Hội thảo MISA</button>
            </div>
            <div class="cmd-results" id="bv-cmd-results"></div>
            <div class="cmd-footer">
              <span class="cmd-footer-keys">↑ ↓ Di chuyển • ↵ Mở trang • Esc Đóng</span>
              <span class="font-semibold text-primary">Bình Vũ Smart Search</span>
            </div>
          </div>`;
        document.body.appendChild(cmd);
      }

      // Floating Contact + Consult Modal
      if (!document.getElementById('bv-floating-contact')) {
        const widget = document.createElement('div');
        widget.id = 'bv-floating-contact';
        widget.innerHTML = `
        <div class="floating-contact no-print" id="bv-floating-dock" aria-label="Liên hệ nhanh">
          <div class="floating-contact-items">
            <button class="float-btn float-consult" data-modal-open="modal-consult" title="Đăng ký tư vấn nhanh">✉</button>
            <a href="https://zalo.me/0986213681" target="_blank" rel="noopener" class="float-btn float-zalo" title="Chat Zalo">Zalo</a>
            <a href="https://m.me/BinhVuACC" target="_blank" rel="noopener" class="float-btn float-msg" title="Messenger">Msg</a>
            <a href="tel:0986213681" class="float-btn float-call" title="Gọi Hotline 0986 213 681">☎</a>
          </div>
        </div>

        <div class="modal-backdrop" id="modal-consult" role="dialog" aria-modal="true" aria-labelledby="consult-title">
          <div class="modal">
            <div class="card-header flex-between">
              <div>
                <span class="badge badge-primary mb-1">Hỗ trợ 1-1 từ chuyên gia</span>
                <h3 id="consult-title">Đăng ký Tư vấn & Nhận Tài liệu</h3>
              </div>
              <button class="btn btn-ghost btn-sm" data-modal-close>✕</button>
            </div>
            <form class="card-body" data-validate-form>
              <div class="form-group">
                <label class="form-label">Họ và tên <span class="req">*</span></label>
                <input class="input" type="text" name="fullname" required minlength="2" placeholder="Nhập họ và tên của bạn" />
                <span class="form-error">Vui lòng nhập họ tên hợp lệ (tối thiểu 2 ký tự).</span>
              </div>
              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label">Số điện thoại / Zalo <span class="req">*</span></label>
                  <input class="input" type="tel" name="phone" required pattern="^(0[35789])[0-9]{8}$" placeholder="0986 555 463" />
                  <span class="form-error">SĐT Việt Nam gồm 10 số (bắt đầu 03, 05, 07, 08, 09).</span>
                </div>
                <div class="form-group">
                  <label class="form-label">Email nhận tài liệu</label>
                  <input class="input" type="email" name="email" placeholder="ten@congty.vn" />
                  <span class="form-error">Địa chỉ email chưa đúng định dạng.</span>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Nội dung / Khóa học quan tâm <span class="req">*</span></label>
                <select class="select" name="topic" required>
                  <option value="">-- Chọn nhu cầu tư vấn --</option>
                  <option>Khóa học Thông tư 99/2025/TT-BTC</option>
                  <option>Thuế Doanh nghiệp & Ứng dụng AI Kế toán</option>
                  <option>Quản trị Thuế Hộ Kinh Doanh / Nhà thuốc / Spa</option>
                  <option>Tư vấn Quyết toán & Hoàn thuế Doanh nghiệp</option>
                </select>
                <span class="form-error">Vui lòng chọn nội dung quan tâm.</span>
              </div>
              <button type="submit" class="btn btn-primary btn-block btn-lg">Gửi đăng ký tư vấn ngay</button>
            </form>
          </div>
        </div>`;
        document.body.appendChild(widget);
      }

      // App Bottom Bar & Action Sheets (Public Portal & Student Portal on Tablet/Mobile)
      if ((headerHost || footerHost) && !document.getElementById('bv-bottom-nav')) {
        document.body.classList.add('has-bottom-nav');
        const pageName = (location.pathname.split('/').pop() || 'home.html').toLowerCase();
        const isHome = pageName === 'home.html';
        const isCourses = pageName === 'courses.html' || pageName === 'course-detail.html';
        const isLearning = pageName === 'my-courses.html' || pageName === 'learning-player.html';
        const isAccount = pageName === 'profile.html' || pageName === 'auth-flow.html';

        const bnav = document.createElement('nav');
        bnav.id = 'bv-bottom-nav';
        bnav.className = 'bv-bottom-nav no-print';
        bnav.setAttribute('aria-label', 'Điều hướng ứng dụng');
        bnav.innerHTML = `
          <a href="${ROOT}02-public-portal/home.html" class="bv-bnav-item ${isHome ? 'active' : ''}">
            <span class="bv-bnav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>
              </svg>
            </span>
            <span class="bv-bnav-label">Trang chủ</span>
          </a>
          <a href="${ROOT}02-public-portal/courses.html" class="bv-bnav-item ${isCourses ? 'active' : ''}">
            <span class="bv-bnav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
              </svg>
            </span>
            <span class="bv-bnav-label">Khóa học</span>
          </a>
          <button type="button" class="bv-bnav-item bv-bnav-center" data-sheet-open="bv-sheet-consult" aria-haspopup="dialog" aria-expanded="false">
            <span class="bv-bnav-center-fab">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
            </span>
            <span class="bv-bnav-label">Tư vấn</span>
          </button>
          <a href="${ROOT}03-student-portal/my-courses.html" class="bv-bnav-item ${isLearning ? 'active' : ''}">
            <span class="bv-bnav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="6 4 20 12 6 20 6 4"/>
              </svg>
            </span>
            <span class="bv-bnav-label">Vào học</span>
          </a>
          <button type="button" class="bv-bnav-item ${isAccount ? 'active' : ''}" data-sheet-open="bv-sheet-account" aria-haspopup="dialog" aria-expanded="false">
            <span class="bv-bnav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>
              </svg>
            </span>
            <span class="bv-bnav-label">Tài khoản</span>
          </button>`;
        document.body.appendChild(bnav);

        // Consult Action Sheet
        const consultSheet = document.createElement('div');
        consultSheet.id = 'bv-sheet-consult';
        consultSheet.className = 'bv-sheet-backdrop no-print';
        consultSheet.setAttribute('role', 'dialog');
        consultSheet.setAttribute('aria-modal', 'true');
        consultSheet.setAttribute('aria-label', 'Kênh tư vấn nhanh Bình Vũ');
        consultSheet.innerHTML = `
          <div class="bv-sheet">
            <div class="bv-sheet-handle"></div>
            <div class="bv-sheet-head">
              <div>
                <span class="badge badge-primary mb-1">Hỗ trợ 1-1 từ chuyên gia</span>
                <h4>Liên hệ & Tư vấn Nhanh</h4>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-sheet-close aria-label="Đóng">✕</button>
            </div>
            <div class="bv-sheet-list">
              <button type="button" class="bv-sheet-action" data-modal-open="modal-consult" data-sheet-close>
                <span class="bv-sheet-icon is-primary">✉</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Đăng ký Tư vấn 1-1 & Nhận tài liệu</div>
                  <div class="bv-sheet-sub">Điền thông tin để chuyên viên gọi lại trong 15 phút</div>
                </span>
                <span class="text-muted">›</span>
              </button>
              <a href="https://zalo.me/0986213681" target="_blank" rel="noopener" class="bv-sheet-action">
                <span class="bv-sheet-icon is-zalo">Zalo</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Chat Zalo Chị Gái Kế Toán</div>
                  <div class="bv-sheet-sub">0986 213 681 • Giải đáp lộ trình & học phí</div>
                </span>
                <span class="text-muted">↗</span>
              </a>
              <a href="https://m.me/BinhVuACC" target="_blank" rel="noopener" class="bv-sheet-action">
                <span class="bv-sheet-icon is-msg">Msg</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Nhắn tin Facebook Messenger</div>
                  <div class="bv-sheet-sub">Fanpage Bình Vũ • 279K+ người theo dõi</div>
                </span>
                <span class="text-muted">↗</span>
              </a>
              <a href="tel:0986213681" class="bv-sheet-action">
                <span class="bv-sheet-icon is-accent">☎</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Gọi Hotline trực tiếp</div>
                  <div class="bv-sheet-sub">0986 213 681 • Thứ 2 – Thứ 7 (08:00 – 21:00)</div>
                </span>
                <span class="text-muted">›</span>
              </a>
            </div>
          </div>`;
        document.body.appendChild(consultSheet);

        // Account Bottom Sheet
        const accountSheet = document.createElement('div');
        accountSheet.id = 'bv-sheet-account';
        accountSheet.className = 'bv-sheet-backdrop no-print';
        accountSheet.setAttribute('role', 'dialog');
        accountSheet.setAttribute('aria-modal', 'true');
        accountSheet.setAttribute('aria-label', 'Tài khoản Học viên');
        accountSheet.innerHTML = `
          <div class="bv-sheet">
            <div class="bv-sheet-handle"></div>
            <div class="bv-sheet-head">
              <div class="flex gap-3" style="align-items:center;">
                <span class="avatar-circle" style="width:40px;height:40px;font-size:13px;">MA</span>
                <div>
                  <div class="font-bold text-sm">Nguyễn Thị Minh Anh</div>
                  <div class="text-xs text-muted">Học viên LMS • 03 khóa học</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-sheet-close aria-label="Đóng">✕</button>
            </div>
            <div class="bv-sheet-list">
              <a href="${ROOT}03-student-portal/my-courses.html" class="bv-sheet-action">
                <span class="bv-sheet-icon">🎓</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Khóa học của tôi</div>
                  <div class="bv-sheet-sub">Xem tiến độ & tiếp tục lộ trình đang học</div>
                </span>
                <span class="text-muted">›</span>
              </a>
              <a href="${ROOT}03-student-portal/learning-player.html" class="bv-sheet-action">
                <span class="bv-sheet-icon is-primary">▶</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Vào học ngay (LMS Player)</div>
                  <div class="bv-sheet-sub">Thông tư 99/2025/TT-BTC • Đang học 75%</div>
                </span>
                <span class="text-muted">›</span>
              </a>
              <a href="${ROOT}03-student-portal/profile.html" class="bv-sheet-action">
                <span class="bv-sheet-icon is-accent">🏅</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Hồ sơ & Chứng chỉ điện tử</div>
                  <div class="bv-sheet-sub">Thông tin cá nhân, đổi mật khẩu, in PDF</div>
                </span>
                <span class="text-muted">›</span>
              </a>
              <button type="button" class="bv-sheet-action" data-theme-toggle>
                <span class="bv-sheet-icon is-navy">🌓</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Đổi giao diện Sáng / Tối</div>
                  <div class="bv-sheet-sub">Chuyển đổi Light Mode & Dark Mode</div>
                </span>
                <span class="badge badge-primary">Đổi</span>
              </button>
              <a href="${ROOT}04-admin-dashboard/overview.html" class="bv-sheet-action">
                <span class="bv-sheet-icon">⚙️</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Quản trị Admin Dashboard</div>
                  <div class="bv-sheet-sub">Quản lý khóa học, CMS & danh sách tư vấn</div>
                </span>
                <span class="text-muted">›</span>
              </a>
              <a href="${ROOT}01-shared-auth/auth-flow.html" class="bv-sheet-action">
                <span class="bv-sheet-icon">🔐</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Đăng nhập / Đăng ký tài khoản</div>
                  <div class="bv-sheet-sub">OTP, Google/Facebook hoặc đổi tài khoản</div>
                </span>
                <span class="text-muted">›</span>
              </a>
              <a href="${ROOT}INDEX.html" class="bv-sheet-action">
                <span class="bv-sheet-icon">🗂</span>
                <span class="bv-sheet-meta">
                  <div class="bv-sheet-title">Hub toàn bộ màn hình</div>
                  <div class="bv-sheet-sub">Danh mục đầy đủ 21 màn hình & Styleguide</div>
                </span>
                <span class="text-muted">›</span>
              </a>
            </div>
          </div>`;
        document.body.appendChild(accountSheet);
      }
    },

    /* === INTERACTIONS === */
    initInteractions() {
      // Align Mega Menu upward caret directly under trigger link
      const megaItem = document.querySelector('.nav-item.has-mega');
      if (megaItem) {
        const trigger = megaItem.querySelector('.nav-link');
        const panel = megaItem.querySelector('.mega-menu');
        const syncMegaCaret = () => {
          if (!trigger || !panel) return;
          const tRect = trigger.getBoundingClientRect();
          const pRect = panel.getBoundingClientRect();
          if (!pRect.width) return;
          const offset = Math.round(tRect.left + tRect.width / 2 - pRect.left);
          const clamped = Math.max(32, Math.min(pRect.width - 32, offset));
          panel.style.setProperty('--mega-caret-left', `${clamped}px`);
        };
        megaItem.addEventListener('mouseenter', syncMegaCaret);
        megaItem.addEventListener('focusin', syncMegaCaret);
        window.addEventListener('resize', syncMegaCaret);
        requestAnimationFrame(syncMegaCaret);
      }

      // User dropdown
      document.addEventListener('click', (e) => {
        const btn = document.getElementById('bv-user-btn');
        const menu = document.getElementById('bv-user-menu');
        if (btn && menu) {
          if (btn.contains(e.target)) menu.classList.toggle('show');
          else if (!menu.contains(e.target)) menu.classList.remove('show');
        }
      });

      const syncScrollLock = () => {
        const locked = Boolean(
          document.querySelector('.mobile-drawer.show, .modal-backdrop.show, .cmd-backdrop.show, .bv-sheet-backdrop.show')
        );
        document.body.classList.toggle('bv-scroll-lock', locked);
      };

      const closeSheets = () => {
        document.querySelectorAll('.bv-sheet-backdrop.show').forEach((s) => s.classList.remove('show'));
        document.querySelectorAll('[data-sheet-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
        syncScrollLock();
      };

      document.addEventListener('click', (e) => {
        const sheetOpener = e.target.closest('[data-sheet-open]');
        if (sheetOpener) {
          const targetId = sheetOpener.dataset.sheetOpen;
          const sheet = document.getElementById(targetId);
          const wasOpen = sheet && sheet.classList.contains('show');
          closeSheets();
          if (sheet && !wasOpen) {
            sheet.classList.add('show');
            sheetOpener.setAttribute('aria-expanded', 'true');
            syncScrollLock();
          }
          return;
        }
        if (e.target.closest('[data-sheet-close]') || e.target.classList.contains('bv-sheet-backdrop')) {
          closeSheets();
        }
      });

      // Mobile drawer
      const drawer = document.getElementById('bv-mobile-drawer');
      const closeDrawer = () => {
        if (!drawer) return;
        drawer.classList.remove('show');
        syncScrollLock();
      };
      document.addEventListener('click', (e) => {
        if (e.target.closest('#bv-mobile-open') && drawer) {
          drawer.classList.add('show');
          syncScrollLock();
        }
        if (e.target.closest('#bv-mobile-close') || e.target.closest('#bv-mobile-close-bg')) {
          closeDrawer();
        }
        if (drawer && drawer.classList.contains('show') && e.target.closest('#bv-mobile-drawer a, #bv-mobile-drawer [data-modal-open]')) {
          closeDrawer();
        }
      });

      // Spotlight Command Palette (Ctrl+K / Click)
      const cmdBackdrop = document.getElementById('bv-cmd-backdrop');
      const cmdInput = document.getElementById('bv-cmd-input');
      const cmdResults = document.getElementById('bv-cmd-results');
      let cmdIdx = 0;

      const buildCmdGroups = (q) => {
        if (!window.BV_DATA) return [];
        const needle = q.trim().toLowerCase();
        const match = (str) => !needle || str.toLowerCase().includes(needle);
        const groups = [
          {
            label: 'Khóa học Đào tạo',
            badge: 'badge-primary',
            items: window.BV_DATA.courses
              .filter((c) => match(c.title) || match(c.category) || match(c.summary))
              .slice(0, needle ? 5 : 3)
              .map((c) => ({ title: c.title, meta: `${c.category} • ${BV.formatVND(c.price)}`, tag: c.discount, href: `${ROOT}02-public-portal/course-detail.html` }))
          },
          {
            label: 'Tin tức & Hội thảo',
            badge: 'badge-navy',
            items: window.BV_DATA.news
              .filter((n) => match(n.title) || match(n.category) || match(n.excerpt))
              .slice(0, needle ? 4 : 2)
              .map((n) => ({ title: n.title, meta: `${n.date} • ${n.scale}`, tag: n.category, href: `${ROOT}02-public-portal/news-detail.html` }))
          },
          {
            label: 'Tài nguyên Miễn phí',
            badge: 'badge-accent',
            items: window.BV_DATA.resources
              .filter((r) => match(r.title) || match(r.topic) || match(r.format))
              .slice(0, needle ? 3 : 2)
              .map((r) => ({ title: r.title, meta: `${r.pages} • ${r.downloads.toLocaleString('vi-VN')} lượt tải`, tag: r.format, href: `${ROOT}02-public-portal/resource-detail.html` }))
          }
        ];
        return groups.filter((g) => g.items.length > 0);
      };

      const renderCmd = (q = '') => {
        if (!cmdResults) return;
        const groups = buildCmdGroups(q);
        if (!groups.length) {
          cmdResults.innerHTML = `<div class="text-center text-sm text-muted" style="padding:28px 12px;">Không tìm thấy kết quả cho "<strong>${q}</strong>". Hãy thử từ khóa <em>Thông tư 99</em>, <em>HKD</em> hoặc <em>MISA</em>.</div>`;
          return;
        }
        let flatIndex = 0;
        cmdResults.innerHTML = groups.map((g) => `
          <div class="cmd-group-title">${g.label}</div>
          ${g.items.map((item) => {
            const active = flatIndex === cmdIdx ? 'is-active' : '';
            flatIndex++;
            return `<a href="${item.href}" class="cmd-item ${active}" data-cmd-item>
              <div>
                <div class="cmd-item-title">${item.title}</div>
                <div class="cmd-item-meta">${item.meta}</div>
              </div>
              <span class="badge ${g.badge}">${item.tag}</span>
            </a>`;
          }).join('')}
        `).join('');
      };

      const openCmd = () => {
        if (!cmdBackdrop) return;
        cmdIdx = 0;
        cmdBackdrop.classList.add('show');
        syncScrollLock();
        renderCmd(cmdInput ? cmdInput.value : '');
        if (cmdInput) setTimeout(() => { cmdInput.focus(); cmdInput.select(); }, 20);
      };
      const closeCmd = () => {
        if (cmdBackdrop) cmdBackdrop.classList.remove('show');
        syncScrollLock();
      };
      BV.openSearch = openCmd;

      document.addEventListener('click', (e) => {
        if (e.target.closest('#bv-cmd-open') || e.target.closest('[data-cmd-open]')) openCmd();
        if (e.target.closest('#bv-cmd-close') || e.target === cmdBackdrop) closeCmd();
        const chip = e.target.closest('[data-cmd-tag]');
        if (chip && cmdInput) {
          cmdInput.value = chip.dataset.cmdTag;
          cmdIdx = 0;
          renderCmd(cmdInput.value);
          cmdInput.focus();
        }
      });

      if (cmdInput) {
        cmdInput.addEventListener('input', () => {
          cmdIdx = 0;
          renderCmd(cmdInput.value);
        });
      }

      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          cmdBackdrop && cmdBackdrop.classList.contains('show') ? closeCmd() : openCmd();
          return;
        }
        if (!cmdBackdrop || !cmdBackdrop.classList.contains('show')) return;
        const items = cmdResults ? Array.from(cmdResults.querySelectorAll('[data-cmd-item]')) : [];
        if (e.key === 'Escape') { closeCmd(); return; }
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          cmdIdx = (cmdIdx + 1) % items.length;
          items.forEach((el, i) => el.classList.toggle('is-active', i === cmdIdx));
          items[cmdIdx].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          cmdIdx = (cmdIdx - 1 + items.length) % items.length;
          items.forEach((el, i) => el.classList.toggle('is-active', i === cmdIdx));
          items[cmdIdx].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && items[cmdIdx]) {
          e.preventDefault();
          window.location.href = items[cmdIdx].getAttribute('href');
        }
      });

      // Modals
      document.addEventListener('click', (e) => {
        const opener = e.target.closest('[data-modal-open]');
        if (opener) {
          const modal = document.getElementById(opener.dataset.modalOpen);
          if (modal) { modal.classList.add('show'); syncScrollLock(); }
        }
        if (e.target.closest('[data-modal-close]') || e.target.classList.contains('modal-backdrop')) {
          document.querySelectorAll('.modal-backdrop.show').forEach((m) => m.classList.remove('show'));
          syncScrollLock();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.modal-backdrop.show').forEach((m) => m.classList.remove('show'));
          closeDrawer();
          closeSheets();
          syncScrollLock();
        }
      });

      // Accordions
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        trigger.closest('.accordion-item').classList.toggle('open');
      });

      // Tabs
      document.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('.tab-btn');
        if (!tabBtn) return;
        const group = tabBtn.closest('[data-tabs]');
        if (!group) return;
        group.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        group.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
        tabBtn.classList.add('active');
        const target = group.querySelector(`#${tabBtn.dataset.tab}`);
        if (target) target.classList.add('active');
      });

      // Realtime Form Validation
      document.querySelectorAll('form[data-validate-form]').forEach((form) => {
        const validateField = (field) => {
          const dd = field.closest('[data-dropdown]');
          const ddTrigger = dd ? dd.querySelector('.bv-select-trigger') : null;
          const visualTarget = ddTrigger || field;
          const group = field.closest('.form-group') || field.parentElement;
          const err = group ? group.querySelector('.form-error') : null;
          const isDropdownRequired = field.type === 'hidden' && field.dataset.required === 'true';
          const valid = isDropdownRequired ? field.value.trim() !== '' : field.checkValidity();
          visualTarget.classList.toggle('is-invalid', !valid);
          visualTarget.classList.toggle('is-valid', valid && field.value.trim() !== '');
          if (err) err.classList.toggle('show', !valid);
          return valid;
        };
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          el.addEventListener('input', () => validateField(el));
          if (el.type !== 'hidden') {
            el.addEventListener('blur', () => validateField(el));
          }
        });
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          let ok = true;
          let firstInvalid = null;
          form.querySelectorAll('input, select, textarea').forEach((el) => {
            if (!validateField(el)) {
              ok = false;
              if (!firstInvalid) {
                const ddTrigger = el.closest('[data-dropdown]')?.querySelector('.bv-select-trigger');
                firstInvalid = ddTrigger || el;
              }
            }
          });
          if (!ok) {
            BV.toast('Vui lòng kiểm tra lại các trường thông tin còn thiếu.');
            if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
            return;
          }
          BV.toast('Gửi thông tin thành công! Chuyên viên Bình Vũ sẽ liên hệ trong 15 phút.');
          form.reset();
          form.querySelectorAll('.is-valid, .is-invalid').forEach((el) => el.classList.remove('is-valid', 'is-invalid'));
          form.querySelectorAll('[data-dropdown]').forEach((dd) => {
            const hidden = dd.querySelector('input[type="hidden"]');
            const label = dd.querySelector('.bv-select-label');
            const defaultVal = hidden ? (hidden.dataset.defaultValue ?? '') : '';
            if (hidden) hidden.value = defaultVal;
            if (label && label.dataset.placeholder) {
              label.textContent = label.dataset.placeholder;
              label.classList.toggle('is-placeholder', defaultVal === '');
            }
            dd.querySelectorAll('.bv-select-option').forEach((opt) => {
              opt.classList.toggle('is-selected', (opt.dataset.value ?? '') === defaultVal);
            });
          });
          const modal = form.closest('.modal-backdrop');
          if (modal) modal.classList.remove('show');
        });
      });

      // Scroll Reveal (chậm rãi 1.1s, mượt mà + stagger nối tiếp, đảm bảo không mất hiệu ứng)
      const reveals = document.querySelectorAll('[data-reveal]');
      if ('IntersectionObserver' in window && reveals.length) {
        requestAnimationFrame(() => {
          const io = new IntersectionObserver((entries) => {
            let batchIdx = 0;
            entries.forEach((en) => {
              if (en.isIntersecting) {
                const target = en.target;
                const delay = Math.min(batchIdx * 120, 480);
                target.style.transitionDelay = `${delay}ms`;
                target.classList.add('revealed');
                setTimeout(() => {
                  target.style.transitionDelay = '';
                  target.classList.add('reveal-settled');
                }, 1250 + delay);
                io.unobserve(target);
                batchIdx++;
              }
            });
          }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
          reveals.forEach((el) => io.observe(el));
        });
      } else {
        reveals.forEach((el) => el.classList.add('revealed'));
      }

      // Auto-Playing Sliders ([data-slider], default 3000ms)
      document.querySelectorAll('[data-slider]').forEach((slider) => {
        const track = slider.querySelector('.bv-slider-track');
        const items = track ? Array.from(track.children) : [];
        if (!track || !items.length) return;

        const prevBtn = slider.querySelector('[data-slider-prev]');
        const nextBtn = slider.querySelector('[data-slider-next]');
        const dotsHost = slider.querySelector('.bv-slider-dots');
        const delay = parseInt(slider.dataset.interval || '3000', 10);
        let index = 0;
        let timer = null;

        const getCols = () => {
          const v = parseInt(getComputedStyle(slider).getPropertyValue('--slider-cols'), 10);
          return Number.isFinite(v) && v > 0 ? v : 4;
        };
        const getMaxIndex = () => Math.max(0, items.length - getCols());

        const renderDots = () => {
          if (!dotsHost) return;
          const totalStops = getMaxIndex() + 1;
          dotsHost.innerHTML = Array.from({ length: totalStops }, (_, i) =>
            `<button type="button" class="bv-slider-dot ${i === index ? 'is-active' : ''}" aria-label="Slide ${i + 1}" data-dot="${i}"></button>`
          ).join('');
        };

        const goTo = (nextIdx) => {
          const max = getMaxIndex();
          if (max === 0) {
            index = 0;
            track.style.transform = 'translateX(0)';
          } else {
            index = nextIdx > max ? 0 : nextIdx < 0 ? max : nextIdx;
            const gap = parseFloat(getComputedStyle(track).gap) || 20;
            const step = items[0].getBoundingClientRect().width + gap;
            track.style.transform = `translateX(-${index * step}px)`;
          }
          if (dotsHost) {
            dotsHost.querySelectorAll('.bv-slider-dot').forEach((d, i) => d.classList.toggle('is-active', i === index));
          }
        };

        const startAuto = () => {
          stopAuto();
          if (getMaxIndex() > 0) timer = setInterval(() => goTo(index + 1), delay);
        };
        const stopAuto = () => { if (timer) { clearInterval(timer); timer = null; } };

        if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); startAuto(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); startAuto(); });
        if (dotsHost) {
          dotsHost.addEventListener('click', (e) => {
            const dot = e.target.closest('[data-dot]');
            if (!dot) return;
            goTo(parseInt(dot.dataset.dot, 10));
            startAuto();
          });
        }

        slider.addEventListener('mouseenter', stopAuto);
        slider.addEventListener('mouseleave', startAuto);
        slider.addEventListener('focusin', stopAuto);
        slider.addEventListener('focusout', startAuto);

        // Touch swipe support for mobile & tablet
        let touchStartX = 0;
        let touchStartY = 0;
        slider.addEventListener('touchstart', (e) => {
          if (!e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          stopAuto();
        }, { passive: true });
        slider.addEventListener('touchend', (e) => {
          if (!e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            goTo(dx < 0 ? index + 1 : index - 1);
          }
          startAuto();
        }, { passive: true });

        window.addEventListener('resize', () => { renderDots(); goTo(Math.min(index, getMaxIndex())); });

        renderDots();
        goTo(0);
        startAuto();
      });

      // Hỗ trợ gắn link đích mở tab mới qua thuộc tính data-href trên bất kỳ card nào
      document.addEventListener('click', (e) => {
        const card = e.target.closest('[data-href]');
        if (!card || e.target.closest('a, button')) return;
        const url = card.dataset.href;
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
      });

      // Custom Styled Dropdown ([data-dropdown])
      const closeAllDropdowns = (exceptEl) => {
        document.querySelectorAll('[data-dropdown].open').forEach((el) => {
          if (el === exceptEl) return;
          el.classList.remove('open');
          const btn = el.querySelector('.bv-select-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      };

      const selectDropdownOption = (option, closeMenu = true) => {
        const dd = option.closest('[data-dropdown]');
        const input = dd.querySelector('input[type="hidden"]');
        const label = dd.querySelector('.bv-select-label');
        const btn = dd.querySelector('.bv-select-trigger');
        dd.querySelectorAll('.bv-select-option').forEach((opt) => opt.classList.remove('is-selected'));
        option.classList.add('is-selected');
        const nextVal = option.dataset.value ?? option.textContent.trim();
        if (label) {
          label.textContent = option.textContent.trim();
          label.classList.toggle('is-placeholder', nextVal === '');
        }
        if (input) {
          input.value = nextVal;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (closeMenu) {
          dd.classList.remove('open');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      };

      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.bv-select-trigger');
        const option = e.target.closest('.bv-select-option');

        if (trigger) {
          const dd = trigger.closest('[data-dropdown]');
          const wasOpen = dd.classList.contains('open');
          closeAllDropdowns();
          if (!wasOpen) {
            dd.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
          }
          return;
        }

        if (option) {
          selectDropdownOption(option, true);
          return;
        }

        if (!e.target.closest('[data-dropdown]')) {
          closeAllDropdowns();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeAllDropdowns();
          return;
        }
        const dd = document.activeElement?.closest('[data-dropdown]');
        if (!dd) return;
        const trigger = dd.querySelector('.bv-select-trigger');
        const options = Array.from(dd.querySelectorAll('.bv-select-option'));
        if (!options.length) return;

        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!dd.classList.contains('open')) {
            closeAllDropdowns(dd);
            dd.classList.add('open');
            if (trigger) trigger.setAttribute('aria-expanded', 'true');
          }
          const curIdx = options.findIndex((opt) => opt.classList.contains('is-selected'));
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          const nextIdx = curIdx < 0 ? 0 : (curIdx + delta + options.length) % options.length;
          selectDropdownOption(options[nextIdx], false);
        } else if (e.key === 'Enter' && dd.classList.contains('open')) {
          e.preventDefault();
          dd.classList.remove('open');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }
      });

      BV.initToc();
    },

    initToc() {
      // Advanced TOC: Smooth scroll offset for sticky header + Scrollspy active sync
      const tocLinks = Array.from(document.querySelectorAll('[data-toc] .toc-link[href^="#"]'));
      if (!tocLinks.length) return;
      const getHeaderOffset = () => {
        const hdr = document.getElementById('bv-header') || document.querySelector('.site-header');
        return (hdr ? hdr.getBoundingClientRect().height : 76) + 22;
      };
      const setActiveToc = (id) => {
        tocLinks.forEach((lnk) => lnk.classList.toggle('is-active', lnk.getAttribute('href') === `#${id}`));
      };

      tocLinks.forEach((lnk) => {
        if (lnk.dataset.tocBound) return;
        lnk.dataset.tocBound = '1';
        lnk.addEventListener('click', (e) => {
          const id = lnk.getAttribute('href').slice(1);
          const target = document.getElementById(id);
          if (!target) return;
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          setActiveToc(id);
        });
      });

      const sections = tocLinks
        .map((lnk) => document.getElementById(lnk.getAttribute('href').slice(1)))
        .filter(Boolean);

      const updateSpy = () => {
        const offset = getHeaderOffset() + 24;
        let current = sections[0]?.id;
        for (const sec of sections) {
          if (sec.getBoundingClientRect().top <= offset) current = sec.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && sections.length) {
          current = sections[sections.length - 1].id;
        }
        if (current) setActiveToc(current);
      };
      if (!BV._tocScrollBound) {
        BV._tocScrollBound = true;
        window.addEventListener('scroll', () => BV._activeTocSpy && BV._activeTocSpy(), { passive: true });
      }
      BV._activeTocSpy = updateSpy;
      updateSpy();
    }
  };

  window.BV = BV;
  document.addEventListener('DOMContentLoaded', () => {
    BV.initTheme();
    BV.injectChrome();
    BV.initInteractions();
  });
})();
