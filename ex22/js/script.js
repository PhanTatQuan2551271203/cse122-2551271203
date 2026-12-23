const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

// Mặc định giao diện sáng; mỗi lần nhấn sẽ thêm hoặc bỏ class .toi.
congGat.addEventListener("click", function () {
    const cheDoToi = document.body.classList.toggle("toi");

    // Cập nhật trạng thái của nút gạt và dòng thông báo.
    congGat.setAttribute("aria-checked", String(cheDoToi));
    trangThai.textContent = cheDoToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
});
