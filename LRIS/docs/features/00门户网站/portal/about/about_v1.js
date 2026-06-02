/* About Page Logic */
(function () {
    "use strict";

    var SECTION_MAP = {
        vision: "愿景使命",
        director: "主任寄语",
        org: "组织架构",
        intro: "中心简介"
    };

    var SIDEBAR_ITEMS = [
        { key: "vision", icon: "ph-eye" },
        { key: "director", icon: "ph-user" },
        { key: "org", icon: "ph-buildings" },
        { key: "intro", icon: "ph-info" }
    ];

    function getSection() {
        var params = new URLSearchParams(window.location.search);
        return params.get("section") || "intro";
    }

    function renderSidebar() {
        var current = getSection();
        var sb = document.getElementById("sidebar");
        if (!sb) return;
        var html = "";
        for (var i = 0; i < SIDEBAR_ITEMS.length; i++) {
            var item = SIDEBAR_ITEMS[i];
            var cls = item.key === current ? "sidebar-item active" : "sidebar-item";
            html += "<a href=\"?section=" + item.key + "\" class=\"" + cls + "\"><i class=\"ph " + item.icon + "\"></i> " + SECTION_MAP[item.key] + "</a>";
        }
        sb.innerHTML = html;
    }

    function renderContent() {
        var current = getSection();
        var data = ABOUT_DATA.sections[current];
        var main = document.getElementById("main-content");
        if (!main || !data) return;
        main.innerHTML = "<h2>" + data.title + "</h2>" + data.content;
    }

    function init() {
        renderSidebar();
        renderContent();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();