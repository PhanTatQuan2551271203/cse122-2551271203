# Bài 29 – Bảng dữ liệu sinh viên & Phân trang

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── css/
│   └── style.css
└── README.md
```

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN.
- Bảng kết quả học tập gồm 6 cột và 5 dòng dữ liệu theo đề.
- Đầu bảng nền tối, dòng xen kẽ màu và hiệu ứng khi rê chuột.
- Badge học kỳ màu xanh dương; trạng thái Đạt màu xanh lá, Thi lại màu vàng.
- Bảng responsive, cuộn ngang trên màn hình nhỏ.
- Thanh phân trang gồm Trước, 1, 2, 3, Sau; thay đổi lớp active khi chọn và vô hiệu hóa nút ở đầu/cuối.
- JavaScript dạng module đặt trực tiếp trong index.html theo đề, không cần thư mục js riêng.

## Cách chạy

1. Giải nén vào thư mục ex29.
2. Mở index.html trong trình duyệt hoặc dùng Live Server.
3. Xem bảng, rê chuột qua các dòng và bấm nút phân trang.

Đề bài chỉ cung cấp 5 sinh viên mẫu, nên chức năng phân trang minh họa việc thay đổi trang được chọn, không tự thêm dữ liệu ở trang 2 và 3.
CSS riêng hỗ trợ bố cục cơ bản nếu Bootstrap CDN không tải được.
