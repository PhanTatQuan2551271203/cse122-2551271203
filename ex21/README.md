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
├── docs/
│   └── preview.png
├── index.html
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## Giao diện

![Giao diện bài 21](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào thư mục ex21, mở index.html bằng Chrome hoặc Edge phiên bản hiện đại. Nhấn mục menu để chuyển chủ đề. Thu nhỏ cửa sổ để kiểm tra giao diện một cột. Không cần cài đặt thư viện.

## Nguồn tài nguyên

Sử dụng ảnh gốc của thư mục Anh/Bai21 trong bộ tài nguyên thực hành và bố cục theo đề trên LMS.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Kiểm tra 4 vùng Grid Areas, các ảnh quảng cáo và liên kết menu.
- Thu nhỏ màn hình để kiểm tra thứ tự banner, menu, nội dung và quảng cáo.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
