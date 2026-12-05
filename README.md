# Melody – Nghỉ dưỡng, Trải nghiệm & Chăm sóc Sức khỏe

Landing page chính thức (song ngữ Việt `/` và Anh `/en/`) triển khai theo **Đặc tả Xây dựng Landing Page Melody**.

## 1. Cấu trúc mã nguồn
- `index.html` — Bản Tiếng Việt (`/`)
- `en/index.html` — Bản Tiếng Anh (`/en/`)
- `styles.css` — Design System Mobile-first (Emerald Teal + Champagne Gold, 2 họ font: `Playfair Display` & `Be Vietnam Pro`)
- `app.js` — Render dữ liệu động, bộ lọc phòng, gallery/video inline, form validation, lightbox & 13 sự kiện tracking
- `data/config.js` — Biến cấu hình Mục 18 (`HOTLINE`, `ZALO_URL`, `ADDRESS`, `GOOGLE_MAPS_URL`, `EMAIL`, `FACEBOOK_URL`, `FORM_DESTINATION`, `GA4_ID`, `META_PIXEL_ID`)
- `data/content-vi.js` & `data/content-en.js` — Toàn bộ nội dung cấu trúc tách rời khỏi HTML
- `media/01_Brand` → `13_Contact_Maps` — Cấu trúc thư mục media chuẩn theo Mục 14
- `sitemap.xml`, `robots.txt` — SEO kỹ thuật

## 2. Hướng dẫn cập nhật nội dung & cấu hình trước Production
1. Mở `data/config.js` và điền đầy đủ các giá trị thật (Mục 18): `DOMAIN`, `FACEBOOK_URL`, `ADDRESS`, `GOOGLE_MAPS_URL`, `HOTLINE_DISPLAY`, `HOTLINE_TEL`, `ZALO_URL`, `EMAIL`, `FORM_DESTINATION`, `GA4_ID`, `META_PIXEL_ID`.
2. Cập nhật ảnh chụp thật theo đúng thư mục `media/01_Brand` ... `media/13_Contact_Maps`, sau đó cập nhật đường dẫn trong `data/content-vi.js` và `data/content-en.js`.
3. Chạy preview cục bộ:
   ```bash
   python -m http.server 4173
   ```
4. Sau khi chủ dự án duyệt preview và thay sạch `[PLACEHOLDER]`, deploy lên GitHub Pages:
   ```bash
   git add .
   git commit -m "Release Melody Ecosystem VI/EN landing page"
   git push origin main
   ```

## 3. Danh sách Placeholder / Asset còn thiếu cần thay trước Production
- `[HOTLINE]`, `[ZALO_URL]`, `[EMAIL]`, `[FACEBOOK_URL]`, `[ADDRESS]`, `[GOOGLE_MAPS_URL]`, `[DOMAIN]`, `[FORM_DESTINATION]`
- `[GA4_ID]`, `[META_PIXEL_ID]`
- Video ngang hoặc ảnh toàn cảnh 16:9 độ phân giải cao cho Hero (hiện dùng tạm `assets/images/image4.jpeg`)
- 5–10 ảnh chụp thật riêng cho từng hạng phòng + diện tích (`m²`) & loại giường từng hạng
- Lịch trình chi tiết gói Chăm sóc Thân Tâm 5 ngày 4 đêm & hồ sơ người phụ trách chuyên môn (nếu công bố)
- Cảm nhận khách hàng thật (tên, nhận xét, ảnh/video được phép dùng)
- Chính sách đặt cọc / đổi ngày / hủy phòng chính thức & câu trả lời xác nhận cho các mục FAQ đánh dấu `[PLACEHOLDER]`
