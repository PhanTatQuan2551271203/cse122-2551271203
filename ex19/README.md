# Bài 19 – Mũi Né – Huyền bí và quyến rũ

- Môn học: Phát triển ứng dụng Web cơ bản (CSE122)
- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Giới thiệu

Trang web giới thiệu vẻ đẹp của đồi cát Mũi Né, Phan Thiết và bờ biển Hòn Rơm theo mẫu Bài 19 trên LMS.

## Kỹ thuật sử dụng

- HTML5: các thẻ `main`, `figure`, `article`, `h1`, `p` và `strong`.
- CSS Grid: bố cục hai cột với cột ảnh rộng 300px và cột nội dung linh hoạt.
- CSS `border-radius`, `box-shadow`, `text-shadow` và viền nét đứt màu cam.
- Tô đậm và tô đỏ các từ khóa Phan Thiết, Hòn Rơm.
- Media query: chuyển sang bố cục một cột trên màn hình nhỏ.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── .gitignore
├── README.md
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## Hướng dẫn chạy

Giải nén các tệp vào thư mục ex19. Mở `index.html` trong Chrome hoặc Edge.
Trang sử dụng mã hóa UTF-8 và phông Times New Roman hỗ trợ tiếng Việt.
Không cần cài đặt thư viện hoặc máy chủ.

## Nguồn tài nguyên

Nội dung dựa trên đề và mẫu Bài 19 trên LMS. Ảnh từ bộ tài nguyên thực hành Anh/Bai19/muine.jpg.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; hỗ trợ giao diện tối theo cài đặt hệ thống.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Mở trang, kiểm tra ảnh ở trái và bài viết ở phải; ở màn hình nhỏ, ảnh và nội dung xếp một cột.
- Đối chiếu màu, cỡ chữ, viền nét đứt và nội dung hai đoạn với đề.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
