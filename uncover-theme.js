/* UNCOVER theme — design only. Gentle fade-in on scroll; on phones, long
   text blocks fold behind "더 보기" and card rows show a swipe hint.
   No text is removed or changed. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = matchMedia('(max-width: 768px)').matches;

  if (phone) {
    // keep the first two paragraphs of a text block, fold the rest
    document.querySelectorAll('.content-text').forEach(function (box) {
      var ps = Array.prototype.filter.call(box.children, function (el) { return el.tagName === 'P'; });
      if (ps.length < 3) return;
      var rest = ps.slice(2);
      rest.forEach(function (p) { p.classList.add('u-folded'); });
      var b = document.createElement('button'); b.type = 'button'; b.className = 'u-more'; b.textContent = '더 보기';
      b.addEventListener('click', function () {
        var open = b.classList.toggle('open');
        rest.forEach(function (p) { p.classList.toggle('u-folded', !open); });
        b.textContent = open ? '접기' : '더 보기';
      });
      rest[rest.length - 1].after(b);
    });
    // card rows: hint that they scroll sideways
    document.querySelectorAll('.features-grid, .cards-grid, .progressive-photo-grid, .fitting-lens-photos, .distortion-photos-exp').forEach(function (g) {
      if (g.children.length < 2) return;
      var h = document.createElement('span'); h.className = 'u-hint'; h.textContent = 'SWIPE →'; g.after(h);
    });
  }


  // YouTube: show a still with a play button. On the live site it plays in place;
  // where embedding is not possible (previews), the click opens YouTube instead.
  var canEmbed = /(^|\.)uncoveroptic\.(kr|co\.kr)$/.test(location.hostname) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  document.querySelectorAll('.why-video iframe[src*="youtube.com/embed/"]').forEach(function (f) {
    var id = (f.getAttribute('src').match(/embed\/([A-Za-z0-9_-]+)/) || [])[1]; if (!id) return;
    var a = document.createElement('a');
    a.className = 'u-yt'; a.href = 'https://www.youtube.com/watch?v=' + id; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', '영상 재생: ' + (f.getAttribute('title') || 'YouTube'));
    var img = new Image(); img.alt = ''; img.src = 'images/yt-' + id + '.jpg';
    img.onerror = function () { img.onerror = null; img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; };
    var play = document.createElement('span'); play.className = 'u-yt-play';
    a.appendChild(img); a.appendChild(play);
    a.addEventListener('click', function (e) {
      if (!canEmbed) return;
      e.preventDefault();
      var nf = document.createElement('iframe');
      nf.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
      nf.title = f.getAttribute('title') || 'YouTube'; nf.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; nf.allowFullscreen = true;
      a.replaceWith(nf);
    });
    f.replaceWith(a);
  });

  if (reduce || !('IntersectionObserver' in window)) return;
  var sel = '.section-title, .content-block, .info-card, .cta-section .container, [class*="-photo"], .contact-info, .contact-grid > *';
  if (!phone) sel += ', .feature-card';
  var items = document.querySelectorAll(sel);
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('u-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { el.classList.add('u-reveal'); io.observe(el); });
})();

// fine lens cursor (desktop only)
(function () { var s = document.createElement('script'); s.src = 'uncover-cursor.js'; s.defer = true; document.body.appendChild(s); })();
