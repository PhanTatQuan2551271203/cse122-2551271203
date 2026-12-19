# Bài 16 — Danh sách việc cần làm

**Tác giả:** Phan Tat Quan — **Mã sinh viên:** 2551271203.

## Mục đích

Xây dựng ứng dụng To-do bằng HTML5, CSS3 và JavaScript để thực hành sự kiện biểu mẫu, thao tác DOM, quản lý trạng thái và cập nhật số đếm.

## Yêu cầu và chức năng

- Nhập công việc và thêm vào danh sách mà không tải lại trang.
- Bấm ô đánh dấu hoặc nội dung công việc để đổi trạng thái hoàn thành; việc đã xong được gạch ngang.
- Xoá từng công việc và cập nhật ngay số việc chưa hoàn thành.
- Hiện thông báo khi danh sách trống; có ba công việc mẫu trong lần mở đầu tiên.
- Lưu danh sách trong `localStorage` khi trình duyệt cho phép. Nếu lưu trữ bị chặn hoặc đầy, ứng dụng vẫn chạy trong lần mở hiện tại và hiện thông báo.
- Giao diện responsive, hỗ trợ bàn phím và tự đổi màu theo chế độ sáng/tối của hệ thống.

## Cách chạy

Mở trực tiếp `index.html` bằng Edge, Chrome hoặc Firefox và bật JavaScript. Không cần cài thư viện, chạy máy chủ hay thực hiện bước build. Giữ nguyên các thư mục `css/` và `js/` bên cạnh tệp HTML để đường dẫn tương đối hoạt động.

## Thao tác và kiểm tra dữ liệu

1. Nhập nội dung vào ô **Việc cần làm**, sau đó bấm **Thêm** hoặc nhấn **Enter**. Nội dung được loại bỏ khoảng trắng đầu/cuối; không chấp nhận nội dung rỗng và giới hạn tối đa 200 ký tự.
2. Bấm ô đánh dấu hoặc tên việc để hoàn thành/bỏ hoàn thành. Có thể dùng **Tab** để chọn ô đánh dấu, rồi nhấn **Space**.
3. Bấm **Xoá** ở hàng tương ứng để bỏ việc khỏi danh sách.
4. Theo dõi dòng **Còn N việc chưa hoàn thành** ở cuối danh sách. Khi xoá hết, ứng dụng hiện thông báo danh sách trống.

Nội dung công việc được chèn bằng `textContent`, vì vậy chuỗi có ký tự HTML vẫn được hiển thị như văn bản. Dữ liệu lưu trữ dùng khoá `cse122.ex16.tasks.v1`.

## Cấu trúc tệp

```text
ex16/
├── index.html          # Cấu trúc giao diện và biểu mẫu
├── css/
│   └── style.css       # Bố cục, màu sắc, responsive và chế độ tối
├── js/
│   └── script.js       # Thêm/xoá/đổi trạng thái, đếm và lưu dữ liệu
├── docs/
│   └── reference.png   # Hình minh hoạ được cung cấp trong đề
└── README.md
```

## Hình tham khảo của đề bài

Hình dưới đây là **hình minh hoạ được cung cấp trong đề bài** (`Bai16.png`), dùng để đối chiếu bố cục và màu sắc; đây không phải ảnh chụp kết quả chạy của ứng dụng.

![Hình minh hoạ Bài 16 được cung cấp trong đề bài](docs/reference.png)
