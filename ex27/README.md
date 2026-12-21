# Bài 27 – Trang sản phẩm du lịch với Card, Dialog & Accordion

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN.
- Lưới ba Card giới thiệu Sơn Đoòng, đồng bằng sông Cửu Long và động Phong Nha.
- Ảnh cao 175px, thẻ cao bằng nhau và nút Chi tiết nằm cuối thẻ.
- Bố cục 1 cột trên điện thoại, 2 cột từ 576px và 3 cột từ 1024px.
- Dialog dùng thẻ HTML `dialog` hiển thị tiêu đề và thông tin địa danh tương ứng.
- Accordion dùng `details` và `summary`, chỉ mở một mục tại một thời điểm.
- JavaScript dạng module đặt trong index.html theo đề, không tạo thư mục js riêng.

## Cách chạy

1. Giải nén vào thư mục ex27.
2. Mở index.html bằng trình duyệt hoặc Live Server.
3. Bấm Chi tiết để xem thông tin và Đóng hoặc Esc để thoát.
4. Bấm các mục Accordion để xem nội dung.

Ảnh sử dụng từ bộ tài nguyên thực hành Anh/Bai27 do lớp cung cấp.
Các thông tin lịch trình và chi phí là nội dung minh họa cho bài tập, không phải báo giá thực tế.
Cần Internet để tải Bootstrap CDN; CSS riêng và các thành phần HTML gốc hỗ trợ hoạt động cơ bản nếu CDN chưa tải.
