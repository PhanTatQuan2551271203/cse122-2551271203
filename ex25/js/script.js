const menu = document.getElementById("menu");
const nutMenu = document.querySelector(".navbar-toggler");
const nutDong = menu.querySelector(".btn-close");
const thanhDieuHuong = menu.closest(".navbar");
const lienKetMenu = menu.querySelectorAll(".nav-link");

function capNhatTrangThaiMenu() {
    nutMenu.setAttribute("aria-expanded", String(menu.matches(":modal")));
}

menu.addEventListener("toggle", capNhatTrangThaiMenu);
menu.addEventListener("close", capNhatTrangThaiMenu);

lienKetMenu.forEach(function (link) {
    link.addEventListener("click", function () {
        if (menu.matches(":modal")) nutDong.click();
    });
});

// Bootstrap điều khiển Drawer khi module CDN tải thành công.
document.getElementById("bootstrap-js").addEventListener("error", function () {
    const menuNamNgang = () => parseFloat(getComputedStyle(thanhDieuHuong).width) >= 1024;

    nutMenu.addEventListener("click", function () {
        if (!menuNamNgang() && !menu.open) menu.showModal();
    });

    nutDong.addEventListener("click", function () {
        if (menu.matches(":modal")) menu.close();
    });

    new ResizeObserver(function () {
        if (menuNamNgang() && menu.matches(":modal")) menu.close();
    }).observe(thanhDieuHuong);
}, { once: true });
