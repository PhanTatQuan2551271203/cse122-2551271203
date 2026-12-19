# Bài 17 — Kiểm tra biểu mẫu bằng JavaScript

**Tác giả:** Phan Tat Quan — **Mã sinh viên:** 2551271203.

## Mục đích

Tạo biểu mẫu đăng ký tài khoản và kiểm tra dữ liệu bằng JavaScript để thực hành sự kiện, biểu thức chính quy và thông báo lỗi tại từng trường.

## Yêu cầu và chức năng

- Biểu mẫu gồm **Họ và tên**, **Email**, **Mật khẩu** và **Xác nhận mật khẩu**.
- Kiểm tra đầy đủ dữ liệu khi bấm **Đăng ký**; đưa con trỏ tới ô sai đầu tiên.
- Hiện thông báo lỗi màu đỏ ngay dưới ô sai, viền đỏ cho ô không hợp lệ và viền xanh kèm dấu ✓ cho ô hợp lệ.
- Kiểm tra khi rời ô và cập nhật lại sau khi sửa ô đã tương tác. Sửa mật khẩu sẽ kiểm tra lại ô xác nhận đã tương tác.
- Chặn gửi biểu mẫu bằng `event.preventDefault()`; dữ liệu hợp lệ sẽ hiện thông báo thành công tại trang.
- Giao diện responsive, hỗ trợ bàn phím và màu sáng/tối theo hệ thống.

## Cách chạy

Mở trực tiếp `index.html` bằng Edge, Chrome hoặc Firefox và bật JavaScript. Không cần cài thư viện, chạy máy chủ hay thực hiện bước build. Giữ nguyên các thư mục `css/` và `js/` để các tệp được nạp qua đường dẫn tương đối.

## Thao tác và quy tắc kiểm tra

| Trường | Điều kiện hợp lệ |
| --- | --- |
| Họ và tên | Không được rỗng sau khi loại bỏ khoảng trắng đầu/cuối. |
| Email | Không rỗng; đúng mẫu gồm tên hộp thư, một dấu `@` và tên miền có phần mở rộng, ví dụ `an@example.com`. |
| Mật khẩu | Không rỗng và có ít nhất 6 ký tự. |
| Xác nhận mật khẩu | Không rỗng và giống chính xác mật khẩu đã nhập. |

Nhập dữ liệu rồi bấm **Đăng ký** hoặc nhấn **Enter** trong biểu mẫu. Dùng **Tab** để chuyển giữa các trường. Nếu có lỗi, sửa các ô có viền đỏ rồi thử lại. Khi tất cả hợp lệ, trang hiện thông báo kiểm tra thành công.

Đây là bài thực hành kiểm tra phía trình duyệt: ứng dụng không tạo tài khoản trên máy chủ, không gửi dữ liệu ra ngoài và không lưu mật khẩu.

## Cấu trúc tệp

```text
ex17/
├── index.html          # Biểu mẫu, nhãn và vùng thông báo từng trường
├── css/
│   └── style.css       # Trạng thái lỗi/hợp lệ, responsive và chế độ tối
├── js/
│   └── script.js       # Kiểm tra dữ liệu và xử lý sự kiện biểu mẫu
├── docs/
│   └── reference.png   # Hình minh hoạ được cung cấp trong đề
└── README.md
```

## Hình tham khảo của đề bài

Hình dưới đây là **hình minh hoạ được cung cấp trong đề bài** (`Bai17.png`), dùng để đối chiếu cách trình bày; đây không phải ảnh chụp kết quả chạy của ứng dụng.

![Hình minh hoạ Bài 17 được cung cấp trong đề bài](docs/reference.png)
