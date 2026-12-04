/* UNCOVER cursor — a fine lens ring that trails a small ink dot.
   Desktop mouse only; touch screens and reduced-motion keep the normal cursor.
   Over links/buttons the ring opens up; over the 3D lens it reads "DRAG";
   over videos "PLAY". Inverts colour so it reads on light and dark areas. */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var css = document.createElement('style');
  css.textContent =
    'html.u-cur,html.u-cur *{cursor:none!important}' +
    'html.u-cur input,html.u-cur textarea,html.u-cur select{cursor:auto!important}' +
    '.u-cur-dot,.u-cur-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;mix-blend-mode:difference;opacity:0;transition:opacity .3s}' +
    '.u-cur-dot{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff}' +
    '.u-cur-ring{width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;border:1px solid rgba(255,255,255,.9);' +
      'display:grid;place-items:center;transition:opacity .3s,width .45s cubic-bezier(.22,1,.36,1),height .45s cubic-bezier(.22,1,.36,1),margin .45s cubic-bezier(.22,1,.36,1),background-color .35s,border-color .35s}' +
    '.u-cur-ring span{font:500 9.5px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;letter-spacing:.18em;color:#000;opacity:0;transition:opacity .25s;padding-left:.18em}' +
    'html.u-cur-on .u-cur-dot,html.u-cur-on .u-cur-ring{opacity:1}' +
    'html.u-cur-link .u-cur-ring{width:58px;height:58px;margin:-29px 0 0 -29px;background-color:transparent}' +
    'html.u-cur-link .u-cur-dot{opacity:0}' +
    'html.u-cur-label .u-cur-ring{width:76px;height:76px;margin:-38px 0 0 -38px;background-color:#fff;border-color:#fff}' +
    'html.u-cur-label .u-cur-ring span{opacity:1}' +
    'html.u-cur-label .u-cur-dot{opacity:0}' +
    'html.u-cur-down .u-cur-ring{transform:scale(.82)}';
  document.head.appendChild(css);

  var dot = document.createElement('div'); dot.className = 'u-cur-dot';
  var ring = document.createElement('div'); ring.className = 'u-cur-ring';
  var label = document.createElement('span'); ring.appendChild(label);
  document.body.appendChild(ring); document.body.appendChild(dot);
  var root = document.documentElement; root.classList.add('u-cur');

  var mx = -100, my = -100, rx = -100, ry = -100, started = false;
  addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!started) { rx = mx; ry = my; started = true; }
    root.classList.add('u-cur-on');
    dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    var t = e.target.closest ? e.target : null;
    var lbl = t && t.closest('#lensStage') ? 'DRAG' : (t && t.closest('.film-media, .u-yt, .why-video') ? 'PLAY' : '');
    var link = !lbl && t && t.closest('a, button, [role="button"], label, summary, .dock-toggle, .sidebar-toggle');
    root.classList.toggle('u-cur-label', !!lbl); label.textContent = lbl;
    root.classList.toggle('u-cur-link', !!link);
  }, { passive: true });
  document.addEventListener('mouseleave', function () { root.classList.remove('u-cur-on'); });
  addEventListener('mousedown', function () { root.classList.add('u-cur-down'); });
  addEventListener('mouseup', function () { root.classList.remove('u-cur-down'); });

  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();
})();
