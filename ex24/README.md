# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang Bảng giá khoá học gồm ba gói Starter, Pro và Team. Gói Pro được làm nổi bật ở giữa bằng viền màu chàm, bóng đổ và hiệu ứng nâng cao.

Nội dung gói Pro ghi Bootstrap 6 theo đề Bài 24 đã cập nhật trên LMS. Trang web chỉ sử dụng CSS thuần, không nạp Bootstrap.

## Kỹ thuật sử dụng

- HTML5: các thẻ section, article, ul, li và button.
- CSS Grid: bố cục ba cột với repeat(3, 1fr).
- Flexbox: các thẻ cao bằng nhau và danh sách quyền lợi flex: 1 để nút nằm ở đáy.
- Transform translateY(-10px), border-radius, box-shadow và transition.
- Media query: màn hình rộng không quá 768px chuyển về một cột và bỏ hiệu ứng nâng của Pro.
- Popover HTML: các nút mở thông báo lựa chọn gói minh họa, không đăng ký hoặc thanh toán thực tế.

## Cấu trúc thư mục

```text
ex24/
├── docs/
│   └── preview.png
├── index.html
├── .gitignore
├── README.md
└── css/
    └── style.css
```

## Giao diện

![Giao diện bài 24](docs/preview.png)

## Hướng dẫn chạy

Giải nén vào thư mục ex24 và mở index.html bằng Chrome hoặc Edge hiện đại. Rê chuột lên thẻ để xem hiệu ứng, bấm nút để xem thông báo lựa chọn gói. Không cần cài đặt thư viện hay máy chủ.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Kiểm tra gói Pro nổi bật, ghi Bootstrap 6, cả ba nút thẳng hàng ở đáy.
- Ở chiều rộng tối đa 768px, lưới còn một cột và không nâng gói Pro.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
