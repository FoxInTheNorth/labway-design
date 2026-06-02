/* Research Page Logic */
(function () {
    "use strict";

    var SIDEBAR = [
        { key: "team", label: "研究团队", icon: "ph-users" },
        { key: "frontier", label: "研究前沿", icon: "ph-compass" },
        { key: "lecture", label: "学术讲座", icon: "ph-presentation-chart" }
    ];

    var AVATAR_COLORS = ["#4a90d9", "#e57373", "#66bb6a", "#ffa726", "#ab47bc", "#26c6da", "#8d6e63", "#78909c"];

    var frontierPageSize = 5;
    var frontierCurrentPage = 1;

    function getSection() {
        var p = new URLSearchParams(window.location.search);
        return p.get("section") || "team";
    }

    function renderSidebar() {
        var cur = getSection();
        var sb = document.getElementById("sidebar");
        if (!sb) return;
        var h = "";
        for (var i = 0; i < SIDEBAR.length; i++) {
            var s = SIDEBAR[i];
            var c = s.key === cur ? "sidebar-item active" : "sidebar-item";
            h += "<a href=\"?section=" + s.key + "\" class=\"" + c + "\"><i class=\"ph " + s.icon + "\"></i> " + s.label + "</a>";
        }
        sb.innerHTML = h;
    }

    function enhanceTeamCards() {
        var cards = document.querySelectorAll(".team-card");
        for (var i = 0; i < cards.length; i++) {
            var avatar = cards[i].querySelector(".team-avatar");
            if (avatar) {
                var img = avatar.querySelector("img");
                if (!img) {
                    var h4 = cards[i].querySelector("h4");
                    if (h4) {
                        avatar.textContent = h4.textContent.charAt(0);
                        avatar.style.background = AVATAR_COLORS[i % AVATAR_COLORS.length];
                    }
                }
            }
        }
    }

    function renderFrontierPagination(total) {
        var totalPages = Math.ceil(total / frontierPageSize);
        if (totalPages <= 1) return "";
        var h = '<div class="pagination">';
        h += '<span class="pagination-btn' + (frontierCurrentPage <= 1 ? ' disabled' : '') + '" data-page="prev"><i class="ph ph-caret-left"></i></span>';
        for (var i = 1; i <= totalPages; i++) {
            h += '<span class="pagination-btn' + (i === frontierCurrentPage ? ' active' : '') + '" data-page="' + i + '">' + i + '</span>';
        }
        h += '<span class="pagination-btn' + (frontierCurrentPage >= totalPages ? ' disabled' : '') + '" data-page="next"><i class="ph ph-caret-right"></i></span>';
        h += '</div>';
        return h;
    }

    function renderFrontiers() {
        var items = RESEARCH_DATA.sections.frontier.items;
        if (!items || items.length === 0) return;
        var totalPages = Math.ceil(items.length / frontierPageSize);
        if (frontierCurrentPage > totalPages) frontierCurrentPage = totalPages;
        if (frontierCurrentPage < 1) frontierCurrentPage = 1;

        var start = (frontierCurrentPage - 1) * frontierPageSize;
        var end = Math.min(start + frontierPageSize, items.length);
        var pageItems = items.slice(start, end);

        var html = '<div class="frontier-list-sub">';
        for (var i = 0; i < pageItems.length; i++) {
            var it = pageItems[i];
            html += '<div class="frontier-item-sub">' +
                '<div class="frontier-item-image"><img src="' + it.image + '" alt="' + it.title + '" /></div>' +
                '<div class="frontier-item-body">' +
                '<span class="frontier-tag-sub">' + it.tag + '</span>' +
                '<h4>' + it.title + '</h4>' +
                '<p>' + it.summary + '</p>' +
                '<span class="frontier-item-date"><i class="ph ph-calendar"></i> ' + it.date + '</span>' +
                '</div></div>';
        }
        html += '</div>';
        html += renderFrontierPagination(items.length);

        var m = document.getElementById("main-content");
        if (!m) return;
        m.innerHTML = "<h2>" + RESEARCH_DATA.sections.frontier.title + "</h2>" + html;

        // 分页点击绑定
        var btns = m.querySelectorAll(".pagination-btn");
        for (var j = 0; j < btns.length; j++) {
            btns[j].addEventListener("click", function () {
                var page = this.getAttribute("data-page");
                if (this.classList.contains("disabled")) return;
                if (page === "prev") {
                    frontierCurrentPage--;
                } else if (page === "next") {
                    frontierCurrentPage++;
                } else {
                    frontierCurrentPage = parseInt(page);
                }
                renderFrontiers();
            });
        }
    }

    function renderContent() {
        var cur = getSection();
        var m = document.getElementById("main-content");
        if (!m) return;

        if (cur === "frontier") {
            renderFrontiers();
            return;
        }

        var d = RESEARCH_DATA.sections[cur];
        if (!d) return;
        m.innerHTML = "<h2>" + d.title + "</h2>" + d.content;
        if (cur === "team") {
            enhanceTeamCards();
        }
    }

    function init() { renderSidebar(); renderContent(); }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();