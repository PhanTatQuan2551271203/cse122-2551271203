# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang minh họa cách chuyển đổi giao diện sáng và tối bằng nút gạt. Mặc định trang ở chế độ sáng. Khi nhấn nút, toàn bộ màu nền, chữ, thẻ thông tin và viền chuyển đổi mượt mà.

## Công nghệ sử dụng

- HTML5: thẻ header, main, section, article và button.
- CSS Variables: khai báo bảng màu sáng trong :root, ghi đè bảng màu tối trong body.toi và dùng var() ở các thành phần.
- CSS transition và transform: chuyển màu và trượt nút gạt.
- JavaScript: sử dụng classList.toggle("toi") để thêm hoặc bỏ lớp giao diện tối, cập nhật thông báo và aria-checked.

## Cấu trúc thư mục

```text
ex22/
├── docs/
│   └── preview.png
├── index.html
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Giao diện

![Giao diện bài 22](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào ex22, mở index.html bằng Chrome hoặc Edge, nhấn nút gạt để đổi giao diện. Nhấn lần nữa để trở về chế độ sáng. Không cần thư viện hoặc máy chủ.

Bài không sử dụng ảnh ngoài, thực hiện theo đề Bài 22 trên LMS.

## Bảo trì và kiểm thử

- Chế độ sáng/tối do người dùng chọn bằng nút gạt, không tự ghi đè theo hệ điều hành.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Bấm nút gạt hai lần; kiểm tra .toi, màu nền, chữ và thông báo trạng thái.
- Dùng phím Tab và Space để thao tác nút gạt.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
