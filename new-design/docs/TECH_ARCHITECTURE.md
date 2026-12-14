# TECH_ARCHITECTURE — Kiến trúc Kỹ thuật Bộ Giao diện Bình Vũ LMS (`new-design/`)

> **Nguyên tắc cốt lõi:** Zero-build, Standalone-capable (`file://`), Modular CSS/JS, Brand-aligned (Bình Vũ Executive Green & Navy), Backend-ready Data Layer, Responsive-first & Light/Dark Themeable.

---

## 1. Cấu trúc Thư mục (`new-design/`)

```text
new-design/
├── INDEX.html                       # Hub điều hướng trung tâm toàn bộ 21+ màn hình & tài liệu
├── docs/
│   ├── PRD.md                       # Đặc tả yêu cầu sản phẩm (theo Điều 4 & Profile PDF)
│   ├── TECH_ARCHITECTURE.md         # Kiến trúc kỹ thuật & hướng dẫn ghép Backend
│   └── PLAN.md                      # Kế hoạch triển khai theo 5 giai đoạn (Phụ lục I)
├── tokens/
│   ├── tokens.css                   # Design Tokens: Colors, Typography, Spacing, Radius, Shadows, Z-index
│   └── tokens.html                  # Trang trực quan hóa Design Tokens & Brand Styleguide
├── assets/
│   ├── design-system.css            # Hệ thống Layout, Grid, Components, Animations & Print CSS
│   ├── data.js                      # Mock Data Layer (Khóa học, Tin tức, Tài nguyên, Học viên, Admin KPIs)
│   └── app.js                       # Core JS Engine (Header/MegaMenu, Search, Modal, Auth/OTP, Tabs, Accordion, Player, Datatable, Charts)
├── media/
│   ├── *.woff2                      # Font Be Vietnam Pro (400, 500, 600, 700) chạy offline 100%
│   └── images/                      # Ảnh chân dung Ms. Bình Vũ, Banner Hero, Thumbnail khóa học, Ảnh hội thảo
├── 01-shared-auth/                  # Nhóm I: Thành phần Dùng chung & Auth Flow
│   ├── layout-components.html       # C01–C02: Master Header/Mega Menu, Footer, Drawer, Floating Contact, Modal Tư vấn
│   └── auth-flow.html               # C03: Login, Register, Social Login, OTP Verify, Forgot & Reset Password (Page & Modal)
├── 02-public-portal/                # Nhóm II: Public Portal (9 màn hình)
│   ├── home.html                    # P01: Trang chủ (Landing Page)
│   ├── about.html                   # P02: Giới thiệu tổ chức đào tạo & Profile Ms. Bình Vũ
│   ├── courses.html                 # P03: Danh sách Khóa học (Search, Filter, Pagination)
│   ├── course-detail.html           # P04: Chi tiết Khóa học (Accordion Syllabus, Giảng viên)
│   ├── news.html                    # P05: Danh sách Tin tức & Sự kiện
│   ├── news-detail.html             # P06: Chi tiết Tin tức (TOC, Typography, Related)
│   ├── resources.html               # P07: Danh sách Tài nguyên miễn phí (PDF/Slide/Excel)
│   ├── resource-detail.html         # P08: Chi tiết Tài nguyên (Preview TOC + Lead Form)
│   └── contact.html                 # P09: Liên hệ & Đăng ký tư vấn (Realtime Validation + Maps)
├── 03-student-portal/               # Nhóm III: Student Portal / LMS (3 màn hình)
│   ├── my-courses.html              # S01: Khóa học đang theo học (Progress bar, Trạng thái)
│   ├── learning-player.html         # S02: Vào học (Video Player, Accordion, Practice Quiz, Review)
│   └── profile.html                 # S03: Hồ sơ cá nhân, Đổi mật khẩu, Lịch sử & Chứng chỉ điện tử
└── 04-admin-dashboard/              # Nhóm IV: Admin Dashboard (6 màn hình)
    ├── overview.html                # A01: Admin Layout & Tổng quan (KPIs + Biểu đồ Doanh thu/Học viên)
    ├── courses-manage.html          # A02: Quản lý Danh sách Khóa học (Datatable, Toggle, CRUD)
    ├── course-editor.html           # A03: Thêm / Chỉnh sửa Khóa học & Đề cương buổi học
    ├── course-analytics.html        # A04: Theo dõi chi tiết từng Khóa học (Học viên, Tiến độ, Đánh giá)
    ├── cms-content.html             # A05: Quản lý Tin tức & Tài nguyên (CMS + File đính kèm)
    └── leads-manage.html            # A06: Quản lý Liên hệ & Đăng ký tư vấn (Filter, Status Workflow)
```

---

## 2. Hệ thống Design Tokens (`tokens/tokens.css`)

### 2.1 Typography
- **Font family:** `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (nhúng `@font-face` từ `../media/*.woff2`).
- **Heading accent (Editorial quotes/stats):** Hỗ trợ font serif/numeric tabular (`font-variant-numeric: tabular-nums`) cho số liệu học phí, KPI tài chính.
- **Type Scale:** `12px` (`--text-xs`) đến `48px` (`--text-5xl`) với line-height tối ưu cho tiếng Việt có dấu.

### 2.2 Bảng màu Thương hiệu Bình Vũ (Brand-Aligned Palette)
Lấy cảm hứng từ Profile PDF **Bình Vũ — Đam mê dẫn lối thành công**:

| Token | Light Mode | Dark Mode | Ý nghĩa & Ứng dụng |
|---|---|---|---|
| `--bg-page` | `#F8FAF5` | `#09110D` | Nền trang sắc trắng ngà ánh xanh lá cực nhẹ (Sage Whisper) |
| `--bg-surface` | `#FFFFFF` | `#111C16` | Nền Card, Modal, Navbar, Sidebar |
| `--bg-subtle` | `#EEF3E6` | `#1A2B22` | Nền phụ trích xuất trực tiếp từ slide Profile Bình Vũ |
| `--text-primary` | `#0F2942` | `#F1F5F9` | Navy đậm (màu tiêu đề trong Profile PDF) |
| `--text-secondary` | `#475569` | `#94A3B8` | Mô tả, metadata, nhãn phụ |
| `--primary` | `#4D7C0F` | `#84CC16` | **Bình Vũ Forest/Olive Green** — CTA chính, active state |
| `--primary-hover` | `#3F6212` | `#65A30D` | Hover CTA chính |
| `--primary-soft` | `#ECFCCB` | `rgba(132,204,22,0.15)` | Badge, highlight nền nhẹ |
| `--navy` | `#0F2942` | `#1E3A5F` | Màu phụ trợ quyền lực (Header/Banner gradient, Footer) |
| `--accent` | `#D97706` | `#FBBF24` | Vàng hổ phách — Badge giảm giá, Sao đánh giá, Huy hiệu nổi bật |
| `--success` | `#15803D` | `#22C55E` | Hoàn thành, Đã chốt thành công |
| `--warning` | `#D97706` | `#F59E0B` | Đang tư vấn, Chờ xử lý |
| `--danger` | `#DC2626` | `#EF4444` | Lỗi validation, Xóa, Cảnh báo |
| `--border` | `#DCE5D3` | `#24382C` | Đường viền tinh tế 1px hài hòa sắc xanh sage |

---

## 3. Kiến trúc CSS & Hiệu ứng (`assets/design-system.css`)

1. **Modular Layout & Grid:** `.container` (`1240px`), `.grid-2`, `.grid-3`, `.grid-4`, `.admin-shell` (Sidebar cố định + Topbar + Main workspace), `.player-shell` (Video stage + Curriculum sidebar).
2. **Hiệu ứng & Micro-interactions ("Xịn xò" nhưng tinh tế):**
   - **Scroll Reveal (`[data-reveal]`):** IntersectionObserver nhẹ nhàng trượt/hiện card khi cuộn trang.
   - **Glassmorphism Navbar & Floating Contact:** `backdrop-filter: blur(14px)` cho header sticky và nút nổi Zalo/Messenger/Hotline có pulse ring thu hút.
   - **Card Hover Elevation & Shine:** Transform `translateY(-4px)` + shadow đa tầng mượt mà.
   - **Mega Menu mượt:** Transition opacity + transform cho danh mục khóa học trên Header.
   - **Custom SVG Charts & Progress:** Biểu đồ doanh thu/học viên vẽ bằng SVG/CSS sạch, không cần thư viện nặng, responsive và hỗ trợ Dark Mode.
3. **Print Stylesheet (`@media print`):** Dành riêng cho **Chứng chỉ điện tử** tại `03-student-portal/profile.html`.

---

## 4. Kiến trúc JavaScript & Tích hợp Backend (`assets/data.js` & `assets/app.js`)

### 4.1 Lớp Dữ liệu Tách biệt (`assets/data.js`)
Toàn bộ dữ liệu demo (Khóa học, Đề cương, Tin tức/Hội thảo thực tế từ Profile PDF, Tài nguyên, Học viên, Đơn tư vấn, KPI Admin) được đóng gói trong `window.BV_DATA`. Khi ghép Backend:
- **Cách 1 (Server-side Rendering — Laravel Blade / WordPress / PHP):** Copy cấu trúc HTML của từng component/page và thay thế các thẻ có đánh dấu `<!-- [BACKEND_SLOT: ...] -->` bằng vòng lặp `@foreach` / `WP_Query`.
- **Cách 2 (API / SPA / AJAX):** Thay thế nguồn đọc `window.BV_DATA` trong `assets/app.js` bằng `fetch('/api/v1/...')`.

### 4.2 Các Module Core trong `assets/app.js`
- `BV.theme`: Quản lý Light/Dark mode (`localStorage.getItem('bv-theme')`).
- `BV.nav`: Sticky header, Mega menu hover/click, Mobile drawer, Smart Search gợi ý tức thì (courses + news + resources).
- `BV.modal`: Mở/đóng mọi modal (Đăng ký tư vấn, Auth Flow, Chứng chỉ, Xác nhận xóa) hỗ trợ `Escape` & click backdrop.
- `BV.form`: **Realtime Validation Engine** (Email, SĐT Việt Nam `03/05/07/08/09`, bắt buộc nhập, xác nhận mật khẩu, OTP 6 ô tự động focus).
- `BV.toast`: Thông báo góc màn hình cho mọi hành động (Gửi tư vấn thành công, Lưu khóa học, Copy mã chứng chỉ, Đánh giá sao).
- `BV.accordion` & `BV.tabs`: Dùng cho Đề cương khóa học, Learning Player, Auth tabs.
- `BV.reveal`: IntersectionObserver kích hoạt animation khi cuộn.
- `BV.charts`: Render biểu đồ cột/đường SVG tương tác trong Admin Overview & Course Analytics.
