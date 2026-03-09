function hamburgerToggle() {
    var menu = document.getElementById("mobileMenu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}
document.addEventListener("DOMContentLoaded", function () {
    var mobileLinks = document.querySelectorAll(".mobile_menu .mobile_item a");
    var menu = document.getElementById("mobileMenu");
    mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            menu.style.display = "none";
        });
    });
});
