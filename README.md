# Đại số tuyến tính (Linear Algebra) — GitHub Pages / Jekyll

Dự án website học liệu độc lập cho học phần **Đại số tuyến tính (MATa71312)**, xây dựng trên nền tảng Jekyll tương thích GitHub Pages.

## Hướng dẫn nhanh

1. **Chỉnh sửa thông tin học phần:** Cập nhật `_config.yml` và `about.md`.
2. **Thêm chương mới:**
   - Tạo thư mục `_linear_algebra/chapter-06/` và các tệp `lesson-01.md`, ...
   - Khai báo chương mới trong `_data/chapters.yml`.
3. **Thêm bài học mới:**
   - Tạo tệp Markdown mới trong `_linear_algebra/chapter-XX/lesson-YY.md` với frontmatter `title`, `chapter_id`, `chapter_title`.
   - Thêm mục tương ứng vào `lessons:` của chương trong `_data/chapters.yml`.
4. **Triển khai GitHub Pages:**
   - Đẩy toàn bộ thư mục lên repository GitHub.
   - Vào **Settings → Pages**, chọn **Build and deployment → Source: GitHub Actions** (hoặc **Deploy from a branch** nếu dùng cấu hình phù hợp).
