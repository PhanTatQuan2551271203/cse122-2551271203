# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang web trình diễn ảnh hoa hồng và dòng chữ "Special For You" ánh kim trên nền tối. Người dùng có thể chọn 13 hiệu ứng khác nhau; mặc định là Gray.

## Công nghệ sử dụng

- HTML5: ảnh, nút bấm và bộ lọc SVG nội tuyến.
- CSS3: filter, transform, opacity, mask-image, transition và gradient chữ.
- SVG: feTurbulence và feDisplacementMap tạo hiệu ứng Wave.
- JavaScript: xử lý sự kiện click, thay đổi lớp CSS của ảnh, tô xanh nút đang chọn và cập nhật aria-pressed.

## Các hiệu ứng

| Nút | Kỹ thuật |
| --- | --- |
| Gray | grayscale(1) |
| Xray | grayscale(1) invert(1) |
| Invert | invert(1) |
| FlipH | scaleX(-1) |
| FlipV | scaleY(-1) |
| Glow | drop-shadow phát sáng màu vàng |
| Shadow | bóng đổ nhỏ |
| Bold Shadow | bóng đổ đậm hai lớp |
| DropShadow | bóng đổ mềm |
| Blur | blur(3px) |
| Wave | SVG filter id song |
| Mask | mask-image dạng gradient |
| Alpha | opacity: 0.4 |

## Cấu trúc thư mục

```text
ex20/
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
    └── hoahong.gif
```

## Giao diện

![Giao diện bài 20](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào thư mục ex20, mở index.html bằng Chrome hoặc Edge. Nhấn từng nút để xem ảnh thay đổi. Không cần cài đặt thư viện.

## Nguồn tài nguyên

Ảnh hoa hồng từ bộ tài nguyên Anh/Bai20/hoahong.gif và giao diện dựa trên đề Bài 20 trên LMS.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ nền tối theo đúng đặc tả.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Kiểm tra mặc định Gray và lần lượt bấm 13 nút; mỗi lần chỉ một nút có trạng thái được chọn.
- Kiểm tra FlipH, FlipV, Wave, Mask và Alpha; dùng Tab/Enter để chọn bằng bàn phím.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
