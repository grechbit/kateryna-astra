/* Kateryna Astra — «Сигнал»: шум на первом экране сходится в оранжевую волну;
   оранжевая линия рисуется по всей странице при прокрутке и зажигает главные точки;
   кейс THE MASSAGE собирается по шагам; цена раздваивается. Без библиотек. */
(function () {
  var d = document, de = d.documentElement, W = window;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SKY = '142,205,245', ORA = '255,107,61';
  var story = d.querySelector('.story');
  if (story && !reduce) de.classList.add('pin');

  /* ---------- первый экран: шум -> сигнал ---------- */
  var hero = d.querySelector('.hero'), cv = d.getElementById('noise');
  var seen = false;
  try { seen = sessionStorage.getItem('ka-intro') === '1'; sessionStorage.setItem('ka-intro', '1'); } catch (e) {}
  var fast = reduce || seen || !!(cv && cv.hasAttribute('data-calm'));
  if (hero) { if (fast) hero.classList.add('go'); else setTimeout(function () { hero.classList.add('go'); }, 1100); }

  var mouse = { x: -9999, y: -9999 };
  addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  if (cv) {
    var ctx = cv.getContext('2d'), DPR = Math.min(W.devicePixelRatio || 1, 1.6), cw = 0, ch = 0;
    var L = [], t0 = performance.now(), visible = true, cx = null, boost = 0;
    function size() {
      var r = cv.getBoundingClientRect(); cw = r.width; ch = r.height;
      cv.width = Math.round(cw * DPR); cv.height = Math.round(ch * DPR); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var n = cw < 700 ? 15 : 23; L = [];
      for (var i = 0; i < n; i++) L.push({
        a: 20 + Math.random() * 70, f: .004 + Math.random() * .016, s: .6 + Math.random() * 2.2, ph: Math.random() * 6.28,
        yo: (Math.random() - .6) * ch * .7, j: Math.random() * 6.28
      });
      if (reduce) frame(performance.now());
    }
    function cy() { return ch - (hero && hero.classList.contains('hero-s') ? (cw < 700 ? 60 : 80) : (cw < 700 ? 95 : 130)); }
    function frame(now) {
      var t = (now - t0) / 1000, mob = cw < 700, n = L.length, mid = (n - 1) / 2;
      var p = fast ? 1 : Math.min(1, Math.max(0, (t - .35) / 1.5)); p = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      var r = cv.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
      cx = cx == null ? cw * .55 : cx + ((mx > -999 && mx < cw ? mx : cw * .55) - cx) * .03;
      var near = my > 0 && my < ch ? Math.max(0, 1 - Math.abs(my - cy()) / (ch * .45)) : 0;
      boost += (near - boost) * .05;
      ctx.clearRect(0, 0, cw, ch);
      var Y = cy(), spread = cw * (mob ? .6 : .45);
      for (var k = 0; k < n; k++) {
        var l = L[k], dd = Math.abs(k - mid) / mid, isMid = k === Math.round(mid);
        var A = (mob ? 40 : 74) * (1 - dd * .85) * (1 + boost * .6) * (.7 + .3 * Math.sin(t * .9 + k));
        var fc = .008 + (k % 5) * .0012, sc = 1 + (k % 4) * .25;
        ctx.beginPath();
        for (var x = 0; x <= cw; x += 5) {
          var nY = Y + l.yo + l.a * Math.sin(x * l.f + t * l.s + l.ph) + l.a * .45 * Math.sin(x * l.f * 2.7 - t * l.s * 1.3 + l.j);
          var e = Math.exp(-Math.pow((x - cx) / spread, 2));
          var cY = Y + e * A * (Math.sin(x * fc + t * sc + k * .7) * .75 + Math.sin(x * fc * 2.1 - t * sc * .6) * .25);
          var y = nY + (cY - nY) * p;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        if (isMid) {
          ctx.strokeStyle = 'rgba(' + (p > .5 ? ORA : SKY) + ',' + (.5 + .45 * p).toFixed(2) + ')';
          ctx.lineWidth = 1 + 1.8 * p;
        } else {
          ctx.strokeStyle = 'rgba(' + SKY + ',' + (.42 * (1 - p) + p * (.6 - dd * .45)).toFixed(2) + ')';
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    }
    new ResizeObserver(size).observe(cv); size();
    if (!reduce) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv);
      (function loop(now) { if (visible && !d.hidden) frame(now); requestAnimationFrame(loop); })(performance.now());
    }
  }

  /* ---------- сквозная линия ---------- */
  var main = d.querySelector('main'), svg = d.getElementById('sig');
  var PTS = [], CUM = [], YS = [], NODES = [], total = 0;
  var track = svg && svg.querySelector('.sig-track'), line = svg && svg.querySelector('.sig-line'), headC = svg && svg.querySelector('.sig-head');
  var NS = 'http://www.w3.org/2000/svg';

  function layout() {
    if (!svg) return;
    var mr = main.getBoundingClientRect(), top = mr.top + scrollY;
    var wr = d.querySelector('.inc .wrap') || d.querySelector('.wrap');
    var wl = wr.getBoundingClientRect().left + parseFloat(getComputedStyle(wr).paddingLeft);
    var gx = Math.max(13, wl / 2);
    var pts = [];
    if (hero) pts.push({ x: gx, y: hero.offsetTop + hero.offsetHeight - (hero.classList.contains('hero-s') ? (hero.offsetWidth < 700 ? 60 : 80) : (hero.offsetWidth < 700 ? 95 : 130)), start: true });
    d.querySelectorAll('[data-node]').forEach(function (el) {
      var r = el.getBoundingClientRect(), y = r.top + scrollY - top;
      if (el.dataset.node === 'edge') pts.push({ x: r.left - mr.left + 4, y: y + r.height / 2, el: el, edge: true });
      else pts.push({ x: gx, y: y, el: el });
    });
    pts.sort(function (a, b) { return a.y - b.y; });
    svg.setAttribute('height', main.scrollHeight); svg.style.height = main.scrollHeight + 'px';
    // плотная полилиния с лёгкой «волной сигнала»
    var P = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var A = pts[i], B = pts[i + 1], dy = Math.max(1, B.y - A.y), n = Math.max(6, Math.round(dy / 6));
      for (var s = (i ? 1 : 0); s <= n; s++) {
        var u = s / n, iu = 1 - u;
        var c1y = A.y + dy * .5, c2y = B.y - dy * (B.edge ? .1 : .5);
        var x = iu * iu * iu * A.x + 3 * iu * iu * u * A.x + 3 * iu * u * u * (B.edge ? A.x : B.x) + u * u * u * B.x;
        var y = iu * iu * iu * A.y + 3 * iu * iu * u * c1y + 3 * iu * u * u * c2y + u * u * u * B.y;
        if (!B.edge) x += 5 * Math.sin(y * .03) * Math.sin(Math.PI * u);
        P.push([x, y]);
      }
    }
    PTS = P; CUM = [0]; YS = P.map(function (p) { return p[1]; });
    for (var k = 1; k < P.length; k++) CUM.push(CUM[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
    total = CUM[CUM.length - 1] || 1;
    var dstr = 'M' + P.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
    track.setAttribute('d', dstr); line.setAttribute('d', dstr);
    line.style.strokeDasharray = total;
    svg.querySelectorAll('.nd,.ring').forEach(function (c) { c.remove(); });
    NODES = pts.filter(function (p) { return !p.start; }).map(function (p) {
      var ring = d.createElementNS(NS, 'circle'), c = d.createElementNS(NS, 'circle');
      ring.setAttribute('class', 'ring'); c.setAttribute('class', 'nd' + (p.el.closest('.dark') ? ' dk' : ''));
      [ring, c].forEach(function (o) { o.setAttribute('cx', p.x); o.setAttribute('cy', p.y); o.setAttribute('r', p.edge ? 0 : 6); svg.insertBefore(o, headC); });
      return { y: p.y, c: c, ring: ring, el: p.el, lit: false };
    });
    update();
  }

  function at(ty) {
    if (!YS.length) return { l: 0, x: 0, y: 0 };
    if (ty <= YS[0]) return { l: 0, x: PTS[0][0], y: PTS[0][1] };
    var lo = 0, hi = YS.length - 1;
    if (ty >= YS[hi]) return { l: total, x: PTS[hi][0], y: PTS[hi][1] };
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (YS[m] < ty) lo = m; else hi = m; }
    var f = (ty - YS[lo]) / Math.max(.001, YS[hi] - YS[lo]);
    return { l: CUM[lo] + (CUM[hi] - CUM[lo]) * f, x: PTS[lo][0] + (PTS[hi][0] - PTS[lo][0]) * f, y: ty };
  }

  var fork = d.querySelector('.fork');
  function update() {
    var vh = innerHeight;
    if (svg && PTS.length) {
      var mt = main.getBoundingClientRect().top + scrollY;
      var ty = reduce ? 1e9 : scrollY - mt + vh * .62;
      var h = at(ty);
      line.style.strokeDashoffset = (total - h.l).toFixed(1);
      headC.setAttribute('cx', h.x); headC.setAttribute('cy', h.y);
      headC.style.opacity = h.l > 2 && h.l < total - 2 ? 1 : 0;
      NODES.forEach(function (n) {
        var on = h.y >= n.y - 1 || h.l >= total - 1;
        if (on !== n.lit) {
          n.lit = on; n.c.classList.toggle('lit', on); n.ring.classList.toggle('lit', on);
          var host = n.el.closest('.station'); if (host) host.classList.toggle('lit', on);
        }
      });
    }
    if (story && de.classList.contains('pin')) {
      var r = story.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      var s = String(Math.min(4, Math.floor(p * 5)));
      if (story.dataset.s !== s) story.dataset.s = s;
    } else if (story) story.dataset.s = '4';
    if (fork && fork.getBoundingClientRect().top < vh * .8) fork.classList.add('in');
  }


  /* ---------- волны между секциями (реагируют на курсор) ---------- */
  var waves = [].map.call(d.querySelectorAll('canvas[data-wave]'), function (c) {
    var o = { c: c, x: c.getContext('2d'), w: 0, h: 0, on: false, t: Math.random() * 50, bump: 0 };
    function sz() { var r = c.getBoundingClientRect(); o.w = r.width; o.h = r.height; var D = Math.min(W.devicePixelRatio || 1, 1.6); c.width = Math.round(o.w * D); c.height = Math.round(o.h * D); o.x.setTransform(D, 0, 0, D, 0, 0); drawWave(o, 0); }
    new ResizeObserver(sz).observe(c); sz(); return o;
  });
  function drawWave(o) {
    var c = o.x, w = o.w, h = o.h, t = o.t; c.clearRect(0, 0, w, h);
    var r = o.c.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
    var inside = my > -120 && my < h + 120 && mx > 0 && mx < w;
    o.bump += ((inside ? 1 : 0) - o.bump) * .06;
    c.fillStyle = o.c.dataset.top; c.fillRect(0, 0, w, h);
    function layer(off, amp, sp, fill, k) {
      c.beginPath(); c.moveTo(0, h);
      for (var x = 0; x <= w; x += 6) {
        var b = o.bump * 26 * Math.exp(-Math.pow((x - mx) / 160, 2)) * k;
        var y = off + amp * Math.sin(x * .006 + t * sp) + amp * .5 * Math.sin(x * .013 - t * sp * 1.4) - b;
        c.lineTo(x, y);
      }
      c.lineTo(w, h); c.closePath(); c.fillStyle = fill; c.fill();
    }
    var g1 = c.createLinearGradient(0, 0, w, 0);
    g1.addColorStop(0, 'rgba(' + SKY + ',.95)'); g1.addColorStop(.55, 'rgba(' + SKY + ',.5)'); g1.addColorStop(1, 'rgba(' + ORA + ',.9)');
    layer(h * .3, h * .14, .6, g1, 1.2);
    var g2 = c.createLinearGradient(0, 0, w, 0);
    g2.addColorStop(0, 'rgba(' + ORA + ',.75)'); g2.addColorStop(.45, 'rgba(' + SKY + ',.35)'); g2.addColorStop(1, 'rgba(' + SKY + ',.6)');
    layer(h * .45, h * .12, -.45, g2, .9);
    layer(h * .6, h * .1, .35, o.c.dataset.bot, .6);
  }
  if (!reduce && waves.length) {
    var wio = new IntersectionObserver(function (es) { es.forEach(function (en) { waves.forEach(function (o) { if (o.c === en.target) o.on = en.isIntersecting; }); }); });
    waves.forEach(function (o) { wio.observe(o.c); });
    var wl = performance.now();
    (function wloop(now) { var dt = Math.min(.05, (now - wl) / 1000); wl = now; if (!d.hidden) waves.forEach(function (o) { if (o.on) { o.t += dt; drawWave(o); } }); requestAnimationFrame(wloop); })(wl);
  }

  /* ---------- отклик: наклон карточек ---------- */
  if (!reduce) {
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      d.querySelectorAll('.tilt,.tz').forEach(function (el) {
        el.addEventListener('pointermove', function (ev) {
          var r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
          el.style.transform = 'perspective(900px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg) translateY(-4px)';
          el.style.setProperty('--mx', (x + .5) * 100 + '%'); el.style.setProperty('--my', (y + .5) * 100 + '%');
        });
        el.addEventListener('pointerleave', function () { el.style.transform = ''; });
      });
    }
  }

  var tk = 0;
  addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(function () { tk = 0; update(); }); }, { passive: true });
  if (main) new ResizeObserver(function () { layout(); }).observe(main);
  addEventListener('load', layout);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(layout);
  layout();
})();
