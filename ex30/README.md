# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex30/
├── docs/
│   └── preview.png
├── index.html
├── css/
│   └── style.css
├── .gitignore
└── README.md
```

## Giao diện

![Giao diện bài 30](docs/preview.png)

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN.
- Dashboard toàn màn hình, sidebar màu tối rộng 230px trên máy tính.
- Menu quản trị gồm Tổng quan, Sinh viên, Bài tập, Báo cáo.
- Bốn thẻ thống kê: 128 sinh viên, 96 đã nộp, 32 chưa nộp, điểm trung bình 7.8.
- Thanh Progress cao 6px với các tỷ lệ 80%, 75%, 25%, 78%.
- Danh sách tiến độ bốn chương với Badge màu tương ứng.
- Responsive: 4 thẻ từ 768px trở lên, 1 thẻ mỗi hàng trên điện thoại; sidebar chuyển lên trên.
- Hỗ trợ tiếng Việt UTF-8 và CSS dự phòng nếu CDN không tải được.

## Cách chạy

1. Giải nén vào thư mục ex30.
2. Mở index.html trong trình duyệt hoặc dùng Live Server.
3. Thu nhỏ cửa sổ để kiểm tra bố cục responsive.

Đây là giao diện quản trị mẫu với dữ liệu tĩnh theo đề. Nút Thêm bài tập chỉ minh họa giao diện, không thực hiện thao tác tạo bài tập hay kết nối máy chủ. Không sử dụng ảnh ngoài hoặc tệp JavaScript riêng.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Kiểm tra 4 chỉ số 128, 96, 32, 7.8; thanh tiến độ 80%, 75%, 25%, 78% cao 6px.
- Kiểm tra 4 tiến độ theo chương và bố cục sidebar trên điện thoại. Nút Thêm bài tập chỉ là minh họa.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
