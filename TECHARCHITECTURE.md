# TECHARCHITECTURE — Kiến trúc Kỹ thuật Bộ Giao diện CGKT (`redesign-ui/`)

> **Nguyên tắc cốt lõi:** Zero-build, Standalone-capable, Modular CSS/JS, Accessibility-first, Light/Dark Themeable.

---

## 1. Cấu trúc thư mục (`redesign-ui/`)

```text
redesign-ui/
├── INDEX.html                     # Hub điều hướng trung tâm toàn bộ màn hình
├── tokens/
│   ├── tokens.css                 # CSS Custom Properties (Light + Dark theme, typography, spacing, shadow)
│   └── tokens.html                # Tài liệu trực quan hóa Design Tokens
├── assets/
│   ├── design-system.css          # Toàn bộ utility classes, layout, và UI components
│   └── app.js                     # Core JS engine (Theme, Nav, Modal, Tabs, Toast, Quiz, Timer, QR, VAT)
├── media/                         # Font Be Vietnam Pro (.woff2) chạy offline 100%
├── 01-design-system/              # DS-01: UI Kit, Public pages, Auth, Profile
├── 02-payment-qr/                 # DS-02: Checkout, Order States + VietQR + Countdown, Admin Orders
├── 03-invoice/                    # DS-03: VAT Form, PDF Invoice Template, Excel/CSV Export
├── 04-learning-quiz/              # DS-04: Video Player, Curriculum Gating, PDF, Lesson Quiz
├── 05-exam-tracking/              # DS-05: Final Exam + Timer + Confirm Modal + Timeout + Certificate
└── 06-dashboard-qa/               # DS-06: Student Dashboard, My Courses, Support Chat, Admin Home, 404, Offline
```

---

## 2. Hệ thống Design Tokens (`tokens/tokens.css`)

### 2.1 Typography
- **Font family:** `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (weights: `400`, `500`, `600`, `700`).
- **Type Scale:**
  - `--text-xs`: `0.75rem` (12px)
  - `--text-sm`: `0.875rem` (14px)
  - `--text-base`: `1rem` (16px)
  - `--text-lg`: `1.125rem` (18px)
  - `--text-xl`: `1.25rem` (20px)
  - `--text-2xl`: `1.5rem` (24px)
  - `--text-3xl`: `1.875rem` (30px)
  - `--text-4xl`: `2.25rem` (36px)

### 2.2 Bảng màu & Theming (Light & Dark)
Sử dụng CSS Custom Properties kết hợp `[data-theme="dark"]`:

| Token | Light Mode | Dark Mode | Mục đích |
|---|---|---|---|
| `--bg-page` | `#f8fafc` | `#0b1120` | Nền trang tổng thể (tạo độ sâu nhẹ so với card trắng) |
| `--bg-surface` | `#ffffff` | `#111827` | Nền Card, Modal, Navbar |
| `--bg-subtle` | `#f1f5f9` | `#1e293b` | Nền phụ, hover row, input background |
| `--text-primary` | `#0f172a` | `#f8fafc` | Tiêu đề, nội dung chính |
| `--text-secondary` | `#475569` | `#94a3b8` | Mô tả, metadata |
| `--primary` | `#1d4ed8` | `#3b82f6` | CTA chính, active state (CGKT Royal Blue) |
| `--primary-hover` | `#1e40af` | `#2563eb` | Hover CTA chính |
| `--secondary` | `#0ea5e9` | `#38bdf8` | Accent, progress highlight |
| `--success` | `#15803d` | `#22c55e` | Đạt yêu cầu, Đã xác nhận |
| `--warning` | `#d97706` | `#f59e0b` | Chờ xác nhận, Sắp hết giờ |
| `--destructive` | `#dc2626` | `#ef4444` | Từ chối, Lỗi, Hết giờ |
| `--border` | `#e2e8f0` | `#1e293b` | Đường viền tinh tế 1px |

### 2.3 Elevation & Radius
- `--radius-sm`: `8px`, `--radius-md`: `12px`, `--radius-lg`: `16px`, `--radius-xl`: `20px`, `--radius-full`: `9999px`.
- `--shadow-sm`: `0 1px 2px rgba(15, 23, 42, 0.05)`
- `--shadow-md`: `0 4px 12px -2px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.04)`
- `--shadow-lg`: `0 12px 28px -4px rgba(15, 23, 42, 0.12), 0 4px 8px -4px rgba(15, 23, 42, 0.06)`

---

## 3. Kiến trúc CSS (`assets/design-system.css`)

1. **Reset & Base:** Box-sizing, smooth scroll, focus-visible ring (`2px solid var(--primary)`), custom scrollbar.
2. **Layout System:** `.container` (`max-width: 1200px`), `.grid-2`, `.grid-3`, `.grid-4`, `.sidebar-layout` (dùng cho Learning Player & Admin).
3. **Navigation Chrome:** `.navbar` (sticky, backdrop-blur), `.nav-links`, `.mobile-drawer`, `.user-menu`, `.footer`.
4. **Component Library:**
   - `.btn` (`--primary`, `--secondary`, `--outline`, `--ghost`, `--destructive`, `--sm`, `--lg`)
   - `.card` (header, body, footer, hoverable)
   - `.badge` (`--success`, `--warning`, `--danger`, `--info`, `--neutral`)
   - `.form-group`, `.input`, `.select`, `.textarea`, `.checkbox`, `.switch`
   - `.table-wrap` & `.table` (responsive horizontal scroll)
   - `.tabs` & `.tab-panel`
   - `.modal-backdrop` & `.modal`
   - `.progress` & `.progress-bar`
   - `.toast-container` & `.toast`
5. **Print Media Query (`@media print`):** Tối ưu riêng cho `inv-pdf-template.html` và `exam-certificate.html` để ẩn thanh điều hướng khi người dùng bấm In / Lưu PDF.

---

## 4. Kiến trúc JavaScript (`assets/app.js`)

Thiết kế theo mô hình **Progressive Enhancement** bằng Vanilla JS thuần (không phụ thuộc framework, chạy tốt trên `file://`):

- `CGKT.theme`: Đọc/ghi `localStorage.getItem('cgkt-theme')`, đồng bộ `data-theme="dark|light"` trên `<html>`.
- `CGKT.toast(message, type)`: Hiển thị thông báo nổi góc dưới phải, tự đóng sau 3.5s.
- `CGKT.copy(text)`: Sao chép STK / Mã đơn / Mã chứng chỉ và kích hoạt toast xác nhận.
- `CGKT.modal`: Quản lý mở/đóng modal bằng thuộc tính `data-modal-open` / `data-modal-close`, hỗ trợ phím `Escape`.
- `CGKT.tabs`: Chuyển tab không cần reload bằng `data-tab-group`.
- `CGKT.timer`: Bộ đếm ngược dùng chung cho **QR Payment (15:00)** và **Final Exam (30:00)**, có callback khi hết giờ (`onExpire`).
- `CGKT.quiz`: Engine chấm điểm trắc nghiệm client-side, hiển thị giải thích từng câu, tính % điểm, mở trạng thái Pass/Fail/Timeout.
- `CGKT.exportCsv(filename, rows)`: Tạo file `.csv` UTF-8 BOM để tải trực tiếp từ trình duyệt tại trang `inv-excel-headers.html`.
