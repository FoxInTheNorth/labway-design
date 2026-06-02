/* News Page Logic */
(function () {
    "use strict";

    var CATS = [
        { key: "dynamic", label: "中心动态", icon: "ph-bullhorn" },
        { key: "notice", label: "通知公告", icon: "ph-bell" },
        { key: "news", label: "新闻动态", icon: "ph-newspaper" },
        { key: "policy", label: "政策法规", icon: "ph-scales" }
    ];

    var MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

    var newsPageSize = 5;
    var newsCurrentPage = 1;

    function getCategory() {
        var p = new URLSearchParams(window.location.search);
        return p.get("category") || "dynamic";
    }

    function getCategoryLabel(key) {
        for (var i = 0; i < CATS.length; i++) {
            if (CATS[i].key === key) return CATS[i].label;
        }
        return "";
    }

    function renderSidebar() {
        var cur = getCategory();
        var sb = document.getElementById("sidebar");
        if (!sb) return;
        var h = "";
        for (var i = 0; i < CATS.length; i++) {
            var c = CATS[i];
            var cls = c.key === cur ? "sidebar-item active" : "sidebar-item";
            h += "<a href=\"?category=" + c.key + "\" class=\"" + cls + "\"><i class=\"ph " + c.icon + "\"></i> " + c.label + "</a>";
        }
        sb.innerHTML = h;
    }

    function formatDate(dateStr) {
        var parts = dateStr.split("-");
        var month = parseInt(parts[1], 10) - 1;
        var day = parseInt(parts[2], 10);
        return { day: day, month: parts[0] + "年" + MONTHS[month] };
    }

    function renderPagination(total) {
        var totalPages = Math.ceil(total / newsPageSize);
        if (totalPages <= 1) return "";
        var h = '<div class="pagination">';
        h += '<span class="pagination-btn' + (newsCurrentPage <= 1 ? ' disabled' : '') + '" data-page="prev"><i class="ph ph-caret-left"></i></span>';
        for (var i = 1; i <= totalPages; i++) {
            h += '<span class="pagination-btn' + (i === newsCurrentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</span>';
        }
        h += '<span class="pagination-btn' + (newsCurrentPage >= totalPages ? ' disabled' : '') + '" data-page="next"><i class="ph ph-caret-right"></i></span>';
        h += '</div>';
        return h;
    }

    function renderHeader() {
        var cur = getCategory();
        var items = NEWS_DATA.items.filter(function (it) { return it.category === cur; });
        var header = document.getElementById("news-header");
        if (!header) return;
        header.innerHTML = "<h2>" + getCategoryLabel(cur) + "</h2>" +
            "<span class=\"news-count\">" + items.length + " 条</span>";
    }

    function renderList() {
        var cur = getCategory();
        var items = NEWS_DATA.items.filter(function (it) { return it.category === cur; });
        var box = document.getElementById("news-list");
        if (!box) return;

        var total = items.length;
        var totalPages = Math.ceil(total / newsPageSize);
        if (newsCurrentPage > totalPages) newsCurrentPage = totalPages;
        if (newsCurrentPage < 1) newsCurrentPage = 1;

        var start = (newsCurrentPage - 1) * newsPageSize;
        var end = Math.min(start + newsPageSize, total);
        var pageItems = items.slice(start, end);

        if (pageItems.length === 0) {
            box.innerHTML = "<div class=\"news-empty\"><i class=\"ph ph-tray\"></i><p>暂无内容</p></div>";
            return;
        }

        var h = "";
        for (var i = 0; i < pageItems.length; i++) {
            var it = pageItems[i];
            var fd = formatDate(it.date);
            h += "<div class=\"news-item-sub\" data-id=\"" + it.id + "\">" +
                "<div class=\"news-item-image\"><img src=\"" + it.image + "\" alt=\"" + it.title + "\" /></div>" +
                "<div class=\"news-item-body\">" +
                "<div class=\"news-item-title-sub\">" + it.title + "</div>" +
                "<div class=\"news-item-excerpt\">" + it.content + "</div>" +
                "<span class=\"news-item-date\"><i class=\"ph ph-calendar\"></i> " + it.date + "</span>" +
                "</div>" +
                "</div>";
        }
        h += renderPagination(total);
        box.innerHTML = h;

        // Bind click for items
        var els = box.querySelectorAll(".news-item-sub");
        for (var j = 0; j < els.length; j++) {
            els[j].addEventListener("click", function () {
                var id = parseInt(this.getAttribute("data-id"));
                showDetail(id);
            });
        }

        // Bind pagination
        var btns = box.querySelectorAll(".pagination-btn");
        for (var k = 0; k < btns.length; k++) {
            btns[k].addEventListener("click", function () {
                var page = this.getAttribute("data-page");
                if (this.classList.contains("disabled")) return;
                if (page === "prev") {
                    newsCurrentPage--;
                } else if (page === "next") {
                    newsCurrentPage++;
                } else {
                    newsCurrentPage = parseInt(page);
                }
                renderHeader();
                renderList();
            });
        }
    }

    function showDetail(id) {
        var item = null;
        for (var i = 0; i < NEWS_DATA.items.length; i++) {
            if (NEWS_DATA.items[i].id === id) { item = NEWS_DATA.items[i]; break; }
        }
        if (!item) return;
        var box = document.getElementById("news-detail");
        var list = document.getElementById("news-list-box");
        if (box && list) {
            list.style.display = "none";
            box.style.display = "block";
            var catLabel = getCategoryLabel(item.category);
            box.innerHTML = "<div class=\"news-detail-wrapper\">" +
                "<a class=\"back-link\" href=\"javascript:void(0)\" id=\"back-btn\"><i class=\"ph ph-arrow-left\"></i> 返回列表</a>" +
                "<h2 class=\"news-detail-title\">" + item.title + "</h2>" +
                "<div class=\"news-detail-meta\">" +
                "<span class=\"news-detail-meta-item\"><i class=\"ph ph-calendar\"></i> " + item.date + "</span>" +
                "<span class=\"news-detail-meta-item\"><i class=\"ph ph-tag\"></i> " + catLabel + "</span>" +
                "</div>" +
                "<div class=\"detail-content-sub\"><p>" + item.content + "</p></div>" +
                "</div>";
            document.getElementById("back-btn").addEventListener("click", function () {
                box.style.display = "none";
                list.style.display = "block";
            });
        }
    }

    function init() { renderSidebar(); renderHeader(); renderList(); }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();