# PRD — Nâng cấp & Hoàn thiện Giao diện Hệ thống Học Kế Toán Trực tuyến (CGKT)

> **Dự án:** Chị Gái Kế Toán (CGKT) — Redesign & Interactive Prototype  
> **Phiên bản tài liệu:** 1.0  
> **Ngày lập:** 2026-12-07  
> **Cơ sở tham chiếu:** `current-ui/inventory.csv` (63 màn hình hiện trạng), `current-ui/GAPS.md`, `current-ui/tokens/tokens.css`

---

## 1. Tổng quan sản phẩm & Mục tiêu

### 1.1 Bối cảnh hiện tại
Hệ thống **Chị Gái Kế Toán (CGKT)** hiện đã có bộ khung chức năng hoàn chỉnh (Next.js App Router + Tailwind v4 + shadcn/ui), phục vụ học viên học kế toán thực hành trên chứng từ thật. Tuy nhiên, qua khảo sát `current-ui/` và `GAPS.md`:
- **Thẩm mỹ & Trải nghiệm (UI/UX):** Giao diện hiện tại ở mức wireframe tối giản (khung viền đơn điệu, thiếu phân cấp thị giác, trang chủ chưa truyền tải được uy tín chuyên ngành kế toán/tài chính, chưa có Dark Mode).
- **Khoảng trống chức năng (Gaps):** Thiếu 12+ điểm quan trọng gồm: mã QR thanh toán & đồng hồ đếm ngược, form yêu cầu hóa đơn VAT & mẫu PDF/Excel chuẩn, modal xác nhận nộp bài & đồng hồ đếm ngược bài thi cuối khóa, màn hình chứng chỉ hoàn thành, trang 404 tiếng Việt, trang Offline fallback, và sự không đồng nhất ngôn ngữ ở màn hình Auth (tiếng Anh xen tiếng Việt).

### 1.2 Mục tiêu của bản nâng cấp (Redesign Goals)
1. **Nâng tầm thẩm mỹ ("Refined Trust Fintech/EdTech"):** Giữ bản sắc thương hiệu Royal Blue (`#1d4ed8`) + Sky (`#0ea5e9`) và font `Be Vietnam Pro`, bổ sung bảng màu trung tính ấm/sắc nét, hệ thống elevation tinh tế, micro-interactions mượt mà và hỗ trợ **Light / Dark Mode**.
2. **Hoàn thiện 100% hành trình người dùng:** Bao phủ đầy đủ **6 gói công việc (DS-01 → DS-06)** và lấp đầy toàn bộ các khoảng trống được liệt kê trong `GAPS.md`.
3. **Interactive Prototype mở trực tiếp trên trình duyệt:** Dựng thành bộ HTML + CSS + Vanilla JS tương tác thật (modal, quiz, timer, QR, tabs, lọc đơn hàng, toggle theme) trong thư mục `redesign-ui/`, không cần bước build.

---

## 2. Đối tượng người dùng (Personas)

| Persona | Mô tả | Nhu cầu chính |
|---|---|---|
| **Khách vãng lai (Guest)** | Người mới tìm hiểu nghề kế toán, sinh viên, nhân viên văn phòng muốn chuyển ngành | Xem lộ trình rõ ràng, đọc tin tức chuyên ngành, xem chi tiết khóa học & học thử trước khi mua |
| **Học viên mới (Student - Unpurchased)** | Đã đăng ký tài khoản, đang cân nhắc mua khóa học | Thanh toán nhanh qua QR tự động hoặc chuyển khoản, xuất hóa đơn VAT cho công ty |
| **Học viên đang học (Student - Entitled)** | Đã mua khóa *Nguyên lý kế toán từ con số 0* hoặc *Kế toán thuế thực hành* | Xem video bài giảng, tải tài liệu PDF, làm quiz kiểm tra, theo dõi tiến độ, thi cuối khóa & nhận chứng chỉ |
| **Quản trị viên (Admin)** | Vận hành trung tâm CGKT | Theo dõi KPI doanh thu/học viên, duyệt/từ chối/hoàn tiền đơn hàng, xuất hóa đơn PDF/Excel |

---

## 3. Phạm vi chức năng theo 6 Gói công việc (Work Packages)

### DS-01: Design System, Public Pages, Auth & Account Chrome
- **Design System (`ds-ui-kit.html`, `tokens.html`):** Hệ thống tokens (Light/Dark), typography scale `Be Vietnam Pro`, buttons, inputs, badges, cards, dialogs, alerts, tables, tabs, progress bars, skeletons.
- **Public Pages:**
  - Trang chủ (`/`): Hero section uy tín với CTA kép, thống kê học viên/chứng từ thật, lưới khóa học nổi bật, lộ trình 3 bước, đánh giá học viên, FAQ nhanh.
  - Giới thiệu (`/gioi-thieu`), Khóa học (`/khoa-hoc`), Chi tiết khóa học (`/khoa-hoc/[slug]` với 3 trạng thái CTA: Guest / Chưa mua / Đã sở hữu), Tin tức (`/tin-tuc`, `/tin-tuc/[slug]`), Đối tác (`/doi-tac`), Liên hệ (`/lien-he`).
- **Auth & Account:**
  - Đồng bộ **100% tiếng Việt** cho Đăng nhập (`/login`), Đăng ký (`/register`), Xác thực email (`/verify-email`), Hồ sơ cá nhân (`/profile`), Đổi & xác thực email (`/email/change`, `/email/verify`).
  - Navbar responsive (Guest / Logged-in dropdown + Theme toggle + Mobile drawer) & Footer chuẩn.

### DS-02: Thanh toán & Mã QR (Payment & QR Checkout)
- **Checkout CTA & Chọn phương thức:** Chọn thanh toán QR tự động (`qr_auto`) hoặc Chuyển khoản thủ công (`bank_transfer_manual`), tích hợp tùy chọn xuất hóa đơn VAT ngay khi đặt hàng.
- **Màn hình Đơn hàng (`/don-hang/[id]`):**
  - **Pending QR (`qr_auto`):** Hiển thị ảnh/SVG mã VietQR sắc nét, logo ngân hàng/ví, **đồng hồ đếm ngược 15:00** (countdown timer), nút copy STK/số tiền/nội dung CK, trạng thái **auto-polling** ("Đang chờ hệ thống xác nhận tự động...") kèm nút mô phỏng thanh toán thành công.
  - **Pending Bank Transfer:** Thông tin chuyển khoản rõ ràng, nút sao chép từng trường.
  - **Confirmed / Rejected / Refunded:** Badge trạng thái rõ ràng, lý do từ chối (nếu có), nút "Vào học ngay" hoặc "Đặt lại đơn".
- **Admin Orders (`/admin/orders`):** Bảng quản lý đơn hàng có bộ lọc trạng thái, tìm kiếm mã đơn/học viên, phân trang, nút duyệt/từ chối và tải hóa đơn.

### DS-03: Form & Template Hóa đơn (Invoice & VAT)
- **Form yêu cầu hóa đơn VAT (`inv-vat-form`):** Cho phép chọn *Cá nhân* hoặc *Doanh nghiệp*, nhập Tên công ty, Mã số thuế (MST), Địa chỉ, Email nhận hóa đơn điện tử với validation trực quan.
- **Mẫu Hóa đơn PDF (`inv-pdf-template`):** Thiết kế chuẩn chứng từ kế toán Việt Nam (Logo CGKT, thông tin đơn vị bán, thông tin người mua/MST, bảng kê khóa học, thuế suất VAT, tổng tiền bằng chữ & số, nút In/Tải PDF).
- **Mẫu Bảng kê Excel (`inv-excel-headers`):** Bảng dữ liệu có cấu trúc nhiều cột chuẩn xuất kế toán (Mã đơn, Ngày, Khách hàng, MST, Khóa học, Doanh thu trước thuế, VAT, Tổng thanh toán, Trạng thái), hỗ trợ tải CSV thực tế.

### DS-04: Học tập & Quiz (Learning Player & Quiz)
- **Trình phát bài giảng (`/hoc/[courseId]`):** Layout 2 cột tối ưu tập trung (Video player 16:9 với watermark học viên + điều khiển tốc độ, tab Tài liệu PDF đính kèm, nút "Hoàn thành bài học").
- **Curriculum Gating:** Sidebar chương/bài học hiển thị rõ bài đang học, bài đã hoàn thành (tick xanh), bài bị khóa (ổ khóa + tooltip điều kiện mở khóa).
- **Quiz Runner:** Giao diện làm bài trắc nghiệm từng câu với stepper điều hướng, trạng thái **Chưa làm → Đạt yêu cầu (Pass) / Chưa đạt (Fail)** kèm giải thích đáp án đúng/sai và nút Làm lại.

### DS-05: Bài kiểm tra cuối khóa, Tracking & Chứng chỉ
- **Exam Runner & Timer:** Giao diện thi cuối khóa chuyên biệt với **đồng hồ đếm ngược thời gian làm bài** (vd: 30:00), bảng tổng quan câu hỏi đã trả lời/chưa trả lời.
- **Modal xác nhận nộp bài (`exam-confirm`):** Cảnh báo số câu chưa làm trước khi nộp chính thức.
- **Trạng thái hết giờ (`exam-timeout`):** Thông báo tự động thu bài khi đồng hồ về 00:00.
- **Màn hình Chứng chỉ (`exam-certificate`):** Thiết kế bằng chứng nhận hoàn thành khóa học sang trọng (tên học viên, tên khóa học, ngày cấp, mã xác thực, nút tải/chia sẻ).
- **Tracking tiến độ:** Thanh tiến độ tại `/tai-khoan` và sidebar khóa học.

### DS-06: Dashboard, Hỗ trợ & Design QA
- **Student Dashboard (`/tai-khoan`):** Thống kê tổng quan (Khóa học đang học, Tiến độ trung bình, Tổng đã thanh toán, Chứng chỉ đạt được), danh sách khóa học với progress bar, lịch sử đơn hàng & hóa đơn.
- **Khóa học của tôi (`/courses`) & Hỗ trợ AI/Mentor (`/ho-tro`):** Danh sách thread hỗ trợ, khung chat tương tác với AI/Chị Gái Kế Toán kèm disclaimer rõ ràng.
- **Admin Home (`/admin`):** Dashboard quản trị với KPI cards (Doanh thu tháng, Học viên mới, Đơn chờ duyệt, Tỷ lệ hoàn thành), biểu đồ trực quan, danh sách việc cần xử lý.
- **Design QA (`qa-404`, `qa-offline`):** Trang 404 tiếng Việt đồng bộ thương hiệu CGKT và trang Offline fallback hướng dẫn kiểm tra kết nối.

---

## 4. Yêu cầu phi chức năng (Non-Functional Requirements)
- **Responsive:** Hoạt động mượt mà trên Desktop (`1440px`), Tablet (`768px`), và Mobile (`390px`).
- **Accessibility (WCAG AA):** Độ tương phản màu chữ đạt tối thiểu `4.5:1` ở cả Light và Dark mode; hỗ trợ điều hướng bàn phím (`focus-visible`), `aria-label` cho icon buttons.
- **Zero Build / Portability:** Toàn bộ `redesign-ui/` chạy độc lập qua `file://` hoặc bất kỳ static HTTP server nào mà không cần `npm install` hay kết nối internet (font `Be Vietnam Pro` `.woff2` nhúng local).
