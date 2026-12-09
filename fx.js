/* HomeRenoWatch live — landing effects (library components, applied on the landing page only).
   hv-magnetic-cta: the primary CTA eases toward the pointer and springs back.
   sr-image-unveil: step photos clip-unveil when they scroll into view.
   ba-slider: the planner promo before/after slider (drag + range, starts at 50%). */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hv-magnetic-cta
  var cta = document.querySelector('.btn-magnetic');
  if (cta && !reduced && window.matchMedia('(hover:hover)').matches) {
    var raf = null;
    cta.addEventListener('pointermove', function (e) {
      var r = cta.getBoundingClientRect();
      var dx = (e.clientX - r.left - r.width / 2) / r.width;
      var dy = (e.clientY - r.top - r.height / 2) / r.height;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        cta.style.transform = 'translate(' + (dx * 6).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px)';
      });
    });
    cta.addEventListener('pointerleave', function () {
      if (raf) cancelAnimationFrame(raf);
      cta.style.transform = '';
    });
  }

  // sr-image-unveil
  var unveils = document.querySelectorAll('.unveil');
  if (unveils.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      unveils.forEach(function (el) { el.classList.add('seen'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
        });
      }, { threshold: 0.25 });
      unveils.forEach(function (el) { io.observe(el); });
    }
  }

  // ba-slider (planner promo)
  var stage = document.querySelector('.ba-demo');
  var range = document.querySelector('.ba-range');
  if (stage && range) {
    var setP = function (v) {
      v = Math.max(0, Math.min(100, Math.round(v)));
      stage.style.setProperty('--p', v + '%');
      range.value = v;
    };
    setP(50);
    range.addEventListener('input', function () { setP(+range.value); });
    var dragging = false;
    var fromEvent = function (e) {
      var r = stage.getBoundingClientRect();
      setP((e.clientX - r.left) / r.width * 100);
    };
    stage.addEventListener('pointerdown', function (e) { dragging = true; stage.setPointerCapture(e.pointerId); fromEvent(e); });
    stage.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    stage.addEventListener('pointerup', function () { dragging = false; });
    stage.addEventListener('pointercancel', function () { dragging = false; });
  }
})();
