// أضف رسماتك هنا: ضع الصور في مجلد gallery/ ثم أضف سطراً لكل صورة.
// مثال:
//   { src: "gallery/drawing1.webp", thumb: "gallery/drawing1-thumb.webp", title: { ar: "رسمتي الأولى", en: "My first drawing", es: "Mi primer dibujo" } },
window.DOEY_GALLERY = [
  { src: "gallery/doey-and-shadow.webp", thumb: "gallery/doey-and-shadow-thumb.webp", title: { ar: "Doey والمخلوق المظلم", en: "Doey and the shadow creature", es: "Doey y la criatura sombría" } },
  { src: "gallery/doey-and-boxy-boo.webp", thumb: "gallery/doey-and-boxy-boo-thumb.webp", title: { ar: "Doey وبوكسي بو", en: "Doey and Boxy Boo", es: "Doey y Boxy Boo" } },
  { src: "gallery/doey-sunglasses.webp", thumb: "gallery/doey-sunglasses-thumb.webp", title: { ar: "Doey بالنظارة الشمسية", en: "Doey with sunglasses", es: "Doey con gafas de sol" } },
  { src: "gallery/top-hat-character.webp", thumb: "gallery/top-hat-character-thumb.webp", title: { ar: "الشخصية ذات القبعة السوداء", en: "The top hat character", es: "El personaje del sombrero de copa" } },
  { src: "gallery/black-and-white-portrait.webp", thumb: "gallery/black-and-white-portrait-thumb.webp", title: { ar: "بورتريه بالأبيض والأسود", en: "Black and white portrait", es: "Retrato en blanco y negro" } },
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
      const im = document.createElement('img'); im.src = it.thumb || it.src; im.width = 520; im.height = 520; im.alt = title(it); im.loading = 'lazy'; im.decoding = 'async';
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
