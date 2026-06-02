/* Resources Page Logic */
(function () {
    "use strict";

    function renderGrid() {
        var grid = document.getElementById("platform-grid");
        if (!grid) return;
        var h = "";
        for (var i = 0; i < RESOURCES_DATA.platforms.length; i++) {
            var p = RESOURCES_DATA.platforms[i];
            var equipHtml = "";
            if (p.equipment && p.equipment.length) {
                equipHtml = "<div class='platform-equip'><strong>主要设备：</strong>";
                for (var j = 0; j < p.equipment.length; j++) {
                    equipHtml += "<span class='equip-tag'>" + p.equipment[j] + "</span>";
                }
                equipHtml += "</div>";
            }
            h += "<div class='platform-card' data-id='" + p.id + "'>" +
                "<div class='platform-card-row'>" +
                "<div class='platform-img'><img src='" + p.image + "' alt='" + p.name + "' /></div>" +
                "<div class='platform-info'>" +
                "<h3>" + p.name + "</h3>" +
                "<p>" + p.desc + "</p>" +
                equipHtml +
                "<div class='platform-guide'><i class='ph ph-info'></i> " + p.guide + "</div>" +
                "<button class='platform-btn' data-idx='" + i + "'>查看详情</button>" +
                "</div></div></div>";
        }
        grid.innerHTML = h;

        grid.querySelectorAll(".platform-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var idx = parseInt(this.getAttribute("data-idx"));
                showDetail(idx);
            });
        });
    }

    function showDetail(idx) {
        var p = RESOURCES_DATA.platforms[idx];
        var box = document.getElementById("platform-detail");
        var gridEl = document.getElementById("platform-grid");
        if (!box || !gridEl) return;
        gridEl.style.display = "none";
        box.style.display = "block";

        var equipHtml = "";
        for (var i = 0; i < p.equipment.length; i++) {
            equipHtml += "<li>" + p.equipment[i] + "</li>";
        }

        box.innerHTML =
            "<a class='back-link' id='back-btn' href='javascript:void(0)'><i class='ph ph-arrow-left'></i> 返回列表</a>" +
            "<h2>" + p.name + "</h2>" +
            "<p style='margin-bottom:16px;color:#666;line-height:1.8;'>" + p.desc + "</p>" +
            "<h4 style='margin-bottom:12px;'>" + (p.equipment.length ? "设备清单" : "") + "</h4>" +
            (equipHtml ? "<ul style='padding-left:20px;margin-bottom:16px;line-height:2;'>" + equipHtml + "</ul>" : "") +
            "<div style='padding:16px;background:#f5f7fa;border-radius:8px;'>" +
            "<strong>使用指南：</strong> " + p.guide + "</div>";

        document.getElementById("back-btn").addEventListener("click", function () {
            box.style.display = "none";
            gridEl.style.display = "grid";
        });
    }

    function init() { renderGrid(); }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();