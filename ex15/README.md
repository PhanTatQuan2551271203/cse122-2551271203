# Bài 15 — Máy tính bỏ túi đơn giản

**Tác giả:** Phan Tat Quan — **Mã sinh viên:** 2551271203.

## Mục đích

Xây dựng máy tính bỏ túi bằng HTML5, CSS3 và JavaScript để luyện xử lý sự kiện nút bấm, thao tác chuỗi, phân tích biểu thức và cập nhật nội dung DOM.

## Chức năng

- Nhập các chữ số 0–9, số thập phân, dấu ngoặc và các phép cộng, trừ, nhân, chia.
- Hiển thị riêng biểu thức và kết quả; ưu tiên nhân, chia trước cộng, trừ.
- Nút `%` đổi toán hạng thành phần trăm: `50% = 0.5`, `200 × 10% = 20`. Đây là phép chia cho 100, không phải phép chia lấy dư.
- Nút `=` tính kết quả; nút `C` xóa toàn bộ. Có thể dùng kết quả vừa tính để tiếp tục phép tính mới.
- Thông báo rõ lỗi chia cho 0, biểu thức chưa hợp lệ hoặc kết quả vượt giới hạn tính toán.
- Bàn phím lưới 4 cột, giao diện thích ứng màn hình nhỏ, hỗ trợ bàn phím và trạng thái focus rõ ràng.

## Cách chạy

Mở trực tiếp tệp `index.html` bằng trình duyệt hiện đại như Microsoft Edge, Chrome hoặc Firefox. Không cần cài thư viện, không có bước build và không cần kết nối Internet.

## Điều khiển

| Điều khiển | Tác dụng |
| --- | --- |
| Các nút trên màn hình | Nhập số, phép tính, dấu ngoặc và phần trăm |
| Phím `0`–`9`, `+`, `-`, `*`, `/`, `%`, `(`, `)` | Nhập biểu thức |
| Phím `.` hoặc `,` | Nhập dấu thập phân |
| Phím `x` hoặc `X` | Nhập phép nhân |
| `Enter` hoặc `=` | Tính kết quả |
| `Esc`, `Delete` hoặc nút `C` | Xóa toàn bộ |
| `Backspace` | Xóa một ký tự |

Ví dụ: nhập `12 + 8 × 3`, bấm `=` để được `36`; nhập `(12 + 8) × 3` để được `60`.

## Cấu trúc tệp

```text
ex15/
├── index.html          # Cấu trúc trang và bàn phím máy tính
├── css/
│   └── style.css       # Bố cục, bảng màu và responsive
├── js/
│   └── script.js       # Nhập liệu, phân tích biểu thức và cập nhật kết quả
├── docs/
│   └── reference.png   # Hình minh họa gốc của đề bài
└── README.md
```

## Hình minh họa của đề bài

Ảnh dưới đây là **hình minh họa gốc trong tài liệu bài tập**, dùng để tham chiếu giao diện yêu cầu. **Đây không phải ảnh chụp màn hình chương trình đang chạy.**

![Hình minh họa gốc của đề Bài 15](docs/reference.png)
