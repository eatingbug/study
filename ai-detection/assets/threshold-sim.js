/* ============================================================
   threshold-sim.js — 탐지기 문턱 시뮬레이터. 의존성 없음.

   점수 분포 여러 개를 그리고, 문턱을 움직이면
   각 집단이 몇 %나 "AI"로 깃발을 받는지 보여 준다.
   점수가 문턱보다 낮으면 AI로 판정한다 (퍼플렉서티 방식).

   <div class="widget tsim" data-tsim
        data-min="0" data-max="5" data-start="2.2" data-step="0.05"
        data-groups='[
          {"key":"ai",  "label":"AI 글",      "mu":1.8, "sd":0.35, "ai":true},
          {"key":"nat", "label":"원어민 학생", "mu":3.0, "sd":0.45},
          {"key":"efl", "label":"EFL 학생",   "mu":2.3, "sd":0.45, "toggle":true}
        ]'>
     <h3>제목</h3>
     <p class="caption">설명</p>
   </div>

   "ai": true      → 그 집단의 깃발 비율은 잡아낸 비율(TPR)이다.
   그 밖의 집단    → 그 집단의 깃발 비율은 거짓 양성 비율(FPR)이다.
   "toggle": true  → 체크박스로 켜고 끈다 (처음에는 꺼져 있다).
   분포는 정규분포다. 실제 데이터가 아니라 설명용 합성 분포다.
   ============================================================ */

(function () {
  'use strict';

  var COLORS = { ai: '#a8321f', nat: '#1f4f6b', efl: '#b7791f' };
  var FALLBACK = ['#1f6b45', '#6b4f9e', '#55524d'];

  function pdf(x, mu, sd) {
    var z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  }

  // 표준정규 누적분포. Abramowitz–Stegun 7.1.26 근사.
  function cdf(x, mu, sd) {
    var z = (x - mu) / (sd * Math.SQRT2);
    var t = 1 / (1 + 0.3275911 * Math.abs(z));
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t
      - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
    return 0.5 * (1 + (z >= 0 ? y : -y));
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  function svgEl(tag, attrs) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function pct(v) {
    var p = v * 100;
    return (p < 10 ? p.toFixed(1) : p.toFixed(0)) + '%';
  }

  function init(root) {
    var groups = JSON.parse(root.getAttribute('data-groups'));
    var min = Number(root.getAttribute('data-min') || 0);
    var max = Number(root.getAttribute('data-max') || 5);
    var step = Number(root.getAttribute('data-step') || 0.05);
    var thr = Number(root.getAttribute('data-start') || (min + max) / 2);

    groups.forEach(function (g, i) {
      g.color = COLORS[g.key] || FALLBACK[i % FALLBACK.length];
      g.on = !g.toggle;
    });

    // ---- 그림 ----
    var W = 600, H = 190, PAD = 22;
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'tsim-plot', role: 'img',
      'aria-label': '집단별 점수 분포와 문턱' });
    root.appendChild(svg);

    var peak = 0;
    groups.forEach(function (g) { peak = Math.max(peak, pdf(g.mu, g.mu, g.sd)); });
    function X(v) { return PAD + (v - min) / (max - min) * (W - 2 * PAD); }
    function Y(d) { return H - PAD - d / peak * (H - 2 * PAD - 8); }

    var flagZone = svgEl('rect', { y: 0, height: H - PAD, class: 'tsim-zone' });
    svg.appendChild(flagZone);

    groups.forEach(function (g) {
      var pts = [];
      for (var i = 0; i <= 200; i++) {
        var v = min + (max - min) * i / 200;
        pts.push(X(v).toFixed(1) + ',' + Y(pdf(v, g.mu, g.sd)).toFixed(1));
      }
      g.path = svgEl('polyline', { points: pts.join(' '), fill: 'none', stroke: g.color,
        'stroke-width': 2.2 });
      svg.appendChild(g.path);
    });

    svg.appendChild(svgEl('line', { x1: PAD, x2: W - PAD, y1: H - PAD, y2: H - PAD, class: 'tsim-axis' }));
    var lo = svgEl('text', { x: PAD, y: H - 4, class: 'tsim-tick' });
    lo.textContent = '← 낮은 점수 (예상하기 쉬운 글)';
    var hi = svgEl('text', { x: W - PAD, y: H - 4, class: 'tsim-tick', 'text-anchor': 'end' });
    hi.textContent = '높은 점수 (예상하기 어려운 글) →';
    svg.appendChild(lo); svg.appendChild(hi);

    var line = svgEl('line', { y1: 4, y2: H - PAD, class: 'tsim-thr' });
    svg.appendChild(line);
    var tag = svgEl('text', { y: 14, class: 'tsim-flag' });
    tag.textContent = 'AI 판정';
    svg.appendChild(tag);

    // ---- 조작 ----
    var ctl = el('div', { class: 'control' });
    var lab = el('label');
    lab.appendChild(el('span', {}, '문턱 — 이보다 낮은 점수는 AI로 판정'));
    var val = el('span', { class: 'val' });
    lab.appendChild(val);
    var range = el('input', { type: 'range', min: min, max: max, step: step, value: thr,
      'aria-label': '문턱' });
    ctl.appendChild(lab); ctl.appendChild(range);
    root.appendChild(ctl);

    var toggles = groups.filter(function (g) { return g.toggle; });
    if (toggles.length) {
      var tw = el('div', { class: 'tsim-toggles' });
      toggles.forEach(function (g) {
        var l = el('label');
        var cb = el('input', { type: 'checkbox' });
        cb.addEventListener('change', function () { g.on = cb.checked; paint(); });
        l.appendChild(cb);
        l.appendChild(document.createTextNode(' ' + g.label + ' 분포 보이기'));
        tw.appendChild(l);
      });
      root.appendChild(tw);
    }

    var out = el('div', { class: 'readout' });
    groups.forEach(function (g) {
      var m = el('div', { class: 'metric' });
      g.k = el('span', { class: 'k' }, g.label + (g.ai ? ' · 잡아낸 비율' : ' · 억울한 비율'));
      g.v = el('span', { class: 'v' });
      g.v.style.color = g.color;
      m.appendChild(g.k); m.appendChild(g.v);
      g.metric = m;
      out.appendChild(m);
    });
    root.appendChild(out);

    function paint() {
      val.textContent = thr.toFixed(2);
      var x = X(thr);
      line.setAttribute('x1', x); line.setAttribute('x2', x);
      tag.setAttribute('x', Math.max(PAD, x - 4));
      tag.setAttribute('text-anchor', 'end');
      flagZone.setAttribute('x', PAD);
      flagZone.setAttribute('width', Math.max(0, x - PAD));
      groups.forEach(function (g) {
        g.path.style.display = g.on ? '' : 'none';
        g.metric.style.display = g.on ? '' : 'none';
        g.v.textContent = pct(cdf(thr, g.mu, g.sd));
      });
    }

    range.addEventListener('input', function () { thr = Number(range.value); paint(); });
    paint();
  }

  function boot() { document.querySelectorAll('[data-tsim]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
