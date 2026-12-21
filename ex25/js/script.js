// Dự phòng menu Drawer theo chuẩn dialog khi CDN không tải được.
const menu = document.getElementById("menu");
const nutMenu = document.querySelector(".navbar-toggler");
const nutDong = menu.querySelector(".btn-close");
const manHinhRong = window.matchMedia("(min-width: 1024px)");

function capNhatMenu() {
    if (manHinhRong.matches) {
        if (menu.matches(":modal")) menu.close();
        if (!menu.open) menu.show();
        nutMenu.setAttribute("aria-expanded", "false");
    } else {
        if (menu.open) menu.close();
        nutMenu.setAttribute("aria-expanded", "false");
    }
}

nutMenu.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    if (!manHinhRong.matches && !menu.open) {
        menu.showModal();
        nutMenu.setAttribute("aria-expanded", "true");
    }
});

nutDong.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    if (menu.open && !manHinhRong.matches) menu.close();
});

menu.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        if (!manHinhRong.matches && menu.open) menu.close();
    });
});

menu.addEventListener("close", function () {
    nutMenu.setAttribute("aria-expanded", "false");
});

manHinhRong.addEventListener("change", capNhatMenu);
capNhatMenu();
