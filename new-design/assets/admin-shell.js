/**
 * Shared Admin Shell (Sidebar + Topbar) for 04-admin-dashboard/*.html
 */
(function () {
  const path = location.pathname.split('/').pop() || 'overview.html';
  const nav = [
    { href: 'overview.html', icon: '📊', label: 'A01 • Tổng quan KPI' },
    { href: 'courses-manage.html', icon: '📚', label: 'A02 • Quản lý Khóa học' },
    { href: 'course-editor.html', icon: '✏️', label: 'A03 • Thêm / Sửa Đề cương' },
    { href: 'course-analytics.html', icon: '📈', label: 'A04 • Chi tiết Khóa học' },
    { href: 'cms-content.html', icon: '📰', label: 'A05 • Tin tức & Tài nguyên' },
    { href: 'leads-manage.html', icon: '📞', label: 'A06 • Liên hệ & Tư vấn' }
  ];

  const sidebarMarkup = `
      <a href="../02-public-portal/home.html" class="brand-logo mb-6" style="padding-inline:4px;flex-direction:column;align-items:flex-start;gap:6px;">
        <img src="../media/images/logo-binhvu.png" alt="Bình Vũ" style="height:44px;width:auto;border-radius:8px;" />
        <span style="color:#94A3B8;font-size:12px;">Quản trị Đào tạo LMS</span>
      </a>
      <nav class="stack-sm" style="flex:1;">
        ${nav.map(i => `<a href="${i.href}" class="admin-nav-link ${path === i.href ? 'active' : ''}"><span>${i.icon}</span><span>${i.label}</span></a>`).join('')}
      </nav>
      <div style="border-top:1px solid rgba(255,255,255,0.12);padding-top:14px;">
        <a href="../02-public-portal/home.html" class="admin-nav-link">🌐 Xem Public Portal</a>
        <a href="../INDEX.html" class="admin-nav-link">🗂 Hub Màn hình</a>
      </div>`;

  const sidebar = document.getElementById('bv-admin-sidebar');
  if (sidebar) {
    sidebar.innerHTML = sidebarMarkup;
  }

  const topbar = document.getElementById('bv-admin-topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="flex gap-3" style="align-items:center;min-width:0;flex:1;">
        <button type="button" class="admin-mobile-toggle" id="bv-admin-mobile-open" aria-label="Mở menu quản trị">☰</button>
        <strong class="text-navy admin-topbar-title">Hệ thống Quản trị Đào tạo Bình Vũ</strong>
        <span class="badge badge-primary admin-year-badge">2026</span>
      </div>
      <div class="flex gap-2" style="align-items:center;flex-shrink:0;">
        <button class="btn btn-ghost btn-sm" data-theme-toggle title="Đổi Sáng/Tối">🌓</button>
        <button class="btn btn-ghost btn-sm" onclick="BV.toast('Bạn có 3 đăng ký tư vấn mới chưa xử lý.')">🔔 <span class="badge badge-danger">3</span></button>
        <div class="avatar-btn">
          <span class="avatar-circle">BV</span>
          <span class="text-xs font-semibold admin-user-name">Ms. Bình Vũ</span>
        </div>
      </div>`;
  }

  if (!document.getElementById('bv-admin-drawer')) {
    const drawer = document.createElement('div');
    drawer.id = 'bv-admin-drawer';
    drawer.className = 'mobile-drawer admin-drawer';
    drawer.innerHTML = `
      <div class="drawer-backdrop" id="bv-admin-drawer-bg"></div>
      <div class="drawer-panel">
        <div class="flex-between mb-2">
          <span class="badge badge-primary">Admin Menu</span>
          <button type="button" class="btn btn-ghost btn-sm" id="bv-admin-drawer-close" style="color:#E2E8F0;" aria-label="Đóng menu">✕</button>
        </div>
        ${sidebarMarkup}
      </div>`;
    document.body.appendChild(drawer);

    const openAdminDrawer = () => {
      drawer.classList.add('show');
      document.body.classList.add('bv-scroll-lock');
    };
    const closeAdminDrawer = () => {
      drawer.classList.remove('show');
      document.body.classList.remove('bv-scroll-lock');
    };

    document.addEventListener('click', (e) => {
      if (e.target.closest('#bv-admin-mobile-open')) openAdminDrawer();
      if (e.target.closest('#bv-admin-drawer-close') || e.target.closest('#bv-admin-drawer-bg')) closeAdminDrawer();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('show')) closeAdminDrawer();
    });
  }
})();
