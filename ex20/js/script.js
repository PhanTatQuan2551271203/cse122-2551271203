const anhHoa = document.getElementById("hoa-hong");
const cacNut = document.querySelectorAll(".thanh-nut button");

// Đổi lớp CSS ảnh và đánh dấu nút đang được chọn.
function chonHieuUng(nut) {
    const hieuUng = nut.dataset.effect;
    anhHoa.className = "anh-hoa " + hieuUng;

    cacNut.forEach(function (muc) {
        const dangChon = muc === nut;
        muc.classList.toggle("active", dangChon);
        muc.setAttribute("aria-pressed", String(dangChon));
    });
}

// Lắng nghe sự kiện click trên tất cả 13 nút.
cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        chonHieuUng(nut);
    });
});

// Hiệu ứng mặc định là Gray.
chonHieuUng(cacNut[0]);
