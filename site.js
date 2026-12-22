const T = s => (window.T ? window.T(s) : s);
const copyButton = document.getElementById('copyDiscord');
    const status = document.getElementById('copyStatus');
    const USER = 'doey55_42625';
    let timer;
    async function copyText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
      } catch (e) {}
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      return ok;
    }
    copyButton.addEventListener('click', async () => {
      const ok = await copyText(USER);
      status.textContent = ok ? T('تم نسخ اسم المستخدم ✓') : T('تعذّر النسخ، اسم المستخدم:') + ' ' + USER;
      clearTimeout(timer);
      timer = setTimeout(() => status.textContent = USER, 2500);
    });

    // Arabic-friendly text normalization so search ignores diacritics and spelling variants
    const norm = t => t.toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim();

    function bindSearch(formId, inputId, listId, emptyId) {
      const form = document.getElementById(formId);
      const input = document.getElementById(inputId);
      const clear = form.querySelector('.search-clear');
      const cards = [...document.querySelectorAll('#' + listId + ' .card')];
      const empty = document.getElementById(emptyId);
      const index = cards.map(c => norm(c.textContent + ' ' + (c.dataset.search || '')));
      function run() {
        const words = norm(input.value).split(' ').filter(Boolean);
        let visible = 0;
        cards.forEach((c, i) => {
          const match = words.every(w => index[i].includes(w));
          c.hidden = !match;
          if (match) visible++;
        });
        empty.style.display = visible ? 'none' : 'block';
        clear.hidden = !input.value;
      }
      input.addEventListener('input', run);
      form.addEventListener('submit', e => { e.preventDefault(); run(); input.blur(); });
      clear.addEventListener('click', () => { input.value = ''; run(); input.focus(); });
    }
    bindSearch('projectForm', 'projectSearch', 'projectList', 'noProjects');
    bindSearch('gameForm', 'gameSearch', 'gameList', 'noGames');

    // highlight the nav link of the section in view
    const links = [...document.querySelectorAll('nav a')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.removeAttribute('aria-current')), map.get(e.target.id)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });

// ---- toast / back to top / share ----
(function () {
  const toast = document.getElementById('toast'); let t;
  window.showToast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(t); t = setTimeout(() => toast.classList.remove('show'), 2200); };
  const top = document.getElementById('toTop');
  addEventListener('scroll', () => { top.hidden = scrollY < 700; }, { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
  const share = document.getElementById('shareBtn');
  if (share) share.addEventListener('click', async () => {
    const url = location.origin + location.pathname + '#posts';
    try { if (navigator.share) { await navigator.share({ title: 'Doey', url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); showToast(T('تم نسخ رابط المنشور ✓')); } catch (e) { showToast(url); }
  });
  // copyright link in footer opens the notice
  if (location.hash === '#copyright') { const d = document.querySelector('.legal'); if (d) d.open = true; }
})();
