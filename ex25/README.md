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
- JavaScript riêng điều khiển dialog menu dự phòng chỉ khi module Bootstrap tải lỗi.

## Cấu trúc thư mục

```text
ex25/
├── docs/
│   └── preview.png
├── index.html
├── .gitignore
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

## Giao diện

![Giao diện bài 25](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào thư mục ex25, mở index.html bằng Chrome hoặc Edge hiện đại. Có internet để nạp CDN Bootstrap. Nếu CDN không tải được, CSS và JavaScript dự phòng vẫn cung cấp bố cục và menu co giãn.

Thu nhỏ cửa sổ để kiểm tra nút hamburger. Nút Xem thêm mở phần giới thiệu địa danh ngay trên trang.

## Nguồn tài nguyên

Ba ảnh gốc thuộc thư mục Anh/Bai25 và giao diện theo đề Bài 25 mới trên LMS.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Kiểm tra 3 thẻ điểm đến, liên kết Xem thêm, menu Drawer ở màn hình nhỏ.
- Kiểm tra khi có và khi mất Internet. Lưới CSS riêng chạy khi CDN CSS tải lỗi, còn JS dự phòng chạy khi module tải lỗi.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
