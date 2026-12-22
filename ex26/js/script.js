// Xử lý biểu mẫu đăng ký CLB.
const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

frmClb.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!frmClb.checkValidity()) {
        ketQua.classList.add("d-none");
        frmClb.reportValidity();
        return;
    }

    c

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
});

// Ẩn thông báo khi người dùng nhập lại.
frmClb.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
});
