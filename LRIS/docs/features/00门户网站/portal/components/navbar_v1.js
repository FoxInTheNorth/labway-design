/* ========== 导航栏交互逻辑 ========== */
(function () {
    "use strict";

    /**
     * 根据当前页面 URL 高亮对应的一级菜单
     */
    function highlightCurrentPage() {
        var path = window.location.pathname.toLowerCase();
        var menuItems = document.querySelectorAll(".navbar-menu-item");

        menuItems.forEach(function (item) {
            item.classList.remove("active");
            var link = item.querySelector(".navbar-menu-link");
            if (!link) return;
            var href = link.getAttribute("href");
            if (!href) return;

            // 匹配页面目录名
            if (path.indexOf("/index/") !== -1 && href.indexOf("/index/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/about/") !== -1 && href.indexOf("/about/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/research/") !== -1 && href.indexOf("/research/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/centers/") !== -1 && href.indexOf("/centers/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/news/") !== -1 && href.indexOf("/news/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/resources/") !== -1 && href.indexOf("/resources/") !== -1) {
                item.classList.add("active");
            } else if (path.indexOf("/systems/") !== -1 && href.indexOf("/systems/") !== -1) {
                item.classList.add("active");
            }
        });
    }

    // DOM Ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", highlightCurrentPage);
    } else {
        highlightCurrentPage();
    }
})();