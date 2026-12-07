# PLAN — Kế hoạch Triển khai Bộ Giao diện Hoàn chỉnh CGKT

> **Mục tiêu:** Chuyển hóa toàn bộ 63 màn hình hiện trạng + các màn hình còn thiếu trong `GAPS.md` thành bộ **Interactive Static Prototype (`redesign-ui/`)** đẹp, tinh tế, có tương tác thật.

---

## Giai đoạn 1: Phân tích & Chuẩn bị Kiến trúc (Đã hoàn thành)
- [x] Khảo sát `current-ui/inventory.csv`, `GAPS.md`, `tokens/tokens.css`, và các ảnh chụp màn hình hiện trạng.
- [x] Chốt phương án thiết kế & kiến trúc cùng chủ dự án (`/grill-me`).
- [x] Hoàn thiện 3 tài liệu nền tảng: `PRD.md`, `PLAN.md`, `TECHARCHITECTURE.md`.

---

## Giai đoạn 2: Design System & Core Engine (`redesign-ui/tokens/` & `redesign-ui/assets/`)
- [ ] **2.1 Copy & tối ưu Fonts:** Sao chép bộ font `Be Vietnam Pro` (`.woff2`) từ `media/` sang `redesign-ui/media/`.
- [ ] **2.2 Design Tokens (`tokens/tokens.css`):**
  - Định nghĩa biến CSS cho Light Mode (nền `#f8fafc` / `#ffffff`, primary `#1d4ed8`, secondary `#0ea5e9`, semantic colors, shadows, radius).
  - Định nghĩa biến CSS cho Dark Mode (`[data-theme="dark"]` với nền `#0b1120`, surface `#111827`, border `#1e293b`, chữ `#f1f5f9`).
- [ ] **2.3 Shared Stylesheet (`assets/design-system.css`):**
  - Layout primitives (container, grid, flex, stack), Navbar & Footer chrome, Mobile drawer.
  - Component library: Buttons, Badges, Cards, Form controls, Tables, Tabs, Modals/Dialogs, Alerts, Progress bars, Toast notifications, Skeletons.
- [ ] **2.4 Shared Interactive Engine (`assets/app.js`):**
  - Theme Switcher (Light/Dark lưu `localStorage`).
  - Mobile Navigation Drawer & User Avatar Dropdown.
  - Interactive Tabs, Accordions, Modals, Copy-to-Clipboard + Toast feedback.
  - Reusable Quiz/Exam Engine, Countdown Timer, QR Payment Polling Simulator, VAT Form Validator.

---

## Giai đoạn 3: Dựng Gói DS-01 & DS-02
- [ ] **3.1 DS-01 (`01-design-system/`):**
  - `ds-ui-kit.html` & `tokens.html` (bộ chuẩn component + color swatches).
  - Public Pages: `p-home.html`, `p-gioi-thieu.html`, `p-khoa-hoc-list.html`, `p-khoa-hoc-detail.html` (chuyển đổi mượt giữa 3 trạng thái CTA: Guest / Chưa mua / Đã sở hữu), `p-tin-tuc-list.html`, `p-tin-tuc-detail.html`, `p-doi-tac.html`, `p-lien-he.html`.
  - Auth & Account (100% tiếng Việt): `auth-login.html`, `auth-register.html`, `auth-verify-email.html`, `acc-profile.html`, `acc-email-change.html`, `acc-email-verify.html`.
- [ ] **3.2 DS-02 (`02-payment-qr/`):**
  - `pay-checkout.html` (chọn phương thức thanh toán + tùy chọn hóa đơn VAT).
  - `pay-order-detail.html` (chuyển đổi tương tác các trạng thái: Pending QR với mã VietQR + đếm ngược 15:00 + auto-polling; Pending Bank; Confirmed; Rejected; Refunded).
  - `admin-orders.html` (bảng đơn hàng có lọc, tìm kiếm, thao tác duyệt/từ chối).

---

## Giai đoạn 4: Dựng Gói DS-03, DS-04, DS-05 & DS-06
- [ ] **4.1 DS-03 (`03-invoice/`):**
  - `inv-vat-form.html` (form xuất hóa đơn Cá nhân / Doanh nghiệp + MST).
  - `inv-pdf-template.html` (mẫu hóa đơn GTGT chuẩn in ấn A4).
  - `inv-excel-headers.html` (bảng kê hóa đơn chuẩn xuất CSV thật).
- [ ] **4.2 DS-04 (`04-learning-quiz/`):**
  - `learn-player.html` (trình phát bài giảng, gating chương/bài, tải PDF, chuyển tab Quiz tương tác ngay trên trang).
- [ ] **4.3 DS-05 (`05-exam-tracking/`):**
  - `exam-runner.html` (bài thi cuối khóa có đồng hồ đếm ngược, modal xác nhận nộp bài, trạng thái hết giờ, kết quả Đạt/Chưa đạt).
  - `exam-certificate.html` (chứng chỉ hoàn thành khóa học có thể in/tải).
- [ ] **4.4 DS-06 (`06-dashboard-qa/`):**
  - `dash-student.html` (tổng quan học viên, tiến độ, chứng chỉ, lịch sử đơn).
  - `dash-my-courses.html` (danh sách khóa học của tôi + bộ lọc).
  - `dash-support.html` (trung tâm hỗ trợ & chat tương tác).
  - `admin-home.html` (dashboard quản trị KPI & biểu đồ).
  - `qa-404.html` & `qa-offline.html` (trang lỗi tiếng Việt & chế độ mất kết nối).

---

## Giai đoạn 5: Cổng điều hướng & Kiểm thử (`INDEX.html`)
- [ ] **5.1 Xây dựng `redesign-ui/INDEX.html`:** Hub trung tâm phân loại theo 6 gói DS-01 → DS-06, đánh dấu các màn hình mới lấp đầy `GAPS.md`, có bộ lọc tìm kiếm nhanh và chuyển đổi Light/Dark mode.
- [ ] **5.2 Kiểm tra liên kết & đường dẫn tương đối:** Đảm bảo mọi trang HTML đều tải đúng CSS, JS, Font và điều hướng chéo mượt mà khi mở trực tiếp.
