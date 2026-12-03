(function () {
  'use strict';
  var box = document.getElementById('lightbox');
  var img = document.getElementById('lightboxImage');
  var closeBtn = document.getElementById('lightboxClose');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  if (!box || !img || !items.length) return;

  var index = 0, lastFocus = null;

  var prev = document.createElement('button');
  prev.type = 'button'; prev.className = 'lightbox-nav prev'; prev.setAttribute('aria-label', 'Previous photo'); prev.innerHTML = '&#8249;';
  var next = document.createElement('button');
  next.type = 'button'; next.className = 'lightbox-nav next'; next.setAttribute('aria-label', 'Next photo'); next.innerHTML = '&#8250;';
  var count = document.createElement('div');
  count.className = 'lightbox-count'; count.setAttribute('aria-live', 'polite');
  box.appendChild(prev); box.appendChild(next); box.appendChild(count);

  function show(i) {
    index = (i + items.length) % items.length;
    var src = items[index].querySelector('img');
    if (!src) return;
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    count.textContent = (index + 1) + ' / ' + items.length;
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-locked');
    closeBtn.focus();
  }
  function close() {
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-locked');
    img.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (it, i) {
    it.setAttribute('aria-label', 'Open photo ' + (i + 1));
    it.addEventListener('click', function () { open(i); });
  });
  closeBtn.addEventListener('click', close);
  prev.addEventListener('click', function (e) { e.stopPropagation(); show(index - 1); });
  next.addEventListener('click', function (e) { e.stopPropagation(); show(index + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });

  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });

  /* Swipe on touch screens */
  var sx = 0, sy = 0;
  box.addEventListener('touchstart', function (e) {
    sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY;
  }, { passive: true });
  box.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
