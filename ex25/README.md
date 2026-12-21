# Bài 25 – Trang du lịch với Navbar & Grid

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang CSE.TLU Travel giới thiệu ba điểm đến: Vịnh Hạ Long, Thác Bản Giốc và đỉnh Fansipan. Giao diện gồm navbar, hero, lưới 3 thẻ đồng chiều cao và footer.

## Công nghệ sử dụng

- Bootstrap 6 (6.0.0-alpha.2): nạp CSS và JavaScript dạng module qua CDN đúng đường dẫn đề LMS.
- Navbar dùng lg:navbar-expand và Drawer ở màn hình nhỏ.
- Lưới 12 cột với row g-7 và md:col-4.
- Card dùng h-100, shadow-sm và nút btn-outline theme-primary.
- CSS riêng đặt ảnh cao 180px và bổ sung giao diện dự phòng khi CDN không tải được.
- JavaScript riêng điều khiển dialog menu dự phòng.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Hướng dẫn chạy

Giải nén vào thư mục ex25, mở index.html bằng Chrome hoặc Edge hiện đại. Có internet để nạp CDN Bootstrap. Nếu CDN không tải được, CSS và JavaScript dự phòng vẫn cung cấp bố cục và menu co giãn.

Thu nhỏ cửa sổ để kiểm tra nút hamburger. Nút Xem thêm mở phần giới thiệu địa danh ngay trên trang.

## Nguồn tài nguyên

Ba ảnh gốc thuộc thư mục Anh/Bai25 và giao diện theo đề Bài 25 mới trên LMS.
