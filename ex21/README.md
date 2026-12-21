# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang Hệ thống bài tập Lập trình Web gồm banner trên cùng, menu dọc bên trái, nội dung chính giữa và cột quảng cáo bên phải.

## Kỹ thuật sử dụng

- HTML5: các thẻ header, nav, main, aside, section.
- CSS Grid Areas: `grid-template-areas` chia bố cục thành banner, menu, main, qc; cột trái 200px và cột phải 160px.
- Flexbox: căn chỉnh logo, tiêu đề, menu con và quảng cáo.
- Media Query: màn hình nhỏ chuyển thành bố cục một cột.
- CSS :target và :has(): cho phép các liên kết menu chuyển nội dung mà không cần JavaScript.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Hướng dẫn chạy

Giải nén vào thư mục ex21, mở index.html bằng Chrome hoặc Edge phiên bản hiện đại. Nhấn mục menu để chuyển chủ đề. Thu nhỏ cửa sổ để kiểm tra giao diện một cột. Không cần cài đặt thư viện.

## Nguồn tài nguyên

Sử dụng ảnh gốc của thư mục Anh/Bai21 trong bộ tài nguyên thực hành và bố cục theo đề trên LMS.
