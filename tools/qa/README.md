# Kiểm tra các bài CSE122 bằng Chrome hoặc Edge

Các tình huống kiểm tra nằm trong `docs/checks.json` của từng bài. Trình chạy mở từng trang qua một máy chủ cục bộ và báo số kiểm tra đạt. Bài 25–30 cần kết nối tới CDN Bootstrap.

Cài Playwright Core bằng `npm install --prefix tools/qa`. Đặt biến môi trường `CSE122_CHROME_PATH` thành đường dẫn chương trình Chrome hoặc Edge. Chạy `npm --prefix tools/qa test` ở gốc repo để kiểm tra toàn bộ. Thêm `-- ex25` để chỉ kiểm tra bài 25.
