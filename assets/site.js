/* Kateryna Astra — мелкая интерактивность. Без библиотек. */
(function () {
  var d = document, de = d.documentElement;
  de.classList.add('js');

  // Старые ссылки: ?lang=xx и #works / #case-N со старого сайта
  try {
    var q = new URLSearchParams(location.search), lg = q.get('lang');
    var map = { ru: '/ru', de: '/de', en: '/en', uk: '/' };
    var here = location.pathname.split('/')[1];
    var cur = ['ru', 'de', 'en'].indexOf(here) >= 0 ? here : 'uk';
    if (lg && map[lg]) try { localStorage.setItem('ka-lang', lg); } catch (_) {}
    if (lg && map[lg] && lg !== cur) { location.replace(map[lg] + location.hash); return; }
    if (/^#(works|case-\d+)$/.test(location.hash)) {
      var p = cur === 'uk' ? '' : '/' + cur;
      if (location.hash === '#works') location.replace(p + '/#work'); else location.replace(p + '/the-massage');
      return;
    }
  } catch (e) {}

  // Язык: запоминаем ручной выбор; при первом заходе берём язык браузера (не из списка — английский)
  try {
    var LS = 'ka-lang', seg = location.pathname.split('/')[1];
    var now = ['ru', 'de', 'en'].indexOf(seg) >= 0 ? seg : 'uk';
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.lng a[hreflang]');
      if (a) try { localStorage.setItem(LS, a.getAttribute('hreflang')); } catch (_) {}
    });
    var saved = null; try { saved = localStorage.getItem(LS); } catch (_) {}
    var bot = /bot|crawl|spider|slurp|lighthouse|facebookexternalhit|telegram|whatsapp|viber/i.test(navigator.userAgent);
    var fromSite = d.referrer && d.referrer.indexOf(location.origin) === 0;
    if (!saved && !bot && !fromSite) {
      var want = 'en', ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
      for (var i = 0; i < ls.length; i++) {
        var c = String(ls[i]).toLowerCase().slice(0, 2);
        if (c === 'uk' || c === 'ru' || c === 'de' || c === 'en') { want = c; break; }
      }
      try { localStorage.setItem(LS, want); } catch (_) {}
      if (want !== now) {
        var rest = now === 'uk' ? location.pathname : location.pathname.replace(/^\/(ru|de|en)/, '');
        if (rest === '' ) rest = '/';
        var legal = /^\/(impressum|datenschutz|404)/.test(rest);
        if (!legal) { location.replace((want === 'uk' ? '' : '/' + want) + (rest === '/' && want !== 'uk' ? '' : rest) + location.hash); return; }
      }
    }
  } catch (e) {}

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Появление при прокрутке
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Шапка: линия после прокрутки; мобильная панель после первого экрана
  var top = d.querySelector('.top'), bar = d.getElementById('bar'), ct = d.getElementById('contact');
  var hero = d.querySelector('.hero, .cs-hero');
  function onScroll() {
    var y = scrollY;
    if (top) top.classList.toggle('sc', y > 8);
    if (bar) {
      var past = hero ? y > hero.offsetHeight * .7 : y > 400;
      var atCt = ct ? ct.getBoundingClientRect().top < innerHeight * .9 : false;
      var stEl = d.querySelector('.story'); if (stEl) { var sr = stEl.getBoundingClientRect(); if (sr.top < innerHeight && sr.bottom > 0) atCt = true; }
      var on = past && !atCt;
      bar.classList.toggle('on', on);
      bar.setAttribute('aria-hidden', on ? 'false' : 'true');
      bar.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    }
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Мобильное меню: закрывать после выбора пункта
  var mn = d.getElementById('mn');
  d.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { if (mn) mn.checked = false; }); });


  // Параллакс скриншотов
  var pars = d.querySelectorAll('.par, .b-main');
  if (!reduce && pars.length) {
    var tk = 0;
    function par() {
      tk = 0;
      pars.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        var img = el.querySelector('img'); if (img) img.style.setProperty('--py', (k * -28).toFixed(1) + 'px');
      });
    }
    addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(par); }, { passive: true }); par();
  }

  // Счётчик цен
  var cnts = d.querySelectorAll('.cnt');
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  if ('IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return; co.unobserve(x.target);
        var el = x.target, n = +el.dataset.n, t0 = performance.now(), dur = n >= 1000 ? 1300 : 700;
        (function step(t) { var p = Math.min(1, (t - t0) / dur); p = 1 - Math.pow(1 - p, 3); var stp = n >= 1000 ? 50 : 1; el.textContent = fmt(Math.round(n * p / stp) * stp); if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(n); })(t0);
      });
    }, { threshold: .6 });
    cnts.forEach(function (c) { c.textContent = '0'; co.observe(c); });
  }

  // Копирование почты
  function copy(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    var ta = d.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    d.body.appendChild(ta); ta.select(); try { d.execCommand('copy'); } catch (e) {} ta.remove();
    return Promise.resolve();
  }
  d.querySelectorAll('[data-copy]').forEach(function (b) {
    var t0 = b.textContent;
    b.addEventListener('click', function () {
      copy(b.getAttribute('data-copy')).then(function () { b.textContent = b.getAttribute('data-done'); setTimeout(function () { b.textContent = t0; }, 1800); });
    });
  });

  // Форма: собираем текст и открываем Telegram (с копированием) или WhatsApp (с готовым текстом)
  var f = d.getElementById('lead');
  if (f) {
    var msg = d.getElementById('f-msg');
    f.querySelectorAll('[data-send]').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = f.name.value.trim(), biz = f.biz.value.trim();
        if (biz.length < 3) { msg.textContent = f.dataset.err; msg.className = 'f-msg err'; f.biz.focus(); return; }
        var tpl = f.dataset.msg;
        var text = name ? tpl.replace('{name}', name).replace('{biz}', biz) : tpl.split('!')[0] + '! ' + biz;
        if (b.dataset.send === 'wa') { window.open(f.dataset.wa + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); return; }
        var w = window.open(f.dataset.tg, '_blank', 'noopener');
        copy(text).then(function () { msg.textContent = f.dataset.copied; msg.className = 'f-msg ok'; });
        if (!w) location.href = f.dataset.tg;
      });
    });
  }
})();
