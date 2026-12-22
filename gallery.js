// أضف رسماتك هنا: ضع الصور في مجلد gallery/ ثم أضف سطراً لكل صورة.
// مثال:
//   { src: "gallery/drawing1.webp", title: { ar: "رسمتي الأولى", en: "My first drawing", es: "Mi primer dibujo" } },
window.DOEY_GALLERY = [
];

(function () {
  const grid = document.getElementById('galleryGrid'), empty = document.getElementById('galleryEmpty');
  const items = window.DOEY_GALLERY || [];
  const lang = () => document.documentElement.lang || 'ar';
  const title = it => (typeof it.title === 'string' ? it.title : (it.title && (it.title[lang()] || it.title.ar)) || '');
  const dlg = document.getElementById('lightbox'), img = document.getElementById('lbImg'), cap = document.getElementById('lbCap');
  function render() {
    grid.textContent = ''; empty.hidden = items.length > 0;
    items.forEach(it => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gallery-item';
      b.setAttribute('aria-label', title(it) || 'drawing');
      const im = document.createElement('img'); im.src = it.src; im.alt = title(it); im.loading = 'lazy'; im.decoding = 'async';
      b.append(im);
      b.addEventListener('click', () => { img.src = it.src; img.alt = title(it); cap.textContent = title(it); dlg.showModal(); });
      grid.append(b);
    });
  }
  document.getElementById('lbClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  render();
  document.addEventListener('langchange', render);
})();
