/* ========== 首页交互逻辑 ========== */
(function () {
    "use strict";

    var bannerIndex = 0;
    var bannerTimer = null;

    /**
     * 渲染 Hero Banner
     */
    function renderBanners() {
        var data = PORTAL_DATA.banners;
        var container = document.getElementById("hero-banners");
        var dots = document.getElementById("hero-dots");
        if (!container || !data) return;

        var bannerHtml = "";
        var dotsHtml = "";

        data.forEach(function (item, i) {
            bannerHtml += '<div class="hero-slide' + (i === 0 ? " active" : "") + '" style="background-image:url(' + item.image + ');background-size:cover;background-position:center;">' +
                '<div class="hero-slide-content">' +
                '<h1 class="hero-slide-title">' + item.title + '</h1>' +
                '<p class="hero-slide-subtitle">' + item.subtitle + '</p>' +
                '<a href="' + item.link + '" class="hero-slide-btn">了解更多 <i class="ph ph-arrow-right"></i></a>' +
                '</div></div>';
            dotsHtml += '<span class="hero-dot' + (i === 0 ? " active" : "") + '" data-index="' + i + '"></span>';
        });

        container.innerHTML = bannerHtml;
        if (dots) dots.innerHTML = dotsHtml;

        // 绑定 dots 点击
        var allDots = dots ? dots.querySelectorAll(".hero-dot") : [];
        allDots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                switchBanner(parseInt(this.getAttribute("data-index")));
            });
        });

        startBannerAuto();
    }

    function switchBanner(index) {
        var slides = document.querySelectorAll(".hero-slide");
        var dots = document.querySelectorAll(".hero-dot");
        if (slides.length === 0) return;

        slides[bannerIndex].classList.remove("active");
        dots[bannerIndex].classList.remove("active");

        bannerIndex = index;
        slides[bannerIndex].classList.add("active");
        dots[bannerIndex].classList.add("active");
    }

    function nextBanner() {
        var slides = document.querySelectorAll(".hero-slide");
        switchBanner((bannerIndex + 1) % slides.length);
    }

    function startBannerAuto() {
        if (bannerTimer) clearInterval(bannerTimer);
        bannerTimer = setInterval(nextBanner, 5000);
    }

    /**
     * 渲染通知公告
     */
    function renderNotices() {
        var data = PORTAL_DATA.notices;
        var list = document.getElementById("notice-list");
        if (!list || !data) return;

        var html = "";
        data.forEach(function (item) {
            html += '<div class="notice-item">' +
                '<span class="notice-tag">' + item.category + '</span>' +
                '<span class="notice-title">' + item.title + '</span>' +
                '<span class="notice-date">' + item.date + '</span>' +
                '</div>';
        });
        list.innerHTML = html;
    }

    /**
     * 渲染科技年鉴（数字动画）
     */
    function renderAnnualStats() {
        var data = PORTAL_DATA.annualStats;
        var grid = document.getElementById("annual-stats");
        if (!grid || !data) return;

        var html = "";
        data.forEach(function (item) {
            html += '<div class="stat-card">' +
                '<div class="stat-card-header">' +
                '<span class="stat-icon"><i class="ph ' + item.icon + '"></i></span>' +
                '<span class="stat-label">' + item.label + '</span>' +
                '</div>' +
                // '<div class="stat-icon"><i class="ph ' + item.icon + '"></i></div>' +
                // '<div class="stat-label">' + item.label + '</div>' +
                '<div class="stat-value" data-target="' + item.value + '">0<span class="stat-unit">' + item.unit + '</span></div>' +
                '</div>';
        });
        grid.innerHTML = html;

        // 数字滚动动画
        startCountAnimation();
    }

    function startCountAnimation() {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateNumbers();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        var grid = document.getElementById("annual-stats");
        if (grid) observer.observe(grid);
    }

    function animateNumbers() {
        var values = document.querySelectorAll(".stat-value");
        values.forEach(function (el) {
            var target = parseInt(el.getAttribute("data-target"));
            var unitEl = el.querySelector(".stat-unit");
            var unitHtml = unitEl ? unitEl.outerHTML : "";
            var duration = 1500;
            var step = Math.ceil(target / (duration / 16));
            var current = 0;
            var timer = setInterval(function () {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                el.innerHTML = current + unitHtml;
            }, 16);
        });
    }

    /**
     * 渲染研究前沿
     */
    function renderFrontiers() {
        var data = PORTAL_DATA.frontiers;
        var grid = document.getElementById("frontier-list");
        if (!grid || !data) return;

        // 首页最多展示5条
        var items = data.slice(0, 5);

        var html = "";
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            html += '<div class="frontier-card" data-id="' + item.id + '">' +
                '<div class="frontier-image"><img src="' + item.image + '" alt="' + item.title + '" /></div>' +
                '<div class="frontier-info">' +
                '<div class="frontier-tag">' + item.tag + '</div>' +
                '<h3 class="frontier-title">' + item.title + '</h3>' +
                '<p class="frontier-summary">' + item.summary + '</p>' +
                '<span class="frontier-date"><i class="ph ph-calendar"></i> ' + item.date + '</span>' +
                '</div></div>';
        }
        grid.innerHTML = html;

        // 点击跳转到科学研究 - 研究前沿
        var cards = grid.querySelectorAll(".frontier-card");
        for (var j = 0; j < cards.length; j++) {
            cards[j].addEventListener("click", function () {
                window.location.href = "../research/research_v1.html?section=frontier";
            });
        }
    }

    /**
     * 渲染新闻动态
     */
    function renderNews() {
        var data = PORTAL_DATA.news;
        var container = document.getElementById("news-list");
        if (!container || !data) return;

        // 首页最多展示5条
        var items = data.slice(0, 5);

        var html = "";
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            html += '<div class="news-card" data-id="' + item.id + '">' +
                '<div class="news-image"><img src="' + item.image + '" alt="' + item.title + '" /></div>' +
                '<div class="news-body">' +
                '<h3 class="news-title">' + item.title + '</h3>' +
                '<p class="news-summary">' + item.summary + '</p>' +
                '<span class="news-date"><i class="ph ph-calendar"></i> ' + item.date + '</span>' +
                '</div></div>';
        }
        container.innerHTML = html;

        // 点击跳转到新闻与公告 - 新闻动态
        var cards = container.querySelectorAll(".news-card");
        for (var j = 0; j < cards.length; j++) {
            cards[j].addEventListener("click", function () {
                window.location.href = "../news/news_v1.html?category=news";
            });
        }
    }

    /**
     * 初始化
     */
    function init() {
        renderBanners();
        renderNotices();
        renderAnnualStats();
        renderFrontiers();
        renderNews();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();