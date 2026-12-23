(function () {
  const POST_ID = 'pinned-2026-12-18';
  const $ = id => document.getElementById(id);
  const cfg = window.DOEY_CONFIG || {};
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
  const T = s => (window.T ? window.T(s) : s);
  const fmtDate = d => new Intl.DateTimeFormat(document.documentElement.lang || 'ar', { dateStyle: 'medium', timeStyle: 'short' }).format(d);
  const store = {
    get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  let sb, user = null, owner = false, liked = false;

  $('commentName').value = store.get('doey_name');
  if (!configured) {
    $('backendNote').hidden = false; $('likeBtn').disabled = true; $('commentForm').hidden = true;
    $('ownerBtn').hidden = true;
    return;
  }
  sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey,
    { auth: { persistSession: true, autoRefreshToken: true } });
  window.DOEY_API = { sb, ensureSession: () => ensureSession(), user: () => user };

  // جلسة مجهولة صامتة تُنشأ عند أول إعجاب أو تعليق فقط (بدون أي شاشة دخول)
  async function ensureSession() {
    if (user) return true;
    const { data, error } = await sb.auth.signInAnonymously();
    if (error) return false;
    user = data.user; return true;
  }
  function renderUI() {
    $('likeBtn').setAttribute('aria-pressed', String(liked));
    $('likeBtn').querySelector('.heart').textContent = liked ? '♥' : '♡';
    $('likeBtn').classList.toggle('on', liked);
    $('ownerBtn').textContent = T(owner ? 'خروج المالك' : 'دخول المالك');
    $('commentName').hidden = owner;
    $('commentName').required = !owner;
  }
  async function loadLikes() {
    const { data } = await sb.rpc('like_count', { p: POST_ID });
    $('likeCount').textContent = data || 0;
    liked = false;
    if (user) {
      const r = await sb.from('post_likes').select('post_id').eq('post_id', POST_ID).maybeSingle();
      liked = !!r.data;
    }
    renderUI();
  }
  async function loadComments() {
    const { data, error } = await sb.from('comments').select('id,user_id,author_name,body,created_at')
      .eq('post_id', POST_ID).order('created_at', { ascending: true }).limit(200);
    const ul = $('commentList'); ul.textContent = '';
    if (error) { $('commentCount').textContent = T('تعذّر تحميل التعليقات'); return; }
    $('commentCount').textContent = data.length + ' ' + T('تعليق');
    data.forEach(c => {
      const li = document.createElement('li'); li.className = 'comment';
      const head = document.createElement('div'); head.className = 'c-head';
      const name = document.createElement('strong'); name.textContent = c.author_name;
      const time = document.createElement('time'); time.textContent = fmtDate(new Date(c.created_at));
      head.append(name, time);
      if (user && (user.id === c.user_id || owner)) {
        const del = document.createElement('button'); del.type = 'button'; del.className = 'c-del'; del.textContent = T('حذف');
        del.setAttribute('aria-label', T('حذف تعليق') + ' ' + c.author_name);
        del.addEventListener('click', async () => { await sb.from('comments').delete().eq('id', c.id); loadComments(); });
        head.append(del);
      }
      const body = document.createElement('p'); body.textContent = c.body;
      li.append(head, body); ul.append(li);
    });
  }
  async function setUser(u) {
    user = u; owner = false;
    if (user) { const r = await sb.rpc('is_owner'); owner = r.data === true; }
    await loadLikes(); await loadComments();
  }

  $('likeBtn').addEventListener('click', async () => {
    $('likeBtn').disabled = true;
    if (await ensureSession()) {
      if (liked) await sb.from('post_likes').delete().eq('post_id', POST_ID);
      else await sb.from('post_likes').insert({ post_id: POST_ID });
      await loadLikes();
    }
    $('likeBtn').disabled = false;
  });

  $('commentForm').addEventListener('submit', async e => {
    e.preventDefault();
    const text = $('commentText').value.trim();
    const name = owner ? 'Doey' : $('commentName').value.trim();
    if (!text || !name) return;
    $('commentSubmit').disabled = true;
    let ok = await ensureSession();
    let error = null;
    if (ok) ({ error } = await sb.from('comments').insert({ post_id: POST_ID, body: text, author_name: name }));
    $('commentError').textContent = (!ok || error) ? T('تعذّر النشر. جرّب اسماً آخر أو انتظر قليلاً (الحد 3 تعليقات في الدقيقة).') : '';
    if (ok && !error) { store.set('doey_name', name); $('commentText').value = ''; await loadComments(); }
    $('commentSubmit').disabled = false;
  });

  // ---- دخول المالك (لحذف التعليقات فقط) ----
  const dlg = $('authDialog'), form = $('authForm'), msg = $('authMsg');
  $('ownerBtn').addEventListener('click', async () => {
    if (owner) { await sb.auth.signOut(); return; }
    msg.textContent = ''; dlg.showModal();
  });
  $('authClose').addEventListener('click', () => dlg.close());
  form.addEventListener('submit', async e => {
    e.preventDefault(); msg.textContent = ''; $('authSubmit').disabled = true;
    const { error } = await sb.auth.signInWithPassword({ email: $('a_email').value.trim(), password: $('a_password').value });
    if (error) msg.textContent = T('بيانات الدخول غير صحيحة.'); else { dlg.close(); form.reset(); }
    $('authSubmit').disabled = false;
  });

  document.addEventListener('langchange', () => { renderUI(); loadComments(); });
  sb.auth.onAuthStateChange((event, session) => { setUser(session ? session.user : null); });
  sb.auth.getSession().then(({ data }) => setUser(data.session ? data.session.user : null));
})();
