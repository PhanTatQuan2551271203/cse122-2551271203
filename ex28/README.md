# Bài 28 – Trình chiếu ảnh Carousel & Tabs

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex28/
├── docs/
│   └── preview.png
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── .gitignore
└── README.md
```

## Giao diện

![Giao diện bài 28](docs/preview.png)

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN, JavaScript Bootstrap dạng module.
- Tiêu đề Khám phá điểm đến, vùng nội dung rộng tối đa 900px.
- Carousel có 3 slide ảnh cao 360px, chú thích nền đen mờ, nút Trước/Tiếp, chỉ mục và tự chạy.
- Thanh Nav Pills gồm Giới thiệu, Lịch trình, Chi phí; nội dung chuyển tương ứng.
- Giao diện responsive, hỗ trợ hiển thị tiếng Việt UTF-8.
- Tệp `css/style.css` định kiểu giao diện và bố cục khi thiếu Bootstrap CSS. JS dự phòng nằm trong `index.html` và chỉ chạy khi module CDN tải lỗi. Mã này đồng bộ ảnh với chỉ mục và tạm dừng tự phát khi rê chuột, đưa tiêu điểm vào carousel hoặc bật giảm chuyển động.

## Cách chạy

1. Giải nén vào ex28.
2. Mở index.html trong trình duyệt hoặc dùng Live Server.
3. Bấm nút Trước/Tiếp hoặc chấm chỉ mục để chuyển slide.
4. Chọn từng tab để xem nội dung tương ứng.

Ảnh lấy từ thư mục Anh/Bai28 của bộ tài nguyên lớp cung cấp.
Thông tin lịch trình và chi phí chỉ dùng minh họa theo đề bài.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Chuyển slide bằng Trước/Tiếp và chỉ mục, thử cuộn ngang và tự chạy.
- Đổi 3 tab, thử phím mũi tên ở dự phòng; kiểm tra đồng bộ slide và trạng thái khi CDN tải lỗi.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
