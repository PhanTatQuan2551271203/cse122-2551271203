# Bài 13 — Đồng hồ số điện tử

Trang đồng hồ số hiển thị giờ hiện tại theo định dạng hh:mm:ss, sử dụng các ảnh chữ số GIF được cung cấp trong đề bài.

## Chạy và sử dụng

1. Mở `index.html` bằng Edge, Chrome hoặc trình duyệt hiện đại. Không cần cài đặt thư viện hay chạy build.
2. Đồng hồ chạy ngay khi mở trang và cập nhật mỗi giây.
3. Giờ và lời chào được lấy theo đồng hồ hệ thống: buổi sáng trước 12 giờ, buổi chiều từ 12 đến trước 18 giờ, buổi tối từ 18 giờ.

## Nội dung thực hiện

- Sáu chữ số dùng `00.gif`–`09.gif`; hai dấu hai chấm dùng `haicham.gif`.
- Dùng Date, setInterval và cập nhật thuộc tính src của ảnh.
- Đồng hồ nền đen; chữ số và lời chào màu đỏ.
- Giao diện responsive, CSS variables và dark mode theo hệ thống.
- Phần văn bản ẩn cung cấp giờ cho công nghệ hỗ trợ.
- JavaScript nạp ngay trước thẻ đóng body.

## Cấu trúc

```text
ex13/
├── index.html
├── README.md
├── css/style.css
├── js/script.js
├── images/
│   ├── 00.gif ... 09.gif
│   └── haicham.gif
└── docs/reference.png
```

## Ảnh tham khảo

Ảnh dưới đây là hình minh hoạ gốc trong đề bài, không phải ảnh chụp trang đang chạy. Các biểu tượng ảnh lỗi có sẵn trong hình minh hoạ gốc; mã nguồn sử dụng các GIF thật trong thư mục images/.

![Hình minh hoạ đề bài 13](docs/reference.png)

## Tác giả

- Họ tên: Phan Tat Quan
- Mã sinh viên: 2551271203
