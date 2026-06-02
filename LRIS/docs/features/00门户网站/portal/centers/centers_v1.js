/* Centers Page Logic */
(function () {
    "use strict";

    function getCenterId() {
        var params = new URLSearchParams(window.location.search);
        return params.get("center") || "bigdata";
    }

    function findCenter(id) {
        var list = CENTERS_DATA.centers;
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === id) return list[i];
        }
        return list[0];
    }

    function renderGrid() {
        var grid = document.getElementById("center-grid");
        if (!grid) return;
        var currentId = getCenterId();
        var html = "";
        for (var i = 0; i < CENTERS_DATA.centers.length; i++) {
            var c = CENTERS_DATA.centers[i];
            var cls = c.id === currentId ? " center-card active" : " center-card";
            html += "<a href=\"?center=" + c.id + "\" class=\"" + cls + "\">" +
                "<div class=\"center-card-image\"><img src=\"" + c.image + "\" alt=\"" + c.name + "\" /></div>" +
                "<div class=\"center-card-overlay\">" +
                "<i class=\"ph " + c.icon + " center-card-icon\"></i>" +
                "<h3 class=\"center-card-name\">" + c.name + "</h3>" +
                "<p class=\"center-card-summary\">" + c.summary + "</p>" +
                "</div></a>";
        }
        grid.innerHTML = html;
    }

    function renderDetail() {
        var box = document.getElementById("center-detail");
        if (!box) return;
        var center = findCenter(getCenterId());

        var hl = "";
        for (var i = 0; i < center.highlights.length; i++) {
            hl += "<span class=\"detail-highlight\"><i class=\"ph ph-check-circle\"></i> " + center.highlights[i] + "</span>";
        }

        box.innerHTML =
            "<div class=\"detail-header\">" +
            "<div class=\"detail-icon\"><i class=\"ph " + center.icon + "\"></i></div>" +
            "<div class=\"detail-title-area\">" +
            "<h2 class=\"detail-name\">" + center.name + "</h2>" +
            "<p class=\"detail-summary\">" + center.summary + "</p>" +
            "</div></div>" +
            "<div class=\"detail-body\">" +
            "<p class=\"detail-desc\">" + center.description + "</p>" +
            "<div class=\"detail-highlights\">" + hl + "</div>" +
            "</div>";
    }

    function init() {
        renderGrid();
        renderDetail();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();