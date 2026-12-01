/* 舜王广告·双桥 — 内页交互 */
(function () {
  'use strict';

  /* 1. FAQ 单开 */
  var details = document.querySelectorAll('.faq details');
  details.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) details.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* 2. 图集灯箱 */
  var galImgs = document.querySelectorAll('.gal figure img');
  if (galImgs.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<div class="lightbox__mask"></div><figure class="lightbox__fig"><img alt=""><figcaption></figcaption></figure><button class="lightbox__close" aria-label="关闭">✕</button>';
    document.body.appendChild(box);
    var lbImg = box.querySelector('img');
    var lbCap = box.querySelector('figcaption');
    var close = function () { box.classList.remove('is-open'); document.body.style.overflow = ''; };
    var open = function (img) {
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.getAttribute('alt') || '';
      var fig = img.closest('figure');
      var cap = fig && fig.querySelector('figcaption');
      lbCap.textContent = cap ? cap.textContent.trim() : '';
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };
    galImgs.forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () { open(img); });
    });
    box.querySelector('.lightbox__mask').addEventListener('click', close);
    box.querySelector('.lightbox__close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* 3. 内页标题入场（无 .reveal 的也补上） */
  var heads = document.querySelectorAll('.psec .sec-title, .phero__copy, .ctaband .wrap');
  heads.forEach(function (el, i) {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
      if (i % 2) el.classList.add('d1');
    }
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    heads.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      heads.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add('is-in');
      });
    }, 1200);
  } else {
    heads.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
