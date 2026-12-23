# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex26/
├── docs/
│   └── preview.png
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
└── README.md
```

## Giao diện

![Giao diện bài 26](docs/preview.png)

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN.
- Thiết kế form trong Card có tiêu đề màu xanh lá, rộng tối đa 720px.
- Bố cục hai cột trên máy tính và một cột trên màn hình nhỏ.
- Sử dụng các trường nhập, danh sách chọn lớp, radio chọn kỹ năng, textarea và checkbox cam kết.
- Kiểm tra các trường bắt buộc bằng HTML5 và JavaScript; loại họ tên/mã sinh viên chỉ chứa khoảng trắng.
- Hiển thị thông báo đăng ký thành công ngay dưới biểu mẫu, không tải lại trang.
- Nút Nhập lại khôi phục các giá trị mặc định và ẩn thông báo.

## Cách chạy

1. Giải nén vào thư mục ex26.
2. Mở index.html bằng trình duyệt hoặc chạy bằng Live Server.
3. Nhập họ tên, mã sinh viên, email, chọn lớp và kỹ năng, đánh dấu cam kết.
4. Bấm Đăng ký ngay để xem kết quả; bấm Nhập lại để đặt lại biểu mẫu.

Cần kết nối Internet để tải Bootstrap CDN. CSS riêng hỗ trợ bố cục cơ bản khi CDN không tải được. Bài tập chỉ mô phỏng đăng ký ở phía trình duyệt, không lưu dữ liệu lên máy chủ.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Gửi form khi bỏ trống, nhập toàn dấu cách hoặc email sai; phải báo lỗi và không hiện thành công.
- Gửi dữ liệu đúng, sửa dữ liệu và bấm Nhập lại; kết quả phải ẩn, giá trị mặc định được khôi phục.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
