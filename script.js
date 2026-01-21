document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.querySelector(".sidebar");
    const openBtn = document.querySelector(".menu-button button");
    const closeBtn = document.querySelector(".sidebar button");

    if (!sidebar) return; // prevents errors on pages without a sidebar

    window.showSidebar = function () {
        sidebar.classList.add("active");
    };

    window.hideSidebar = function () {
        sidebar.classList.remove("active");
    };
});