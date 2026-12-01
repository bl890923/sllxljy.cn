(function(){
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');

  if(burger && menu){
    burger.addEventListener('click', function(){
      var open = header.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function(a){
      a.addEventListener('click', function(){
        header.classList.remove('nav-open');
        burger.setAttribute('aria-expanded','false');
      });
    });
  }

  /* 入场动画 */
  var items = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {rootMargin:'0px 0px -6% 0px', threshold:0.08});
    Array.prototype.forEach.call(items, function(el, i){
      el.style.transitionDelay = (i % 3) * 0.08 + 's';
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(items, function(el){ el.classList.add('in'); });
  }

  /* FAQ：一次只展开一项 */
  var faq = document.querySelectorAll('.faq details');
  Array.prototype.forEach.call(faq, function(d){
    d.addEventListener('toggle', function(){
      if(d.open){
        Array.prototype.forEach.call(faq, function(o){ if(o !== d) o.open = false; });
      }
    });
  });

  /* 图库点击放大 */
  var galImgs = document.querySelectorAll('.gal figure img, .gal--case figure img');
  if(galImgs.length){
    var dlg = document.createElement('dialog');
    dlg.className = 'imgv';
    dlg.innerHTML = '<button class="close" aria-label="关闭">×</button><img alt="">';
    document.body.appendChild(dlg);
    var big = dlg.querySelector('img');
    Array.prototype.forEach.call(galImgs, function(img){
      img.addEventListener('click', function(){
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        if(typeof dlg.showModal === 'function'){ dlg.showModal(); } else { dlg.setAttribute('open',''); }
      });
    });
    var closeBtn = dlg.querySelector('.close');
    closeBtn.addEventListener('click', function(){ dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
    dlg.addEventListener('click', function(e){
      if(e.target === dlg){ dlg.close ? dlg.close() : dlg.removeAttribute('open'); }
    });
  }

  /* 页面内锚点平滑滚动（照顾不支持 scroll-behavior 的浏览器） */
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href').slice(1);
      var t = id && document.getElementById(id);
      if(!t) return;
      e.preventDefault();
      var top = t.getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({top:top, behavior:'smooth'});
    });
  });
})();

  /* 入场动画兜底：首屏附近内容直接显示，避免长页面延迟或观察器未触发 */
  try{
    var fold = window.innerHeight * 1.4;
    document.querySelectorAll('.reveal').forEach(function(el){
      if(el.getBoundingClientRect().top < fold){ el.classList.add('in'); }
    });
    setTimeout(function(){
      document.querySelectorAll('.reveal').forEach(function(el){
        if(el.getBoundingClientRect().top < window.innerHeight * 2){ el.classList.add('in'); }
      });
    }, 900);
  }catch(e){}
