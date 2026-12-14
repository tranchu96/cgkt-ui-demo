# PRD — Tài liệu Đặc tả Yêu cầu Sản phẩm (Product Requirements Document)

**Dự án:** Thiết kế Giao diện UX/UI Website & Hệ thống Học tập Trực tuyến (LMS) — **Bình Vũ | Chị Gái Kế Toán**  
**Mã hợp đồng:** `20261201/BV-MR.CHU` (Điều 4 & Phụ lục I)  
**Khách hàng (Bên A):** Công ty TNHH Tư vấn và Đào tạo Quản trị Doanh nghiệp Bình Vũ (MST: `0108555173`, Đại diện: Bà Vũ Thị Bình — Giám đốc)  
**Đơn vị thực hiện (Bên B):** Ông Trần Xuân Chữ  
**Phiên bản:** 1.0 (Khởi tạo theo Điều 4 & Hồ sơ Năng lực Profile 80 trang)

---

## 1. Bối cảnh & Mục tiêu Sản phẩm

### 1.1 Bối cảnh Thương hiệu (Từ Profile Khách hàng)
- **Thương hiệu:** **Bình Vũ — Đam mê dẫn lối thành công** | Kênh truyền thông: **Chị Gái Kế Toán** (Facebook, TikTok, YouTube).
- **Chuyên gia dẫn dắt:** **Ms. Vũ Thị Bình** — Chuyên gia Tài chính, Kế toán & Thuế với **hơn 23 năm kinh nghiệm** thực chiến và **hơn 11 năm đào tạo** lãnh đạo doanh nghiệp, kế toán trưởng, hộ kinh doanh.
- **Uy tín & Đối tác tiêu biểu:** Diễn giả thường niên tại các hội thảo quy mô 200–1.000+ khách mời phối hợp cùng **MISA**, **Softdreams (Easybooks)**, **Dược phẩm Hoàng Đức**, **Quốc tế Song Cát (The Voice of The Skin 5)**, **Dược phẩm Nam Hà**, **UBND Phường Hoàn Kiếm & Thuế Hà Nội**, **Công ty Nước sạch Hà Đông**, **Ánh Sáng (TLGo)**...
- **Hiện diện báo chí & truyền hình:** Xuất hiện trên **Thời sự HTV9**, **Báo Chính Phủ**, **Tuổi Trẻ**, **Đầu tư Chứng khoán**, **CafeF**, **Cafebiz**, **Lao Động**, **Thuế & Hải Quan**, **Thời báo Tài chính Việt Nam**, **VietnamFinance**, **Luật Việt Nam**, **Soha**, **Afamily**.

### 1.2 Mục tiêu Sản phẩm
1. Xây dựng hệ thống giao diện **Website Doanh nghiệp + Cổng Học tập Trực tuyến (LMS) + Bảng điều khiển Quản trị (Admin)** chuyên nghiệp, đồng bộ nhận diện thương hiệu Bình Vũ (*Forest/Olive Green + Deep Navy + Warm Amber*).
2. Đáp ứng **100% các hạng mục tại Điều 4** của Hợp đồng `20261201/BV-MR.CHU` trên cả 3 thiết bị: **Desktop, Tablet, Mobile**.
3. Tối ưu trải nghiệm người dùng (UX), tăng tỷ lệ chuyển đổi đăng ký khóa học & tư vấn thuế/kế toán, đồng thời **tách lớp dữ liệu (Mock Data Layer)** giúp đội ngũ Backend dễ dàng ghép nối (Laravel / PHP / WordPress / Node.js / REST API).

---

## 2. Đối tượng Người dùng (User Personas)

| Nhóm | Vai trò | Nhu cầu chính |
|---|---|---|
| **Khách truy cập (Visitor)** | Chủ doanh nghiệp, Hộ kinh doanh, Kế toán viên, Dược sĩ/Chủ Spa | Tìm hiểu uy tín Ms. Bình Vũ, xem khóa học Thuế/BCTC/TT99/TT133, tải tài nguyên miễn phí, đăng ký tư vấn. |
| **Học viên (Student)** | Người đã đăng ký / mua khóa học trực tuyến | Theo dõi tiến độ học tập, xem video bài giảng, làm bài tập thực hành, nhận xét & nhận chứng chỉ điện tử. |
| **Quản trị viên (Admin)** | Đội ngũ vận hành đào tạo Bình Vũ | Theo dõi KPI doanh thu/học viên, quản lý khóa học & đề cương, quản lý tin tức/tài nguyên, xử lý danh sách đăng ký tư vấn. |

---

## 3. Phạm vi Tính năng Chi tiết (Theo Điều 4 Hợp đồng)

### Nhóm I — Thành phần Dùng chung & Layout khung (`01-shared-auth/`)

| Mã | Tính năng | Mô tả chuẩn chỉnh theo Điều 4 |
|---|---|---|
| **C01** | **Master Layouts & Khung điều hướng chung** | Header đa cấp, Mega menu danh mục khóa học, thanh tìm kiếm thông minh (smart search), user avatar dropdown, Footer chứa liên kết & chứng nhận đào tạo, Drawer menu mobile. |
| **C02** | **Tiện ích tương tác & Hộp thoại đăng ký tư vấn** | Bộ nút liên hệ nổi (floating buttons): **Zalo, Messenger, Hotline** gọi nhanh; Modal popup form đăng ký tư vấn/nhận tài liệu kèm **kiểm tra dữ liệu realtime**. |
| **C03** | **Cụm màn hình Xác thực tài khoản (Auth Flow)** | Form Đăng nhập, Đăng ký thành viên, tích hợp **Social Login (Google, Facebook)**, **xác thực mã OTP**, **Quên mật khẩu & Thiết lập mật khẩu mới** (hỗ trợ cả modal popup & trang riêng). |

### Nhóm II — Giao diện Khách truy cập (Public Portal — 9 màn hình — `02-public-portal/`)

| STT | Màn hình | Yêu cầu nội dung & Chức năng chi tiết |
|---|---|---|
| **P01** | **Trang chủ (Landing Page)** | Banner giới thiệu tổ chức đào tạo Bình Vũ & Ms. Bình Vũ; 4–5 khóa học nổi bật/giảm giá kèm học phí; Giới thiệu giảng viên chuyên gia; Đánh giá học viên; 3 Tin tức & sự kiện nổi bật; 3 Tài nguyên miễn phí; Hộp đăng ký tư vấn. |
| **P02** | **Giới thiệu tổ chức đào tạo (About Us)** | Lịch sử hình thành; Sứ mệnh — Tầm nhìn; Hồ sơ đội ngũ chuyên gia (11+ cột mốc sự nghiệp của Ms. Bình Vũ từ Kế toán trưởng, CFO tới Giám đốc); Cơ sở vật chất; Chứng nhận đối tác đào tạo (MISA, Easybooks, Hoàng Đức, Song Cát, Báo chí/HTV9). |
| **P03** | **Danh sách Khóa học (Course Catalog)** | Thanh tìm kiếm & bộ lọc đa tiêu chí (theo tên, lĩnh vực/chuyên mục: *Thuế Doanh nghiệp, Thuế Hộ kinh doanh, Thông tư 99/133, BCTC & AI Kế toán*); Card khóa học hiển thị thumbnail, học phí (giá gốc/giảm giá), số sao đánh giá; Phân trang. |
| **P04** | **Chi tiết Khóa học (Course Detail)** | Tóm tắt khóa học, học phí, số bài giảng & bài tập, số học viên đã đăng ký, đối tượng học, thông tin giảng viên, đề cương chủ đề từng buổi học dạng **accordion mở rộng**, nút Đăng ký / Tư vấn ngay. |
| **P05** | **Danh sách Tin tức & Sự kiện** | Tìm kiếm bài viết theo tên & lọc theo chủ đề tin tức/sự kiện đào tạo (Hội thảo MISA, Workshop Ngành Dược/Spa, Báo chí phân tích chính sách thuế 2026); Bài viết tiêu điểm; Lưới danh sách bài viết; Phân trang. |
| **P06** | **Chi tiết Tin tức (Article Detail)** | Bố cục nội dung bài viết chuẩn typography, ảnh bìa, tác giả, ngày đăng, **mục lục bài viết (TOC - Table of Contents)** tự động/sticky, và khối danh sách bài viết liên quan. |
| **P07** | **Danh sách Tài nguyên miễn phí (Free Resources)** | Tìm kiếm tài liệu theo tên & lọc chủ đề tài liệu/ebook/template miễn phí; Hiển thị định dạng tải về (**PDF, Slide, Source Code / Excel Template**); Phân trang. |
| **P08** | **Chi tiết Tài nguyên miễn phí** | Thông tin chi tiết tài liệu, mục lục xem trước, **form thu thập thông tin/email** (validation realtime) để nhận link tải tài nguyên miễn phí. |
| **P09** | **Liên hệ & Đăng ký tư vấn** | Form liên hệ trực tuyến kèm **kiểm tra hợp lệ dữ liệu realtime**, bản đồ vị trí Google Maps (Số nhà 3, Ngõ 31/18m, Đường 18m, Phường Hà Đông, Hà Nội), danh sách kênh liên hệ (Hotline, Email, Zalo, Địa chỉ). |

### Nhóm III — Giao diện Người học (Student Portal / LMS — 3 màn hình — `03-student-portal/`)

| STT | Màn hình | Yêu cầu nội dung & Chức năng chi tiết |
|---|---|---|
| **S01** | **Danh sách Khóa học đang theo học (My Courses)** | Hiển thị danh sách khóa học người học đã đăng ký, thanh tiến trình (**progress bar**) số buổi đã học / tổng số buổi, trạng thái hoàn thành khóa học. |
| **S02** | **Vào học / Chi tiết khóa học (Learning Player)** | Trình phát Video bài giảng + tên video + thời lượng; Danh sách học phần & trạng thái hoàn thành/chưa hoàn thành (**accordion**); Khu vực Bài tập thực hành + điểm đạt được gần nhất; Khối gửi nhận xét đánh giá khóa học (sao + bình luận). |
| **S03** | **Thông tin tài khoản & Hồ sơ cá nhân (Student Profile)** | Thông tin cá nhân học viên, đổi mật khẩu, lịch sử đăng ký khóa học, **chứng chỉ điện tử** hoàn thành khóa học (xem trước & in/tải). |

### Nhóm IV — Giao diện Quản trị Đào tạo (Admin Dashboard — 6 màn hình — `04-admin-dashboard/`)

| STT | Màn hình | Yêu cầu nội dung & Chức năng chi tiết |
|---|---|---|
| **A01** | **Layout khung quản trị & Trang Tổng quan (Admin Overview)** | Sidebar điều hướng dành cho admin, Header Admin (thông báo, avatar), Thẻ thống kê KPI (**Doanh thu, Học viên mới, Tỷ lệ hoàn thành**), Biểu đồ tổng quan doanh thu & học viên. |
| **A02** | **Danh sách Khóa học (Course Management)** | Bảng quản lý khóa học (**datatable** tìm kiếm, lọc theo danh mục/trạng thái), phân trang, nút thao tác bật/tắt kích hoạt (toggle), sửa, xóa khóa học. |
| **A03** | **Thêm / Chỉnh sửa Khóa học & Đề cương buổi học** | Form nhập liệu thông tin khóa học (tên, mô tả, học phí, giảng viên phụ trách, thumbnail), công cụ dựng danh mục chương học và chi tiết đề cương từng buổi học (thêm/xóa/sắp xếp). |
| **A04** | **Theo dõi chi tiết từng Khóa học (Course Analytics)** | Thống kê số người đăng ký & tổng học phí thu được, Bảng danh sách người học & tiến độ hoàn thành khóa học của từng học viên, Danh sách nhận xét đánh giá của người học. |
| **A05** | **Quản lý Tin tức & Tài nguyên (CMS Content)** | Danh sách bài viết tin tức & tài liệu tài nguyên, form thêm mới/chỉnh sửa nội dung bài viết, phân loại chuyên mục và quản lý file đính kèm (PDF/Slide/Excel). |
| **A06** | **Quản lý Danh sách Liên hệ / Đăng ký tư vấn** | Bảng dữ liệu tiếp nhận đăng ký tư vấn từ khách hàng, bộ lọc theo ngày/khóa học quan tâm, trạng thái xử lý (**Chưa xử lý, Đang tư vấn, Đã chốt thành công**). |

---

## 4. Tiêu chí Phi chức năng & Nghiệm thu (Điều 4 & Điều 5)
1. **Giao diện chuyên nghiệp:** Phù hợp với thương hiệu Bình Vũ và lĩnh vực Tư vấn Thuế — Tài chính — Kế toán.
2. **Tối ưu trải nghiệm người dùng:** Dễ sử dụng, thân thiện trên Desktop, Tablet, Mobile; hiệu ứng chuyển động mượt mà (micro-interactions, scroll reveal, glassmorphism nhẹ), không gây rối mắt.
3. **Thuận tiện ghép Backend:** HTML semantic rõ ràng, không CSS inline bừa bãi, tách biệt lớp dữ liệu mẫu (`assets/data.js`), các thành phần lặp lại được đánh dấu comment rõ ràng (`<!-- [BACKEND_SLOT: ...] -->`).
4. **Hoạt động Offline & Zero-build:** Mở trực tiếp qua `file://` hoặc bất kỳ static server nào đều hiển thị đầy đủ font chữ, hình ảnh, biểu đồ và tương tác JS.
