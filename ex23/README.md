# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang thư viện ảnh gồm sáu danh thắng Việt Nam. Ảnh được sắp xếp theo lưới ba cột, có tên địa danh ở đáy ảnh và hiệu ứng phóng to khi rê chuột.

## Kỹ thuật sử dụng

- HTML5: dùng figure, img và figcaption để trình bày ảnh cùng chú thích.
- CSS Grid: ba cột với khoảng cách 16px.
- Ảnh cao 180px, object-fit: cover, bo góc 12px và bóng đổ mềm.
- Overflow hidden giữ ảnh không tràn khỏi khung.
- Transform scale(1.12) và transition 0.4s tạo hiệu ứng hover zoom mượt.
- Position absolute và linear-gradient tạo lớp phủ chú thích.
- Media query: tự động chuyển sang hai cột hoặc một cột trên màn hình nhỏ.

## Cấu trúc thư mục

```text
ex23/
├── docs/
│   └── preview.png
├── index.html
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Giao diện

![Giao diện bài 23](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào thư mục ex23 rồi mở index.html bằng Chrome hoặc Edge. Rê chuột lên từng ảnh để xem hiệu ứng. Có thể dùng phím Tab để chọn ảnh bằng bàn phím.

Bài này chỉ sử dụng HTML và CSS, không cần JavaScript.

## Nguồn tài nguyên

Sáu ảnh được lấy từ bộ tài nguyên thực hành Anh/Bai23 và bố cục theo mẫu trên LMS.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Rê chuột hoặc Tab vào từng ảnh; kiểm tra scale 1.12 và lớp phủ không tràn khung.
- Thu nhỏ màn hình để kiểm tra lưới 3/2/1 cột.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
