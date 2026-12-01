/* 舜王广告·双桥 — 新版首页交互 */
(function () {
  'use strict';

  /* 1. 滚动进度条 */
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    if (bar) bar.style.width = Math.min(100, Math.max(0, p)) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. 入场动画 */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
    /* 兜底：不支持观察或已在视口内的元素 1.2s 后强制显示 */
    setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.2) el.classList.add('is-in');
      });
    }, 1200);
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* 3. 灯箱 / 发光字 切换 */
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-tab');
      tabs.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('.panel').forEach(function (p) {
        p.classList.toggle('is-on', p.id === 'panel-' + key);
      });
    });
  });

  /* 4. 案例横滑：按钮 + 拖拽 */
  var rail = document.getElementById('caseRail');
  if (rail) {
    var step = function () {
      var card = rail.querySelector('.case-card');
      return card ? card.offsetWidth + 18 : 300;
    };
    var prev = document.getElementById('casePrev');
    var next = document.getElementById('caseNext');
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });

    /* 桌面拖拽 */
    var down = false, startX = 0, startLeft = 0, moved = false;
    rail.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.classList.add('is-drag');
    });
    window.addEventListener('mouseup', function () {
      if (!down) return;
      down = false;
      rail.classList.remove('is-drag');
      /* 拖动后阻断误触链接 */
      if (moved) rail.addEventListener('click', function block(ev) {
        ev.preventDefault(); ev.stopPropagation();
        rail.removeEventListener('click', block, true);
      }, true);
    });
    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;
      rail.scrollLeft = startLeft - dx;
    });
  }

  /* 5. 移动抽屉 */
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  function openD() { if (drawer) drawer.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function closeD() { if (drawer) drawer.classList.remove('is-open'); document.body.style.overflow = ''; }
  if (burger) burger.addEventListener('click', openD);
  document.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', closeD); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeD(); });

  /* 6. 触屏下拉导航：点一次展开 */
  var isTouch = window.matchMedia('(hover: none)').matches;
  document.querySelectorAll('.nav__item').forEach(function (item) {
    var panel = item.querySelector('.nav__panel');
    if (!panel) return;
    item.querySelector('.nav__link').addEventListener('click', function (e) {
      if (!isTouch) return;
      if (!item.classList.contains('is-open')) {
        e.preventDefault();
        document.querySelectorAll('.nav__item').forEach(function (i) { i.classList.remove('is-open'); });
        item.classList.add('is-open');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) {
      document.querySelectorAll('.nav__item').forEach(function (i) { i.classList.remove('is-open'); });
    }
  });
})();
