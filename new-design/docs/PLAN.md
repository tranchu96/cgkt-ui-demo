# PLAN — Kế hoạch Triển khai Dự án (`new-design/`)

**Tham chiếu:** Phụ lục I — Tiến độ Dự án (Hợp đồng `20261201/BV-MR.CHU`, tổng thời lượng: **21 ngày / 5 Giai đoạn**).

---

## Tổng quan Lộ trình 5 Giai đoạn

| Giai đoạn | Hạng mục công việc | Thời lượng (HĐ) | Sản phẩm bàn giao (Deliverables) | Trạng thái |
|---|---|---|---|---|
| **GĐ 1** | Chuẩn bị Framework, Design Tokens, Media Assets & Layout dùng chung + Auth Flow | 2.5 ngày | `tokens.css`, `tokens.html`, `design-system.css`, `data.js`, `app.js`, `media/images/`, `01-shared-auth/` (Master Header/Footer/Floating/Modal + Auth Flow) | 🔄 Đang triển khai |
| **GĐ 2** | Dựng trực tiếp Giao diện Khách truy cập (Public Portal — 9 màn hình) | 5 ngày | `02-public-portal/`: Home, About, Courses, Course Detail, News, News Detail, Resources, Resource Detail, Contact | ⏳ Kế tiếp |
| **GĐ 3** | Dựng trực tiếp Giao diện Người học & LMS (Student Portal — 3 màn hình) | 4 ngày | `03-student-portal/`: My Courses, Learning Player (Video + Quiz + Review), Student Profile & E-Certificate | ⏳ Kế tiếp |
| **GĐ 4** | Dựng trực tiếp Giao diện Quản trị Đào tạo (Admin Dashboard — 6 màn hình) | 4.5 ngày | `04-admin-dashboard/`: Overview (KPI + Charts), Course Manage, Course Editor, Course Analytics, CMS Content, Leads Manage | ⏳ Kế tiếp |
| **GĐ 5** | Tối ưu Responsive đa thiết bị, Kiểm thử & Hoàn thiện Hub `INDEX.html` | 2 ngày | `new-design/INDEX.html`, kiểm thử Desktop/Tablet/Mobile, kiểm tra đường dẫn offline & hướng dẫn ghép Backend | ⏳ Kế tiếp |

---

## Chi tiết Checklist Thực thi

### Giai đoạn 1: Nền tảng Design System, Media & Shared/Auth
- [x] Phân tích Điều 4, Phụ lục I và Profile PDF 80 trang của Ms. Bình Vũ.
- [x] Hoàn thiện tài liệu `PRD.md`, `TECH_ARCHITECTURE.md`, `PLAN.md`.
- [ ] Copy bộ font `Be Vietnam Pro` (`.woff2`) vào `new-design/media/`.
- [ ] Tạo bộ hình ảnh & banner demo chất lượng cao lưu offline trong `new-design/media/images/` (Hero Banner, Chân dung Ms. Bình Vũ, Thumbnail Khóa học, Banner Hội thảo/Tin tức).
- [ ] Xây dựng `tokens/tokens.css` & `tokens/tokens.html` (Brand Bình Vũ Forest Green + Navy).
- [ ] Xây dựng `assets/design-system.css`, `assets/data.js`, `assets/app.js`.
- [ ] Xây dựng `01-shared-auth/layout-components.html` & `01-shared-auth/auth-flow.html`.

### Giai đoạn 2: Public Portal (9 màn hình)
- [ ] `home.html`: Hero ấn tượng + Trust Bar (23+ năm, MISA, HTV9...) + 5 Khóa học nổi bật + Giới thiệu Giảng viên + Đánh giá học viên + 3 Tin tức + 3 Tài nguyên + Form tư vấn.
- [ ] `about.html`: Lịch sử hình thành, Sứ mệnh/Tầm nhìn, Timeline 11+ cột mốc sự nghiệp Ms. Bình Vũ, Cơ sở vật chất, Chứng nhận đối tác & Báo chí.
- [ ] `courses.html` & `course-detail.html`: Bộ lọc đa tiêu chí + Đề cương accordion từng buổi học.
- [ ] `news.html` & `news-detail.html`: Tin tức/Hội thảo thực tế từ Profile + Mục lục TOC sticky.
- [ ] `resources.html` & `resource-detail.html`: Ebook/Template PDF, Slide, Excel + Form nhận link tải.
- [ ] `contact.html`: Form validation realtime + Bản đồ Google Maps Hà Đông + Kênh liên hệ.

### Giai đoạn 3: Student Portal / LMS (3 màn hình)
- [ ] `my-courses.html`: Danh sách khóa học đã đăng ký, progress bar số buổi, filter trạng thái.
- [ ] `learning-player.html`: Video Player mô phỏng, Accordion chương/bài học + tick hoàn thành, Bài tập thực hành + điểm gần nhất, Khối đánh giá sao & nhận xét.
- [ ] `profile.html`: Thông tin cá nhân, Đổi mật khẩu, Lịch sử đăng ký, Chứng chỉ điện tử (kèm nút In/Lưu PDF).

### Giai đoạn 4: Admin Dashboard (6 màn hình)
- [ ] `overview.html`: Admin Sidebar + Topbar, Thẻ KPI (Doanh thu, Học viên mới, Tỷ lệ hoàn thành), Biểu đồ SVG Doanh thu & Học viên.
- [ ] `courses-manage.html`: Datatable tìm kiếm, lọc danh mục/trạng thái, toggle kích hoạt, sửa/xóa.
- [ ] `course-editor.html`: Form thông tin khóa học + Công cụ dựng chương học & đề cương từng buổi.
- [ ] `course-analytics.html`: Thống kê đăng ký/doanh thu từng khóa, Bảng tiến độ học viên, Danh sách đánh giá.
- [ ] `cms-content.html`: Quản lý Tin tức & Tài nguyên, Form thêm/sửa + File đính kèm.
- [ ] `leads-manage.html`: Danh sách đăng ký tư vấn, Lọc ngày/khóa học, Cập nhật trạng thái (*Chưa xử lý / Đang tư vấn / Đã chốt*).

### Giai đoạn 5: Hub & Kiểm thử Bàn giao
- [ ] Xây dựng `new-design/INDEX.html` (Hub trung tâm trực quan, tìm kiếm nhanh màn hình, chuyển Light/Dark, checklist Điều 4).
- [ ] Kiểm thử toàn bộ liên kết nội bộ, responsive (Desktop 1440px, Tablet 768px, Mobile 375px), kiểm tra không lỗi console/ảnh.
