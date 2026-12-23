# Bài 27 – Trang sản phẩm du lịch với Card, Dialog & Accordion

- Sinh viên: Phan Tất Quân
- Mã sinh viên: 2551271203

## Cấu trúc thư mục

```text
ex27/
├── docs/
│   └── preview.png
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
└── README.md
```

## Giao diện

![Giao diện bài 27](docs/preview.png)

## Nội dung thực hiện

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) qua CDN.
- Lưới ba Card giới thiệu Sơn Đoòng, đồng bằng sông Cửu Long và động Phong Nha.
- Ảnh cao 175px, thẻ cao bằng nhau và nút Chi tiết nằm cuối thẻ.
- Bố cục 1 cột trên điện thoại, 2 cột từ 576px và 3 cột từ 1024px.
- Dialog dùng thẻ HTML `dialog` hiển thị tiêu đề và thông tin địa danh tương ứng.
- Accordion dùng `details` và `summary`, chỉ mở một mục tại một thời điểm.
- JavaScript dạng module đặt trong index.html theo đề; fallback dialog chỉ chạy khi module CDN tải lỗi, không tạo thư mục js riêng.

## Cách chạy

1. Giải nén vào thư mục ex27.
2. Mở index.html bằng trình duyệt hoặc Live Server.
3. Bấm Chi tiết để xem thông tin và Đóng hoặc Esc để thoát.
4. Bấm các mục Accordion để xem nội dung.

Ảnh sử dụng từ bộ tài nguyên thực hành Anh/Bai27 do lớp cung cấp. Mức giá trong hộp thoại là dữ liệu minh họa, gồm mức giá giả định cho Sơn Đoòng.
Các thông tin lịch trình và chi phí là nội dung minh họa cho bài tập, không phải báo giá thực tế.
Cần Internet để tải Bootstrap CDN; CSS riêng và các thành phần HTML gốc hỗ trợ hoạt động cơ bản nếu CDN chưa tải.

## Bảo trì và kiểm thử

- Bảng màu dùng CSS Variables; giữ màu giao diện theo đề khi hệ điều hành đổi chế độ.
- Có tệp .gitignore để bỏ qua tệp tạm của editor và hệ điều hành.
- Ảnh khai báo alt mô tả và kích thước nội tại width/height; CSS vẫn duy trì kích thước hiển thị theo đề.

Các trường hợp nên kiểm tra khi chạy bài bằng trình duyệt:

- Mở từng nút Chi tiết, đối chiếu nội dung, sau đó đóng bằng nút và Esc.
- Mở hai mục Accordion lần lượt; kiểm tra chỉ một mục mở. Kiểm tra khi CDN thành công/thất bại.

## Liên hệ

- GitHub: https://github.com/PhanTatQuan2551271203

## Chạy qua máy chủ cục bộ (tùy chọn)

Mở Terminal trong thư mục bài, chạy `python -m http.server 5500`, sau đó mở http://localhost:5500/ trong trình duyệt. Có thể mở trực tiếp index.html nếu không dùng máy chủ.
