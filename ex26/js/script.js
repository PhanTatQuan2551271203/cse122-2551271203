// Xử lý biểu mẫu đăng ký CLB.
const frmClb = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");
const hoTenInput = document.getElementById("hoTen");
const maSvInput = document.getElementById("maSv");

function anKetQua() {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
}

function kiemTraKhoangTrang(input, tenTruong) {
    // required xử lý ô rỗng; kiểm tra thêm để loại chuỗi chỉ có dấu cách.
    input.setCustomValidity(
        input.value !== "" && input.value.trim() === ""
            ? tenTruong + " không được chỉ chứa khoảng trắng."
            : ""
    );
}

frmClb.addEventListener("input", function (e) {
    anKetQua();
    if (e.target === hoTenInput) kiemTraKhoangTrang(hoTenInput, "Họ và tên");
    if (e.target === maSvInput) kiemTraKhoangTrang(maSvInput, "Mã sinh viên");
});

frmClb.addEventListener("submit", function (e) {
    e.preventDefault();
    anKetQua();

    kiemTraKhoangTrang(hoTenInput, "Họ và tên");
    kiemTraKhoangTrang(maSvInput, "Mã sinh viên");
    if (!frmClb.checkValidity()) {
        frmClb.reportValidity();
        return;
    }

    const hoTen = hoTenInput.value.trim();
    const maSv = maSvInput.value.trim();
    const lop = document.getElementById("lop").value;
    const kyNang = frmClb.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
});

// Xóa cả thông báo và lỗi tự đặt khi người dùng nhập lại.
frmClb.addEventListener("reset", function () {
    hoTenInput.setCustomValidity("");
    maSvInput.setCustomValidity("");
    anKetQua();
});
