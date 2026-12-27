// 移动端视口与性能适配（沿用原项目方案）
(function () {
    var ua = navigator.userAgent;
    var isMobile = /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry/i.test(ua) ||
                   (navigator.maxTouchPoints > 1 && /Android|iPhone|iPad/i.test(ua));
    if (isMobile) {
        var meta = document.getElementById('viewportMeta');
        if (meta) {
            meta.setAttribute('content', 'width=1920');
        }
        document.documentElement.style.setProperty('--is-mobile', '1');
        document.documentElement.classList.add('mobile-perf');
    }
})();
