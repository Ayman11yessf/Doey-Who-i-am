(function(){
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
const links = [...document.querySelectorAll('nav a')];
const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver(entries => {
entries.forEach(e => {
if (e.isIntersecting) links.forEach(a => a.removeAttribute('aria-current')), map.get(e.target.id)?.setAttribute('aria-current', 'true');
});
}, { rootMargin: '-30% 0px -60% 0px' });
map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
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
if (location.hash === '#copyright') { const d = document.querySelector('.legal'); if (d) d.open = true; }
})();
(function () {
const btn = document.getElementById('menuBtn'), hdr = document.querySelector('header');
if (!btn) return;
const set = o => { hdr.classList.toggle('menu-open', o); btn.setAttribute('aria-expanded', String(o)); btn.querySelector('.menu-ico').textContent = o ? '✕' : '☰'; };
btn.addEventListener('click', () => set(!hdr.classList.contains('menu-open')));
document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => set(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
document.addEventListener('click', e => { if (!hdr.contains(e.target)) set(false); });
matchMedia('(min-width:1101px)').addEventListener('change', e => { if (e.matches) set(false); });
})();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
(function () {
const D = {"الموقع الرسمي لـ Doey — تابع حساباتي واكتشف مشاريعي.": ["Doey's official website — follow my accounts and discover my projects.", "Sitio oficial de Doey: sigue mis cuentas y descubre mis proyectos."], "Doey | الموقع الرسمي": ["Doey | Official website", "Doey | Sitio oficial"], "تخطَّ إلى المحتوى": ["Skip to content", "Saltar al contenido"], "التنقل": ["Navigation", "Navegación"], "الرئيسية": ["Home", "Inicio"], "حساباتي": ["My accounts", "Mis cuentas"], "منشورات": ["Posts", "Publicaciones"], "معرض رسوماتي": ["My art gallery", "Mi galería de arte"], "مشاريعي": ["My projects", "Mis proyectos"], "الألعاب": ["Games", "Juegos"], "روابط الألعاب": ["Game links", "Enlaces de juegos"], "اللغة": ["Language", "Idioma"], "أهلاً بك في موقعي الرسمي": ["Welcome to my official website", "Bienvenido a mi sitio oficial"], "أنا": ["I'm", "Soy"], "مرحباً بك! يسعدني وجودك هنا. يمكنك متابعة حساباتي على منصات التواصل الاجتماعي، واكتشاف مشاريعي وأعمالي في مكان واحد. 💙": ["Hi there! I'm glad you're here. You can follow my social accounts and discover my projects and work in one place. 💙", "¡Hola! Me alegra que estés aquí. Puedes seguir mis redes sociales y descubrir mis proyectos y trabajos en un solo lugar. 💙"], "تواصل معي": ["Contact me", "Contáctame"], "حساباتي الرسمية": ["My official accounts", "Mis cuentas oficiales"], "تابعني على منصات التواصل الاجتماعي.": ["Follow me on social media.", "Sígueme en las redes sociales."], "تابع صفحتي للاطلاع على آخر المنشورات والتحديثات.": ["Follow my page for the latest posts and updates.", "Sigue mi página para ver las últimas publicaciones y novedades."], "زيارة الصفحة": ["Visit page", "Visitar página"], "(يفتح في نافذة جديدة)": ["(opens in a new window)", "(se abre en una ventana nueva)"], "شاهد الفيديوهات والمحتوى الذي أقدمه على قناتي.": ["Watch the videos and content I make on my channel.", "Mira los videos y el contenido que hago en mi canal."], "زيارة القناة": ["Visit channel", "Visitar canal"], "يمكنك العثور عليّ باستخدام اسم المستخدم الخاص بي.": ["You can find me using my username.", "Puedes encontrarme con mi nombre de usuario."], "نسخ اسم المستخدم": ["Copy username", "Copiar usuario"], "آخر الأخبار": ["Latest news", "Últimas novedades"], "منشوراتي المهمة من صفحاتي.": ["My important posts from my pages.", "Mis publicaciones importantes de mis páginas."], "📌 منشور مثبث جديد لتعريف عن نفسي 📌 انا دوي ✨ ( شخصية من عالم بوبي بلايتايم ) ✨ رسام موهوب (في طور التطور ) ✨ موقعي الخاص فيه جميع صفحاتي على مواقع التواصل الإجتماعي ( سيتحدث كل يوم 👀) ✨💙 اهلا بالجميع في صفحتي 👀✨💙 18/12/2026 📌✨": ["📌 New pinned post to introduce myself 📌\nI'm Doey ✨ (a character from the Poppy Playtime world) ✨\nA talented artist (still growing) ✨\nMy own website has all my social media pages (updated every day 👀) ✨💙\nWelcome everyone to my page 👀✨💙\n18/12/2026 📌✨", "📌 Nueva publicación fijada para presentarme 📌\nSoy Doey ✨ (un personaje del mundo de Poppy Playtime) ✨\nArtista con talento (en desarrollo) ✨\nMi sitio web tiene todas mis páginas de redes sociales (¡se actualiza cada día! 👀) ✨💙\nBienvenidos todos a mi página 👀✨💙\n18/12/2026 📌✨"], "منشور من": ["Post from", "Publicación de"], "فيسبوك": ["Facebook", "Facebook"], "إعجاب": ["Like", "Me gusta"], "↗ مشاركة": ["↗ Share", "↗ Compartir"], "0 تعليق": ["0 comments", "0 comentarios"], "اكتب تعليقاً": ["Write a comment", "Escribe un comentario"], "اسمك": ["Your name", "Tu nombre"], "اسمك (يظهر مع تعليقك)": ["Your name (shown with your comment)", "Tu nombre (se muestra con tu comentario)"], "اكتب تعليقاً...": ["Write a comment...", "Escribe un comentario..."], "نشر التعليق": ["Post comment", "Publicar comentario"], "الإعجابات والتعليقات ستعمل بعد ربط الموقع بالخدمة (راجع SETUP-AR.txt).": ["Likes and comments will work once the site is connected to the service (see SETUP-AR.txt).", "Los me gusta y los comentarios funcionarán cuando el sitio esté conectado al servicio (ver SETUP-AR.txt)."], "رسوماتي": ["My art", "Mi arte"], "أعمالي الفنية. اضغط على أي رسمة لتكبيرها.": ["My artwork. Tap any drawing to enlarge it.", "Mis obras. Toca cualquier dibujo para ampliarlo."], "سيتم نشر رسوماتي هنا قريباً 🎨": ["My drawings will be posted here soon 🎨", "Mis dibujos se publicarán aquí pronto 🎨"], "أعمالي وإبداعي": ["My work and creativity", "Mi trabajo y creatividad"], "اكتشف المشاريع التي أعمل عليها.": ["Discover the projects I'm working on.", "Descubre los proyectos en los que trabajo."], "بحث": ["Search", "Buscar"], "ابحث عن مشروع...": ["Search for a project...", "Buscar un proyecto..."], "ابحث عن مشروع": ["Search for a project", "Buscar un proyecto"], "مسح البحث": ["Clear search", "Borrar búsqueda"], "مرحلة من تصميمي في لعبة Geometry Dash.": ["A level I designed in Geometry Dash.", "Un nivel diseñado por mí en Geometry Dash."], "مرحلة": ["Level", "Nivel"], "لم يتم العثور على مشروع يطابق بحثك.": ["No project matches your search.", "Ningún proyecto coincide con tu búsqueda."], "معلومات الألعاب": ["Game info", "Información de juegos"], "تعريف الألعاب": ["About the games", "Sobre los juegos"], "نبذة مختصرة عن الألعاب التي أهتم بها وأعمل على مشاريع مرتبطة بها.": ["A short overview of the games I care about and make projects for.", "Un breve resumen de los juegos que me interesan y para los que hago proyectos."], "ابحث عن لعبة...": ["Search for a game...", "Buscar un juego..."], "ابحث عن لعبة": ["Search for a game", "Buscar un juego"], "أيقونة لعبة Geometry Dash": ["Geometry Dash game icon", "Icono del juego Geometry Dash"], "لعبة منصات وإيقاع": ["Platformer and rhythm game", "Juego de plataformas y ritmo"], "Geometry Dash لعبة منصات تعتمد على الإيقاع، أنشأها المطوّر السويدي Robert Topala المعروف باسم RobTop، وتنشرها شركته RobTop Games. صدرت في 13 أغسطس 2013 على iOS وAndroid، ثم وصلت إلى Steam على الحاسوب في 22 ديسمبر 2014. تتحكم في مكعب (أيقونة) ينطلق تلقائياً عبر المرحلة، ودورك الوحيد هو التوقيت: تضغط أو تنقر لتقفز أو تطير فوق العوائق مع نغمات الموسيقى.": ["Geometry Dash is a rhythm-based platformer created by Swedish developer Robert Topala, known as RobTop, and published by his company RobTop Games. It launched on 13 August 2013 on iOS and Android, then reached Steam on PC on 22 December 2014. You control a cube (icon) that moves automatically through the level, and all you do is time it: tap or click to jump or fly over obstacles to the beat of the music.", "Geometry Dash es un juego de plataformas basado en el ritmo, creado por el desarrollador sueco Robert Topala, conocido como RobTop, y publicado por su empresa RobTop Games. Salió el 13 de agosto de 2013 en iOS y Android, y llegó a Steam en PC el 22 de diciembre de 2014. Controlas un cubo (icono) que avanza solo por el nivel, y lo único que haces es medir el momento: tocas o haces clic para saltar o volar sobre los obstáculos al ritmo de la música."], "التفاصيل الكاملة": ["Full details", "Detalles completos"], "لا تتوقف الأيقونة أبداً، وأي اصطدام بشوكة أو جدار يعيدك إلى بداية المرحلة، لذلك تعتمد اللعبة على الحفظ والتكرار والدقة. في وضع التمرين (Practice) تضع نقاط حفظ وتتدرّب على الأجزاء الصعبة، لكن إنهاء المرحلة بهذا الوضع لا يمنحك مكافآتها. وتتزامن العوائق والمؤثرات البصرية مع موسيقى كل مرحلة.": ["The icon never stops, and any collision with a spike or wall sends you back to the start of the level, so the game relies on memorization, repetition and precision. In Practice mode you place checkpoints and train on the hard parts, but finishing a level that way doesn't give you its rewards. Obstacles and visual effects are synced to each level's music.", "El icono nunca se detiene, y cualquier choque con un pincho o una pared te devuelve al inicio del nivel, por eso el juego se basa en memorizar, repetir y ser preciso. En el modo Práctica colocas puntos de control y entrenas las partes difíciles, pero terminar el nivel así no te da sus recompensas. Los obstáculos y los efectos visuales están sincronizados con la música de cada nivel."], "أوضاع اللعب (تتغير داخل المرحلة الواحدة عبر البوابات):": ["Game modes (they change within a single level through portals):", "Modos de juego (cambian dentro de un mismo nivel mediante portales):"], "المكعب الأساسي، تقفز به فوق العوائق": ["The basic cube; you jump over obstacles with it", "El cubo básico; saltas los obstáculos con él"], "سفينة تطير بالضغط المستمر وتهبط بتركه": ["A ship that flies while you hold and falls when you let go", "Una nave que vuela mientras mantienes pulsado y cae al soltar"], "كرة تقلب اتجاه الجاذبية بالضغط": ["A ball that flips the direction of gravity when you tap", "Una bola que invierte la gravedad al tocar"], "طبق طائر يقفز في الهواء عدة مرات بالنقر المتكرر": ["A flying saucer that jumps in mid-air several times with repeated taps", "Un platillo volador que salta varias veces en el aire con toques repetidos"], "موجة تتحرك بزاوية حادة صعوداً وهبوطاً": ["A wave that moves at sharp angles up and down", "Una onda que se mueve en ángulos agudos hacia arriba y abajo"], "روبوت تتحكم بارتفاع قفزته بمدة الضغط": ["A robot whose jump height depends on how long you press", "Un robot cuya altura de salto depende de cuánto tiempo pulses"], "عنكبوت ينتقل فوراً بين الأرض والسقف": ["A spider that teleports instantly between floor and ceiling", "Una araña que se teletransporta al instante entre el suelo y el techo"], "طائرة تقلب اتجاهها مع كل نقرة، وأُضيفت في التحديث 2.2": ["A copter that flips direction with every tap, added in update 2.2", "Un helicóptero que cambia de dirección con cada toque, añadido en la actualización 2.2"], "وتتنوع العناصر داخل المراحل: منصات وكرات قفز بألوان مختلفة لكل منها تأثير، وبوابات تغيّر الجاذبية والسرعة والحجم (Mini)، ووضع الشخصيتين معاً (Dual)، وبوابات الانتقال الفوري، وأجسام متحركة. وتُصنَّف المراحل بحسب الصعوبة من Easy وNormal وHard وHarder وInsane وصولاً إلى Demon، وهي الأصعب وتنقسم بدورها إلى مستويات.": ["Levels also have varied elements: pads and jump orbs of different colors, each with its own effect, portals that change gravity, speed and size (Mini), a two-characters-at-once mode (Dual), teleport portals, and moving objects. Levels are rated by difficulty from Easy, Normal, Hard, Harder and Insane up to Demon, the hardest, which is itself divided into levels.", "Los niveles también tienen elementos variados: plataformas y orbes de salto de distintos colores, cada uno con su efecto, portales que cambian la gravedad, la velocidad y el tamaño (Mini), un modo de dos personajes a la vez (Dual), portales de teletransporte y objetos en movimiento. Los niveles se clasifican por dificultad: Easy, Normal, Hard, Harder, Insane y hasta Demon, el más difícil, que a su vez se divide en niveles."], "تضم اللعبة أكثر من 20 مرحلة رسمية تبدأ بـ Stereo Madness، وتمنحك النجوم والأوربس والماس والعملات السرية. تفتح بها أيقونات وألواناً وأثراً لشخصيتك، كما تفتح إنجازات ومحتوى إضافياً. ومنذ التحديث 2.2 صارت هناك مراحل يومية وأسبوعية ومهام وغيرها من الأحداث.": ["The game has more than 20 official levels, starting with Stereo Madness, and gives you stars, orbs, diamonds and secret coins. You use them to unlock icons, colors and trails for your character, as well as achievements and extra content. Since update 2.2 there are also daily and weekly levels, quests and other events.", "El juego tiene más de 20 niveles oficiales, empezando por Stereo Madness, y te da estrellas, orbes, diamantes y monedas secretas. Con ellos desbloqueas iconos, colores y estelas para tu personaje, además de logros y contenido extra. Desde la actualización 2.2 también hay niveles diarios y semanales, misiones y otros eventos."], "أهم ما يميّزها محرّر المراحل. يمكنك بناء مرحلتك بنفسك من الأساس مع إضافة الموسيقى والتأثيرات والمشغّلات (Triggers)، ثم ترفعها للإنترنت ليلعبها الآخرون ويقيّموها. وقد يختار RobTop بعض المراحل المميزة ويمنحها نجوماً. ولهذا تضم اللعبة ملايين المراحل التي صنعها لاعبون من حول العالم.": ["Its best feature is the level editor. You can build your own level from scratch, adding music, effects and Triggers, then upload it online for others to play and rate. RobTop may pick some standout levels and award them stars. That's why the game has millions of levels made by players around the world.", "Su mejor característica es el editor de niveles. Puedes construir tu propio nivel desde cero, añadiendo música, efectos y Triggers, y subirlo a internet para que otros lo jueguen y lo valoren. RobTop puede elegir algunos niveles destacados y otorgarles estrellas. Por eso el juego tiene millones de niveles creados por jugadores de todo el mundo."], "التحديثات:": ["Updates:", "Actualizaciones:"], "أضاف التحديث 2.0 (أغسطس 2015) وضع الروبوت وعملات المستخدمين والملفات الشخصية، وأضاف 2.1 (يناير 2017) وضع العنكبوت. أما التحديث 2.2 (ديسمبر 2023) فهو الأكبر منذ سنوات، وجلب وضع المنصات (Platformer) الذي تتحرك فيه يميناً ويساراً بحرية، ومرحلة Dash الجديدة، وعشرات المشغّلات الجديدة للمحرر، ثم تتابعت عليه تحديثات فرعية مثل 2.205 و2.207.": ["Update 2.0 (August 2015) added the Robot mode, user coins and profiles, and 2.1 (January 2017) added the Spider mode. Update 2.2 (December 2023) is the biggest in years: it brought the Platformer mode, where you move freely left and right, the new level Dash, and dozens of new editor Triggers, followed by minor updates such as 2.205 and 2.207.", "La actualización 2.0 (agosto de 2015) añadió el modo Robot, las monedas de usuario y los perfiles, y la 2.1 (enero de 2017) añadió el modo Araña. La actualización 2.2 (diciembre de 2023) es la mayor en años: trajo el modo Platformer, donde te mueves libremente a izquierda y derecha, el nivel nuevo Dash y decenas de Triggers nuevos para el editor, seguida de actualizaciones menores como la 2.205 y la 2.207."], "تتوفر اللعبة على Steam وiOS وAndroid بسعر مدفوع، وتوجد نسخة Geometry Dash Lite مجانية بإعلانات ومحتوى أقل. وصدرت منها أيضاً أجزاء جانبية: Meltdown وWorld وSubZero. تختلف الأسعار بين المتاجر، فراجع المتجر قبل الشراء.": ["The game is available on Steam, iOS and Android as a paid game, and there is a free Geometry Dash Lite with ads and less content. Spin-offs have also been released: Meltdown, World and SubZero. Prices vary between stores, so check the store before buying.", "El juego está disponible en Steam, iOS y Android como juego de pago, y existe una versión gratuita, Geometry Dash Lite, con anuncios y menos contenido. También han salido juegos derivados: Meltdown, World y SubZero. Los precios varían entre tiendas, así que revisa la tienda antes de comprar."], "موسيقى وإيقاع": ["Music and rhythm", "Música y ritmo"], "محرر مراحل": ["Level editor", "Editor de niveles"], "8 أوضاع لعب": ["8 game modes", "8 modos de juego"], "وضع المنصات 2.2": ["Platformer mode 2.2", "Modo Platformer 2.2"], "أيقونة لعبة Poppy Playtime": ["Poppy Playtime game icon", "Icono del juego Poppy Playtime"], "لعبة رعب وألغاز بمنظور الشخص الأول": ["First-person horror and puzzle game", "Juego de terror y puzles en primera persona"], "Poppy Playtime لعبة رعب ومغامرات تطوّرها وتنشرها شركة Mob Entertainment، وتُلعب بمنظور الشخص الأول. تدور القصة داخل مصنع ألعاب مهجور تابع لشركة Playtime Co.، اختفى موظفوه قبل سنوات، وتعود إليه بصفتك موظفاً سابقاً بعد أن تصلك رسالة غامضة تدعوك لاكتشاف ما حدث. هناك تتحول الألعاب التي كانت رمزاً للمرح إلى مخلوقات مرعبة تطاردك في ممرات المصنع.": ["Poppy Playtime is a horror and adventure game developed and published by Mob Entertainment, played in first person. The story takes place inside an abandoned toy factory belonging to Playtime Co., whose employees vanished years ago, and you return as a former employee after receiving a mysterious letter inviting you to find out what happened. There, the toys that once symbolized fun turn into terrifying creatures that chase you through the factory halls.", "Poppy Playtime es un juego de terror y aventuras desarrollado y publicado por Mob Entertainment, que se juega en primera persona. La historia transcurre en una fábrica de juguetes abandonada de Playtime Co., cuyos empleados desaparecieron hace años, y vuelves como exempleado tras recibir una carta misteriosa que te invita a descubrir qué pasó. Allí, los juguetes que antes simbolizaban la diversión se convierten en criaturas aterradoras que te persiguen por los pasillos de la fábrica."], "أسلوب اللعب يقوم على الاستكشاف وحلّ الألغاز والهروب من المطاردات، وليس على القتال. أداتك الأساسية هي GrabPack، حقيبة ظهر بيدين قابلتين للمدّ تسحب بها الأشياء البعيدة وتوصّل الكهرباء وتفتح الأبواب، ويُضاف إليها في الفصول التالية أنواع جديدة من الأيدي وقدرات إضافية. وتُروى القصة عبر الأشرطة المسجّلة والملاحظات المتناثرة في المصنع. ومن أشهر شخصياتها بوبي، وهاغي واغي، وماما ليغ ليغز، وكات ناب، وكيسي ميسي، والبروتوتايب.": ["Gameplay is about exploring, solving puzzles and escaping chases, not combat. Your main tool is the GrabPack, a backpack with two extendable hands that grab distant objects, conduct electricity and open doors, with new hand types and abilities added in later chapters. The story is told through recorded tapes and notes scattered around the factory. Its best-known characters include Poppy, Huggy Wuggy, Mommy Long Legs, CatNap, Kissy Missy and the Prototype.", "El juego consiste en explorar, resolver puzles y escapar de persecuciones, no en combatir. Tu herramienta principal es la GrabPack, una mochila con dos manos extensibles que agarran objetos lejanos, conducen electricidad y abren puertas, y en los capítulos siguientes se añaden nuevos tipos de manos y habilidades. La historia se cuenta mediante cintas grabadas y notas repartidas por la fábrica. Entre sus personajes más conocidos están Poppy, Huggy Wuggy, Mommy Long Legs, CatNap, Kissy Missy y el Prototype."], "الفصول حتى الآن:": ["Chapters so far:", "Capítulos hasta ahora:"], "A Tight Squeeze — فصل البداية ويُعرّفك بهاغي واغي، وهو مجاني على المنصات الرئيسية": ["A Tight Squeeze — the opening chapter, introduces Huggy Wuggy, and is free on the main platforms", "A Tight Squeeze — el capítulo inicial, presenta a Huggy Wuggy y es gratis en las plataformas principales"], "Fly in a Web — يقدّم ماما ليغ ليغز ومنطقة Game Station": ["Fly in a Web — introduces Mommy Long Legs and the Game Station area", "Fly in a Web — presenta a Mommy Long Legs y la zona Game Station"], "Deep Sleep — يقدّم كات ناب والـ Smiling Critters": ["Deep Sleep — introduces CatNap and the Smiling Critters", "Deep Sleep — presenta a CatNap y a los Smiling Critters"], "يناير 2024": ["January 2024", "Enero de 2024"], "Safe Haven — يتعمّق أكثر في أسرار المصنع": ["Safe Haven — digs deeper into the factory's secrets", "Safe Haven — profundiza en los secretos de la fábrica"], "يناير 2025": ["January 2025", "Enero de 2025"], "Broken Things — تواجه فيه البروتوتايب، العقل المدبّر وراء الأحداث": ["Broken Things — you face the Prototype, the mastermind behind the events", "Broken Things — te enfrentas al Prototype, la mente maestra detrás de los sucesos"], "فبراير 2026": ["February 2026", "Febrero de 2026"], "تتوفر اللعبة على الحاسوب عبر Steam وEpic Games Store، وعلى PlayStation وXbox وNintendo Switch والجوال. وصل الفصل الخامس إلى الحاسوب في 18 فبراير 2026، ثم إلى المنصات الأخرى في 27 مايو 2026. تختلف الفصول في السعر والمنصة، فراجع المتجر قبل الشراء.": ["The game is available on PC via Steam and the Epic Games Store, and on PlayStation, Xbox, Nintendo Switch and mobile. Chapter 5 reached PC on 18 February 2026, then other platforms on 27 May 2026. Price and platform vary by chapter, so check the store before buying.", "El juego está disponible en PC a través de Steam y la Epic Games Store, y en PlayStation, Xbox, Nintendo Switch y móvil. El capítulo 5 llegó a PC el 18 de febrero de 2026 y a las demás plataformas el 27 de mayo de 2026. El precio y la plataforma varían según el capítulo, así que revisa la tienda antes de comprar."], "رعب": ["Horror", "Terror"], "ألغاز": ["Puzzles", "Puzles"], "منظور الشخص الأول": ["First person", "Primera persona"], "5 فصول": ["5 chapters", "5 capítulos"], "لم يتم العثور على لعبة تطابق بحثك.": ["No game matches your search.", "Ningún juego coincide con tu búsqueda."], "شكراً لزيارتك!": ["Thanks for visiting!", "¡Gracias por tu visita!"], "ترقّب المزيد من المشاريع والتحديثات قريباً.": ["Look out for more projects and updates soon.", "Pronto habrá más proyectos y novedades."], "تحميل": ["Download", "Descargar"], "روابط رسمية من متجر Google Play، مرتبة لكل لعبة.": ["Official Google Play links, ordered for each game.", "Enlaces oficiales de Google Play, ordenados para cada juego."], "اللعبة": ["Game", "Juego"], "النسخة الكاملة": ["Full version", "Versión completa"], "— Geometry Dash (يفتح في نافذة جديدة)": ["— Geometry Dash (opens in a new window)", "— Geometry Dash (se abre en una ventana nueva)"], "الفصول الخمسة بالترتيب": ["The five chapters in order", "Los cinco capítulos en orden"], "— الفصل 1 (يفتح في نافذة جديدة)": ["— Chapter 1 (opens in a new window)", "— Capítulo 1 (se abre en una ventana nueva)"], "— الفصل 2 (يفتح في نافذة جديدة)": ["— Chapter 2 (opens in a new window)", "— Capítulo 2 (se abre en una ventana nueva)"], "— الفصل 3 (يفتح في نافذة جديدة)": ["— Chapter 3 (opens in a new window)", "— Capítulo 3 (se abre en una ventana nueva)"], "— الفصل 4 (يفتح في نافذة جديدة)": ["— Chapter 4 (opens in a new window)", "— Capítulo 4 (se abre en una ventana nueva)"], "— الفصل 5 (يفتح في نافذة جديدة)": ["— Chapter 5 (opens in a new window)", "— Capítulo 5 (se abre en una ventana nueva)"], "نصيحة أمان: حمّل الألعاب من المتاجر الرسمية فقط، فالملفات المعدّلة أو المنسوخة من مواقع غير رسمية قد تحتوي على برمجيات ضارة وتخالف حقوق أصحاب اللعبة. قد تختلف الأسعار وتوفّر كل فصل حسب جهازك وبلدك.": ["Safety tip: download games only from official stores. Modified or pirated files from unofficial sites may contain malware and violate the rights of the game's owners. Prices and availability of each chapter may vary by device and country.", "Consejo de seguridad: descarga los juegos solo de tiendas oficiales. Los archivos modificados o copiados de sitios no oficiales pueden contener malware y violar los derechos de los dueños del juego. Los precios y la disponibilidad de cada capítulo pueden variar según tu dispositivo y país."], "— جميع الحقوق محفوظة للمحتوى الأصلي.": ["— All rights reserved for the original content.", "— Todos los derechos reservados para el contenido original."], "إشعار حقوق الطبع والنشر وإخلاء المسؤولية": ["Copyright notice and disclaimer", "Aviso de derechos de autor y descargo de responsabilidad"], "المحتوى الأصلي:": ["Original content:", "Contenido original:"], "النصوص والتصميم والرسومات التي أنشأها Doey في هذا الموقع محفوظة لصاحبها. يُمنع نسخها أو إعادة نشرها أو تعديلها أو استخدامها تجارياً دون إذن مكتوب مسبق، مع مراعاة الاستثناءات التي يجيزها القانون كالاقتباس المحدود مع ذكر المصدر.": ["The text, design and artwork created by Doey on this site are reserved to their author. Copying, republishing, modifying or using them commercially without prior written permission is prohibited, subject to exceptions allowed by law, such as limited quotation with attribution.", "Los textos, el diseño y las ilustraciones creados por Doey en este sitio están reservados a su autor. Se prohíbe copiarlos, republicarlos, modificarlos o usarlos comercialmente sin permiso previo por escrito, salvo las excepciones que permita la ley, como la cita limitada con indicación de la fuente."], "أعمال الغير:": ["Third-party works:", "Obras de terceros:"], "أسماء الألعاب وشعاراتها وصورها وشخصياتها (ومنها Geometry Dash © RobTop Games AB، وPoppy Playtime © Mob Entertainment) هي ملك لأصحابها الأصليين، وتُعرض هنا لأغراض التعريف والتعليق فقط. تبقى كل الحقوق لهم.": ["Game names, logos, images and characters (including Geometry Dash © RobTop Games AB and Poppy Playtime © Mob Entertainment) belong to their original owners and are shown here for identification and commentary only. All rights remain with them.", "Los nombres, logotipos, imágenes y personajes de los juegos (incluidos Geometry Dash © RobTop Games AB y Poppy Playtime © Mob Entertainment) pertenecen a sus propietarios originales y se muestran aquí solo con fines de identificación y comentario. Todos los derechos quedan reservados para ellos."], "عدم الانتماء:": ["No affiliation:", "Sin afiliación:"], "هذا موقع شخصي غير ربحي، وليس رسمياً ولا تابعاً ولا مدعوماً من أي من الشركات المذكورة.": ["This is a personal, non-profit site. It is not official, affiliated with, or endorsed by any of the companies mentioned.", "Este es un sitio personal sin ánimo de lucro. No es oficial ni está afiliado ni respaldado por ninguna de las empresas mencionadas."], "وصف الألعاب:": ["Game descriptions:", "Descripciones de los juegos:"], "كُتب الوصف بصياغتي الخاصة اعتماداً على معلومات عامة، وقد تتغير تفاصيل الألعاب ومواعيدها ومنصاتها، فراجع المتاجر الرسمية للتأكد.": ["The descriptions are written in my own words from public information. Game details, dates and platforms may change, so check the official stores to be sure.", "Las descripciones están escritas con mis propias palabras a partir de información pública. Los detalles, fechas y plataformas de los juegos pueden cambiar, así que consulta las tiendas oficiales para confirmarlos."], "تعليقات الزوار:": ["Visitor comments:", "Comentarios de los visitantes:"], "كل تعليق يعبّر عن صاحبه وهو المسؤول عنه. أحتفظ بحق حذف أي تعليق مسيء أو مخالف أو منتهك لحقوق الغير دون إشعار.": ["Each comment expresses its author's views and they are responsible for it. I reserve the right to delete any offensive, infringing or rights-violating comment without notice.", "Cada comentario expresa la opinión de su autor, que es responsable de él. Me reservo el derecho de eliminar sin aviso cualquier comentario ofensivo, infractor o que vulnere derechos de terceros."], "طلبات الإزالة:": ["Removal requests:", "Solicitudes de retirada:"], "إن كنت صاحب حق وترى أن محتوى هنا يخالف حقوقك، راسلني عبر صفحتي على فيسبوك أو على ديسكورد (doey55_42625) وسأراجع الطلب وأتعامل معه سريعاً.": ["If you are a rights holder and believe content here infringes your rights, message me on my Facebook page or on Discord (doey55_42625) and I will review the request and handle it quickly.", "Si eres titular de derechos y crees que algún contenido de aquí infringe tus derechos, escríbeme en mi página de Facebook o en Discord (doey55_42625) y revisaré la solicitud y actuaré con rapidez."], "الروابط الخارجية:": ["External links:", "Enlaces externos:"], "لست مسؤولاً عن محتوى المواقع التي أرتبط بها أو سياساتها.": ["I am not responsible for the content or policies of the sites I link to.", "No soy responsable del contenido ni de las políticas de los sitios a los que enlazo."], "دخول المالك": ["Owner login", "Acceso del propietario"], "إغلاق": ["Close", "Cerrar"], "البريد الإلكتروني": ["Email", "Correo electrónico"], "كلمة المرور": ["Password", "Contraseña"], "دخول": ["Log in", "Entrar"], "عرض الرسمة": ["View drawing", "Ver dibujo"], "العودة للأعلى": ["Back to top", "Volver arriba"], "تعليق": ["comments", "comentarios"], "خروج المالك": ["Owner log out", "Cerrar sesión de propietario"], "حذف": ["Delete", "Eliminar"], "حذف تعليق": ["Delete comment by", "Eliminar comentario de"], "تعذّر تحميل التعليقات": ["Could not load comments", "No se pudieron cargar los comentarios"], "تعذّر النشر. جرّب اسماً آخر أو انتظر قليلاً (الحد 3 تعليقات في الدقيقة).": ["Could not post. Try another name or wait a moment (limit: 3 comments per minute).", "No se pudo publicar. Prueba otro nombre o espera un momento (límite: 3 comentarios por minuto)."], "بيانات الدخول غير صحيحة.": ["Incorrect login details.", "Datos de acceso incorrectos."], "تم نسخ اسم المستخدم ✓": ["Username copied ✓", "Usuario copiado ✓"], "تعذّر النسخ، اسم المستخدم:": ["Copy failed, username:", "No se pudo copiar, usuario:"], "تم نسخ رابط المنشور ✓": ["Post link copied ✓", "Enlace de la publicación copiado ✓"], "ما الجديد؟": ["What's new?", "¿Qué hay de nuevo?"], "تصويت التحديثات": ["Update poll", "Votación"], "التحديثات": ["Updates", "Actualizaciones"], "ما أُضيف وما تحسّن وما تغيّر في الموقع مع كل تحديث.": ["What was added, improved and changed on the site with every update.", "Lo que se añadió, mejoró y cambió en el sitio con cada actualización."], "شاركني القرار": ["Have your say", "Da tu opinión"], "تصويت للتحديثات القادمة للموقع": ["Vote for upcoming site updates", "Vota las próximas actualizaciones del sitio"], "اختر حتى 3 أفكار تريد أن أضيفها لاحقاً. الأكثر تصويتاً يُنفَّذ أولاً.": ["Pick up to 3 ideas you want me to add later. The most voted get built first.", "Elige hasta 3 ideas que quieras que añada después. Las más votadas se harán primero."], "سيعمل التصويت بعد ربط الموقع بالخدمة.": ["Voting will work once the site is connected to the service.", "La votación funcionará cuando el sitio esté conectado al servicio."], "أصواتك:": ["Your votes:", "Tus votos:"], "تم التصويت ✓": ["Voted ✓", "Votado ✓"], "صوّت": ["Vote", "Votar"], "أصوات": ["votes", "votos"], "وصلت للحد الأقصى (3 أصوات). ألغِ صوتاً لتختار غيره.": ["You reached the limit (3 votes). Remove a vote to choose another.", "Alcanzaste el límite (3 votos). Quita un voto para elegir otro."], "تعذّر تسجيل صوتك. حاول مرة أخرى.": ["Could not record your vote. Please try again.", "No se pudo registrar tu voto. Inténtalo de nuevo."], "القائمة": ["Menu", "Menú"], "اليوم الثالث من مرحلة Relax راح يتأجل الى ان انهي كل امتحاناتي و اعذروني اذ سحبت كله من الإمتحانات 👀✨": ["Day 3 of the Relax level is going to be postponed until I finish all my exams, and please excuse me as the exams have taken everything out of me 👀✨", "El día 3 del nivel Relax se pospone hasta que termine todos mis exámenes, y discúlpenme porque los exámenes me han dejado agotado 👀✨"], "الموقع نفسه": ["the website itself", "este mismo sitio web"], "Battle Royale — تنزل مع الجميع إلى خريطة كبيرة ويفوز آخر لاعب أو فريق يبقى حياً": ["Battle Royale — everyone drops onto a large map and the last player or team alive wins", "Battle Royale — todos aterrizan en un mapa grande y gana el último jugador o equipo con vida"], "Squad Fight — مواجهات سريعة بين فرق صغيرة": ["Squad Fight — fast clashes between small teams", "Squad Fight — enfrentamientos rápidos entre equipos pequeños"], "Hot Zone — مواجهات حول منطقة ساخنة في الخريطة": ["Hot Zone — fights around a hot zone on the map", "Hot Zone — combates alrededor de una zona caliente del mapa"], "أيقونة لعبة Blood Strike": ["Blood Strike game icon", "Icono del juego Blood Strike"], "لعبة إطلاق نار وباتل رويال للجوال": ["Mobile shooter and battle royale game", "Juego de disparos y battle royale para móvil"], "Blood Strike لعبة إطلاق نار من منظور الشخص الأول بنظام الباتل رويال، تطوّرها وتنشرها شركة NetEase Games، وهي مجانية (Free-to-play) مع مشتريات داخلية. صدرت عام 2023 على أندرويد وiOS، وتتوفر أيضاً نسخة تجريبية (Beta) على الحاسوب. صُمّمت للجوال أولاً، وتعمل بسلاسة حتى على الأجهزة المتواضعة التي ذاكرتها 2 جيجابايت.": ["Blood Strike is a first-person shooter with battle royale gameplay, developed and published by NetEase Games. It is free-to-play with in-app purchases. It launched in 2023 on Android and iOS, and a beta version is also available on PC. It was designed for phones first and runs smoothly even on modest devices with 2 GB of RAM.", "Blood Strike es un shooter en primera persona con jugabilidad de battle royale, desarrollado y publicado por NetEase Games. Es gratuito con compras dentro de la aplicación. Salió en 2023 en Android e iOS, y también hay una versión beta para PC. Fue diseñado primero para móviles y funciona con fluidez incluso en dispositivos modestos con 2 GB de RAM."], "تدور المعارك بين لاعبين حقيقيين. تختار شخصيتك من «الستريكرز» (Strikers)، ولكل شخصية قدرة خاصة تغيّر أسلوب لعبك، ثم تنزل إلى الخريطة وتجمع الأسلحة وتواجه الخصوم، ويمكنك تخصيص السلاح بالملحقات. وتستطيع تكوين فريق (Squad) مع أصدقائك بسهولة والدخول معاً في المعارك.": ["Battles are between real players. You pick your character from the \"Strikers\", each with a special ability that changes how you play, then drop into the map, collect weapons and fight opponents, and you can customize your weapon with attachments. You can also easily form a squad with your friends and jump into battles together.", "Los combates son entre jugadores reales. Eliges tu personaje entre los \"Strikers\", cada uno con una habilidad especial que cambia tu forma de jugar, luego aterrizas en el mapa, recoges armas y te enfrentas a rivales, y puedes personalizar tu arma con accesorios. También puedes formar fácilmente un escuadrón con tus amigos y entrar juntos en las partidas."], "أنماط اللعب:": ["Game modes:", "Modos de juego:"], "بعد الإطلاق أُضيفت أنماط وأحداث جديدة بشكل دوري، مثل Payday Rumble وBlock Strike بتصميم البكسل، وتعاونات مع مسلسلات أنمي مثل Attack on Titan وBLEACH وOne Punch Man. ووصل عدد لاعبيها إلى نحو 100 مليون حول العالم.": ["After launch, new modes and events were added regularly, such as Payday Rumble and the pixel-art Block Strike, along with collaborations with anime series like Attack on Titan, BLEACH and One Punch Man. Its player count has reached around 100 million worldwide.", "Tras el lanzamiento se añadieron periódicamente nuevos modos y eventos, como Payday Rumble y Block Strike con estética pixel art, además de colaboraciones con series de anime como Attack on Titan, BLEACH y One Punch Man. Su número de jugadores ha llegado a unos 100 millones en todo el mundo."], "للعامة: اللعبة سهلة البداية، فبعد تدريب قصير تختار النمط الذي يعجبك. وهي مناسبة لعمر 12 سنة فصاعداً بحسب App Store، وتحتوي على عنف قتالي ومشتريات داخلية، فيُفضّل أن يراقب الأهل أبناءهم.": ["For everyone: the game is easy to start, so after a short tutorial you pick the mode you like. It is suitable for ages 12 and up according to the App Store, and it contains combat violence and in-app purchases, so parents should keep an eye on their kids.", "Para todos: el juego es fácil de empezar, así que tras un breve tutorial eliges el modo que te guste. Es apto para mayores de 12 años según la App Store, y contiene violencia de combate y compras dentro de la aplicación, así que conviene que los padres supervisen a sus hijos."], "باتل رويال": ["Battle royale", "Battle royale"], "مجانية": ["Free", "Gratis"], "جوال وPC (Beta)": ["Mobile and PC (Beta)", "Móvil y PC (Beta)"], "سبع مدن وتسعة أنماط لعب": ["Seven cities and nine game modes", "Siete ciudades y nueve modos de juego"], "عشرات المركبات وأسلحة متنوعة": ["Dozens of vehicles and a variety of weapons", "Decenas de vehículos y armas variadas"], "حملة فردية مقسّمة إلى حلقات (Episodes) يُفتح بعضها بالشراء": ["A single-player campaign split into episodes, some unlocked by purchase", "Una campaña individual dividida en episodios, algunos se desbloquean con una compra"], "أونلاين: Team Deathmatch والاستيلاء على الراية (Capture the Swag) مع لوائح متصدرين وسيرفرات للاختيار": ["Online: Team Deathmatch and Capture the Swag, with leaderboards and servers to choose from", "En línea: Team Deathmatch y Capture the Swag, con tablas de clasificación y servidores a elegir"], "وضع مخصّص (Custom Mode) تصنع فيه فعالياتك بأي مزيج من المدن والأنماط والأسلحة والمركبات، ويُفتح بالشراء": ["A Custom Mode where you create your own events with any mix of cities, modes, weapons and vehicles, unlocked by purchase", "Un Modo Personalizado donde creas tus propios eventos con cualquier mezcla de ciudades, modos, armas y vehículos, que se desbloquea con una compra"], "أيقونة لعبة Payback 2": ["Payback 2 game icon", "Icono del juego Payback 2"], "لعبة أكشن وعالم مفتوح بمنظور الشخص الثالث": ["Third-person open-world action game", "Juego de acción de mundo abierto en tercera persona"], "Payback 2 (The Battle Sandbox) لعبة أكشن للجوال تُلعب بمنظور الشخص الثالث، من تطوير ونشر شركة Apex Designs، وهي الجزء الثاني من لعبة Payback الصادرة عام 2001. صدرت على iOS في 4 أكتوبر 2012 وصارت مجانية عام 2013، ثم وصلت إلى أندرويد في 10 أكتوبر 2014.": ["Payback 2 (The Battle Sandbox) is a third-person mobile action game developed and published by Apex Designs, and the sequel to Payback from 2001. It launched on iOS on 4 October 2012 and became free in 2013, then reached Android on 10 October 2014.", "Payback 2 (The Battle Sandbox) es un juego de acción para móvil en tercera persona, desarrollado y publicado por Apex Designs, y la secuela de Payback de 2001. Salió en iOS el 4 de octubre de 2012 y pasó a ser gratuito en 2013; llegó a Android el 10 de octubre de 2014."], "فكرتها قريبة من ألعاب «الساندبوكس» ذات الطابع الإجرامي: تتنقل في المدن مشياً أو بالسيارات والمروحيات، وتخوض مهمات ومعارك داخل مراحل قصيرة مليئة بالحركة. وفي الجزء الثاني زاد التركيز على اللعب الجماعي أكثر من الأول الذي كان فردياً فقط.": ["Its idea is close to crime-themed \"sandbox\" games: you move around cities on foot or by car and helicopter, and take on missions and fights in short, action-packed stages. The second game puts more emphasis on multiplayer than the first, which was single-player only.", "Su idea se acerca a los juegos \"sandbox\" de temática criminal: te mueves por las ciudades a pie, en coche o en helicóptero, y afrontas misiones y combates en fases cortas llenas de acción. La segunda entrega da más peso al multijugador que la primera, que era solo para un jugador."], "ماذا تقدّم اللعبة:": ["What the game offers:", "Qué ofrece el juego:"], "تلقت اللعبة تحديثاً كبيراً لتحسين الرسوميات في مايو 2015، ونالت اهتماماً من مواقع مثل Kotaku وThe Guardian.": ["The game received a major graphics update in May 2015 and drew attention from outlets such as Kotaku and The Guardian.", "El juego recibió una gran actualización gráfica en mayo de 2015 y llamó la atención de medios como Kotaku y The Guardian."], "للعامة: اللعبة مجانية مع مشتريات داخلية (عملات وإزالة الإعلانات وفتح الحلقات)، وهي مناسبة لعمر 12 سنة فصاعداً بحسب App Store، وفيها عنف خفيف ومواضيع إيحائية قليلة.": ["For everyone: the game is free with in-app purchases (coins, ad removal and unlocking episodes). It is suitable for ages 12 and up according to the App Store, with mild violence and a few suggestive themes.", "Para todos: el juego es gratuito con compras dentro de la aplicación (monedas, quitar anuncios y desbloquear episodios). Es apto para mayores de 12 años según la App Store, con violencia leve y algunos temas sugerentes."], "أكشن": ["Action", "Acción"], "عالم مفتوح": ["Open world", "Mundo abierto"], "أونلاين": ["Online", "En línea"], "رد": ["Reply", "Responder"], "الرد على": ["Replying to", "Respondiendo a"], "إلغاء": ["Cancel", "Cancelar"], "نسخ الرابط": ["Copy link", "Copiar enlace"], "واتساب": ["WhatsApp", "WhatsApp"], "إكس (تويتر)": ["X (Twitter)", "X (Twitter)"], "تيليجرام": ["Telegram", "Telegram"], "المزيد…": ["More…", "Más…"], "مشاركة المنشور": ["Share post", "Compartir publicación"], "مرحلة بلاتفورم جديدة من صنعي متاهة صعبة و مليئة بالعوائق": ["A new platformer level I made: a hard maze full of obstacles", "Un nuevo nivel de plataformas hecho por mí: un laberinto difícil lleno de obstáculos"], "معلومات المرحلة": ["Level info", "Información del nivel"], "النوع": ["Type", "Tipo"], "وضع المنصات (Platformer)": ["Platformer mode", "Modo plataformas (Platformer)"], "الفكرة": ["Concept", "Idea"], "متاهة صعبة مليئة بالعوائق": ["A hard maze full of obstacles", "Un laberinto difícil lleno de obstáculos"], "الصانع": ["Creator", "Creador"], "أعجب بتعليقك": ["liked your comment", "le gustó tu comentario"], "أنت مسجّل كمالك": ["You are signed in as the owner", "Has iniciado sesión como propietario"], "أهلاً بك! أكمل ملفك الشخصي": ["Welcome! Complete your profile", "¡Bienvenido! Completa tu perfil"], "الإشعارات": ["Notifications", "Notificaciones"], "الاسم الظاهر في تعليقاتك": ["Name shown on your comments", "Nombre que aparece en tus comentarios"], "الاسم من 2 إلى 20 حرفاً: عربي أو إنجليزي أو أرقام أو _ فقط.": ["Name must be 2 to 20 characters: Arabic, English, numbers or _ only.", "El nombre debe tener de 2 a 20 caracteres: solo árabe, inglés, números o _."], "الدخول عبر حساب Google الرسمي: لا نرى كلمة مرورك ولا نحفظها.": ["Sign in through your official Google account: we never see or store your password.", "Entra con tu cuenta oficial de Google: nunca vemos ni guardamos tu contraseña."], "الصورة غير صالحة. اختر صورة PNG أو JPG أو WEBP.": ["Invalid image. Choose a PNG, JPG or WEBP image.", "Imagen no válida. Elige una imagen PNG, JPG o WEBP."], "تسجيل الخروج": ["Log out", "Cerrar sesión"], "تسجيل الدخول بـ Google": ["Sign in with Google", "Iniciar sesión con Google"], "تعديل ملفي الشخصي": ["Edit my profile", "Editar mi perfil"], "تعذّر الحفظ. حاول مرة أخرى.": ["Could not save. Please try again.", "No se pudo guardar. Inténtalo de nuevo."], "تعذّر بدء تسجيل الدخول بـ Google. تأكد من إعداد الخدمة.": ["Could not start Google sign-in. Make sure the service is set up.", "No se pudo iniciar sesión con Google. Comprueba la configuración del servicio."], "تعذّر رفع الصورة. تأكد أن حجمها صغير.": ["Could not upload the image. Make sure it is small.", "No se pudo subir la imagen. Asegúrate de que sea pequeña."], "تعليم الكل كمقروء": ["Mark all as read", "Marcar todo como leído"], "تغيير الصورة": ["Change picture", "Cambiar foto"], "تم حفظ ملفك الشخصي ✓": ["Your profile was saved ✓", "Tu perfil se guardó ✓"], "جديد في الموقع:": ["New on the site:", "Novedad en el sitio:"], "حذف الصورة": ["Remove picture", "Quitar foto"], "حسابي": ["My account", "Mi cuenta"], "حفظ": ["Save", "Guardar"], "ردّ على تعليقك": ["replied to your comment", "respondió a tu comentario"], "زائر": ["A visitor", "Un visitante"], "سجّل الدخول لتحمي اسمك وتضيف صورة ووصفاً لحسابك، وتصلك إشعارات تعليقاتك.": ["Sign in to protect your name, add a picture and bio to your account, and get notified about your comments.", "Inicia sesión para proteger tu nombre, añadir una foto y una descripción a tu cuenta y recibir avisos de tus comentarios."], "عضو": ["Member", "Miembro"], "عضو مسجَّل": ["Registered member", "Miembro registrado"], "لا توجد إشعارات.": ["No notifications.", "No hay notificaciones."], "لا يوجد وصف بعد.": ["No bio yet.", "Aún no hay descripción."], "ملف عضو": ["Member profile", "Perfil de miembro"], "ملفي الشخصي": ["My profile", "Mi perfil"], "منشور جديد:": ["New post:", "Nueva publicación:"], "هذا الاسم محجوز.": ["This name is reserved.", "Este nombre está reservado."], "هذا الاسم مستخدم، اختر اسماً آخر.": ["This name is taken, choose another.", "Este nombre ya está en uso, elige otro."], "وصف قصير عنك (اختياري)": ["A short bio about you (optional)", "Una breve descripción tuya (opcional)"], "شاهد مع صديقك": ["Watch together", "Ver con un amigo"], "الأصدقاء": ["Friends", "Amigos"], "غرف المشاهدة": ["Watch rooms", "Salas de visualización"], "شاهد مع صديقك فيديوهات اليوتيوب": ["Watch YouTube videos with your friend", "Mira videos de YouTube con tu amigo"], "أنشئ غرفة والصق رابط فيديو يوتيوب، ثم ادعُ صديقك ليشاهد معك الفيديو نفسه في اللحظة نفسها.": ["Create a room and paste a YouTube link, then invite your friend to watch the same video at the same moment.", "Crea una sala y pega un enlace de YouTube; luego invita a tu amigo a ver el mismo video en el mismo momento."], "إنشاء غرفة": ["Create a room", "Crear una sala"], "الدخول إلى غرفة": ["Join a room", "Entrar a una sala"], "دخول غرف الأصدقاء": ["Friends’ rooms", "Salas de amigos"], "تعمل الغرف والأصدقاء بعد ربط الموقع بالخدمة.": ["Rooms and friends will work once the site is connected to the service.", "Las salas y los amigos funcionarán cuando el sitio esté conectado al servicio."], "أصدقاء الموقع": ["Site friends", "Amigos del sitio"], "أضف أصدقاءك باسم حسابهم هنا، وتظهر لك غرفهم في \"دخول غرف الأصدقاء\". الأصدقاء هنا هم أصدقاء حساباتك في هذا الموقع فقط.": ["Add your friends by their account name here, and their rooms appear under \"Friends’ rooms\". Friends here are only the friends from your accounts on this site.", "Añade a tus amigos por el nombre de su cuenta aquí y sus salas aparecerán en \"Salas de amigos\". Los amigos aquí son solo los de tus cuentas en este sitio."], "اسم الغرفة مستخدم، اختر اسماً آخر.": ["The room name is taken, choose another.", "El nombre de la sala ya está en uso, elige otro."], "اسم الغرفة من 2 إلى 30 حرفاً: عربي أو إنجليزي أو أرقام أو _ أو -.": ["Room name must be 2 to 30 characters: Arabic, English, numbers, _ or -.", "El nombre de la sala debe tener de 2 a 30 caracteres: árabe, inglés, números, _ o -."], "الغرفة الخاصة تحتاج كلمة مرور (4 أحرف على الأقل).": ["A private room needs a password (at least 4 characters).", "Una sala privada necesita contraseña (al menos 4 caracteres)."], "كلمة المرور من 4 إلى 40 حرفاً.": ["The password must be 4 to 40 characters.", "La contraseña debe tener de 4 a 40 caracteres."], "وصلت للحد الأقصى: غرفتان نشطتان. غادر غرفة أولاً.": ["Limit reached: two active rooms. Leave a room first.", "Límite alcanzado: dos salas activas. Sal de una sala primero."], "رابط يوتيوب غير صالح.": ["Invalid YouTube link.", "Enlace de YouTube no válido."], "اسمك غير متاح، اختر اسماً آخر.": ["Your name is not available, choose another.", "Tu nombre no está disponible, elige otro."], "تعذّر تنفيذ العملية. حاول مرة أخرى.": ["The operation failed. Please try again.", "No se pudo completar la operación. Inténtalo de nuevo."], "عامة (تظهر في قائمة الغرف)": ["Public (listed in the rooms list)", "Pública (aparece en la lista de salas)"], "خاصة (لا تظهر، تُفتح باسمها بالضبط وكلمة المرور)": ["Private (not listed; opened by its exact name and password)", "Privada (no aparece; se abre con su nombre exacto y contraseña)"], "إنشاء الغرفة": ["Create room", "Crear sala"], "تخصيص اسم الغرفة": ["Room name", "Nombre de la sala"], "تخصيص كلمة المرور (اختيارية للعامة، مطلوبة للخاصة)": ["Room password (optional for public, required for private)", "Contraseña de la sala (opcional si es pública, obligatoria si es privada)"], "عامة أو خاصة": ["Public or private", "Pública o privada"], "رابط الفيديو لكي تشاهده معاً (يوتيوب)": ["Video link to watch together (YouTube)", "Enlace del video para ver juntos (YouTube)"], "اسمك في الغرفة": ["Your name in the room", "Tu nombre en la sala"], "غرف الأصدقاء": ["Friends’ rooms", "Salas de amigos"], "ابحث عن غرفة باسمها...": ["Search for a room by name...", "Busca una sala por su nombre..."], "كلمة مرور الغرفة": ["Room password", "Contraseña de la sala"], "انضمام": ["Join", "Unirse"], "كلمة المرور غير صحيحة.": ["Wrong password.", "Contraseña incorrecta."], "محاولات كثيرة خاطئة. انتظر 10 دقائق.": ["Too many wrong attempts. Wait 10 minutes.", "Demasiados intentos fallidos. Espera 10 minutos."], "الغرفة ممتلئة.": ["The room is full.", "La sala está llena."], "الغرفة غير موجودة أو انتهت.": ["The room does not exist or has ended.", "La sala no existe o ha terminado."], "لا توجد غرف لأصدقائك الآن.": ["Your friends have no rooms right now.", "Tus amigos no tienen salas ahora."], "لا توجد غرف مطابقة. جرّب اسماً آخر أو أنشئ غرفتك.": ["No matching rooms. Try another name or create your own.", "No hay salas que coincidan. Prueba otro nombre o crea la tuya."], "عامة": ["Public", "Pública"], "خاصة": ["Private", "Privada"], "المضيف:": ["Host:", "Anfitrión:"], "مشاهد": ["viewers", "espectadores"], "سجّل الدخول بـ Google لترى غرف أصدقائك.": ["Sign in with Google to see your friends’ rooms.", "Inicia sesión con Google para ver las salas de tus amigos."], "تعذّر تحميل مشغّل يوتيوب. تحقق من اتصالك.": ["Could not load the YouTube player. Check your connection.", "No se pudo cargar el reproductor de YouTube. Revisa tu conexión."], "متصل ✓ التشغيل متزامن مع من في الغرفة": ["Connected ✓ playback is synced with everyone in the room", "Conectado ✓ la reproducción está sincronizada con todos en la sala"], "انقطع الاتصال، جارٍ إعادة المحاولة...": ["Disconnected, retrying...", "Conexión perdida, reintentando..."], "نسخ اسم الغرفة": ["Copy room name", "Copiar nombre de la sala"], "تم نسخ اسم الغرفة ✓": ["Room name copied ✓", "Nombre de la sala copiado ✓"], "مغادرة الغرفة": ["Leave room", "Salir de la sala"], "جارٍ الاتصال...": ["Connecting...", "Conectando..."], "إن لم يبدأ الفيديو تلقائياً اضغط تشغيل مرة واحدة. أي شخص في الغرفة يستطيع التشغيل والإيقاف والتقديم، ويغيّر المضيف وحده الفيديو.": ["If the video does not start automatically, press play once. Anyone in the room can play, pause and seek; only the host changes the video.", "Si el video no empieza solo, pulsa reproducir una vez. Cualquiera en la sala puede reproducir, pausar y avanzar; solo el anfitrión cambia el video."], "رابط فيديو يوتيوب جديد": ["New YouTube video link", "Nuevo enlace de video de YouTube"], "تغيير الفيديو": ["Change video", "Cambiar video"], "سجّل الدخول بحساب Google لإضافة الأصدقاء ومشاهدة غرفهم.": ["Sign in with your Google account to add friends and see their rooms.", "Inicia sesión con tu cuenta de Google para añadir amigos y ver sus salas."], "اسم صديقك كما يظهر في حسابه": ["Your friend’s name as shown on their account", "El nombre de tu amigo como aparece en su cuenta"], "إرسال طلب صداقة": ["Send friend request", "Enviar solicitud de amistad"], "تم إرسال طلب الصداقة ✓": ["Friend request sent ✓", "Solicitud de amistad enviada ✓"], "لا يوجد عضو بهذا الاسم.": ["No member has this name.", "Ningún miembro tiene este nombre."], "لا يمكنك إضافة نفسك.": ["You cannot add yourself.", "No puedes añadirte a ti mismo."], "بينكما طلب أو صداقة بالفعل.": ["There is already a request or friendship between you.", "Ya hay una solicitud o amistad entre ustedes."], "لديك طلبات كثيرة معلّقة.": ["You have too many pending requests.", "Tienes demasiadas solicitudes pendientes."], "أكمل ملفك الشخصي أولاً.": ["Complete your profile first.", "Completa primero tu perfil."], "طلبات صداقة وصلتك": ["Friend requests you received", "Solicitudes de amistad recibidas"], "أصدقائي": ["My friends", "Mis amigos"], "طلبات أرسلتها": ["Requests I sent", "Solicitudes enviadas"], "لا يوجد أصدقاء بعد. أرسل طلباً باسم صديقك.": ["No friends yet. Send a request using your friend’s name.", "Aún no hay amigos. Envía una solicitud con el nombre de tu amigo."], "قبول": ["Accept", "Aceptar"], "رفض": ["Decline", "Rechazar"], "إزالة": ["Remove", "Quitar"], "إلغاء الطلب": ["Cancel request", "Cancelar solicitud"], "أرسل لك طلب صداقة": ["sent you a friend request", "te envió una solicitud de amistad"], "قبل طلب صداقتك": ["accepted your friend request", "aceptó tu solicitud de amistad"], "إذا خرجت فلن تستطيع العودة لهذا الحساب وملفه الشخصي. متأكد؟": ["If you log out you will not be able to return to this account and its profile. Are you sure?", "Si sales, no podrás volver a esta cuenta ni a su perfil. ¿Seguro?"], "اسم المالك ثابت (Doey)، ويمكنك تغيير الصورة والوصف.": ["The owner name is fixed (Doey); you can change the picture and bio.", "El nombre del propietario es fijo (Doey); puedes cambiar la foto y la descripción."], "احفظ حسابك: اربطه بـ Google حتى لا تفقده عند تغيير الجهاز أو مسح بيانات المتصفح.": ["Save your account: link it to Google so you do not lose it when you change device or clear browser data.", "Guarda tu cuenta: vincúlala con Google para no perderla al cambiar de dispositivo o borrar los datos del navegador."], "إنشاء ملفي الشخصي": ["Create my profile", "Crear mi perfil"], "أنشئ ملفاً شخصياً بصورة ووصف واسم تختاره، أو سجّل الدخول بـ Google لتحمي اسمك وتصلك إشعارات تعليقاتك.": ["Create a profile with a picture, bio and a name you choose, or sign in with Google to protect your name and get notified about your comments.", "Crea un perfil con foto, descripción y el nombre que elijas, o inicia sesión con Google para proteger tu nombre y recibir avisos de tus comentarios."], "أغلق المضيف الغرفة.": ["The host closed the room.", "El anfitrión cerró la sala."], "مالك الموقع": ["Site owner", "Propietario del sitio"], "نسخ رابط الدعوة": ["Copy invite link", "Copiar enlace de invitación"], "تم نسخ رابط الدعوة ✓": ["Invite link copied ✓", "Enlace de invitación copiado ✓"], "تعديل اسم الغرفة": ["Edit room name", "Editar nombre de la sala"], "حذف الغرفة": ["Delete room", "Eliminar sala"], "تم تعديل اسم الغرفة ✓": ["Room name updated ✓", "Nombre de la sala actualizado ✓"], "حذف الغرفة نهائياً؟ سيُخرَج كل المشاهدين.": ["Delete the room permanently? All viewers will be removed.", "¿Eliminar la sala definitivamente? Se expulsará a todos los espectadores."], "تم حذف الغرفة ✓": ["Room deleted ✓", "Sala eliminada ✓"], "اكتب رسالة للغرفة...": ["Write a message to the room...", "Escribe un mensaje a la sala..."], "إرسال": ["Send", "Enviar"], "دردشة الغرفة": ["Room chat", "Chat de la sala"], "تثبيت الموقع كتطبيق": ["Install the site as an app", "Instalar el sitio como aplicación"]};
const norm = s => s.replace(/\s+/g, ' ').trim();
const LANGS = ['ar', 'en', 'es'];
const texts = [], attrs = [];
let cur = 'ar';
const skip = el => el.closest && el.closest('script,style,[translate="no"]');
function collect() {
const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = w.nextNode());) {
const k = norm(n.nodeValue);
if (D[k] && !skip(n.parentElement)) texts.push({ n, k, o: n.nodeValue });
}
document.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(el => {
if (skip(el)) return;
['placeholder', 'aria-label', 'alt', 'title'].forEach(a => {
const v = el.getAttribute(a);
if (v && D[norm(v)]) attrs.push({ el, a, k: norm(v), o: v });
});
});
}
const pick = (k, l) => l === 'ar' ? null : D[k][LANGS.indexOf(l) - 1];
const titleAr = document.title, descEl = document.querySelector('meta[name="description"]');
const descAr = descEl ? descEl.content : '';
function apply(l) {
cur = l;
texts.forEach(t => {
if (!t.n.isConnected) return;
const v = pick(t.k, l);
t.n.nodeValue = v == null ? t.o : (t.o.match(/^\s*/)[0] ? ' ' : '') + v + (t.o.match(/\s*$/)[0] ? ' ' : '');
});
attrs.forEach(x => { const v = pick(x.k, l); x.el.setAttribute(x.a, v == null ? x.o : v); });
const tt = pick(norm(titleAr), l); document.title = tt == null ? titleAr : tt;
if (descEl) { const dd = pick(norm(descAr), l); descEl.content = dd == null ? descAr : dd; }
document.documentElement.lang = l;
document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
try { localStorage.setItem('doey_lang', l); } catch (e) {}
document.dispatchEvent(new Event('langchange'));
}
window.T = s => { if (cur === 'ar') return s; const e = D[norm(s)]; return e ? e[LANGS.indexOf(cur) - 1] : s; };
collect();
document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
let saved = ''; try { saved = localStorage.getItem('doey_lang') || ''; } catch (e) {}
const nav = (navigator.language || 'ar').slice(0, 2);
apply(LANGS.includes(saved) ? saved : (LANGS.includes(nav) ? nav : 'ar'));
})();
window.DOEY_GALLERY = [
{ src: "doey-and-shadow.webp", thumb: "doey-and-shadow-thumb.webp", title: { ar: "Doey والمخلوق المظلم", en: "Doey and the shadow creature", es: "Doey y la criatura sombría" } },
{ src: "doey-and-boxy-boo.webp", thumb: "doey-and-boxy-boo-thumb.webp", title: { ar: "Doey وبوكسي بو", en: "Doey and Boxy Boo", es: "Doey y Boxy Boo" } },
{ src: "doey-sunglasses.webp", thumb: "doey-sunglasses-thumb.webp", title: { ar: "Doey بالنظارة الشمسية", en: "Doey with sunglasses", es: "Doey con gafas de sol" } },
{ src: "top-hat-character.webp", thumb: "top-hat-character-thumb.webp", title: { ar: "الشخصية ذات القبعة السوداء", en: "The top hat character", es: "El personaje del sombrero de copa" } },
{ src: "black-and-white-portrait.webp", thumb: "black-and-white-portrait-thumb.webp", title: { ar: "بورتريه بالأبيض والأسود", en: "Black and white portrait", es: "Retrato en blanco y negro" } },
];
(function () {
const grid = document.getElementById('galleryGrid'), empty = document.getElementById('galleryEmpty');
const items = window.DOEY_GALLERY || [];
const lang = () => document.documentElement.lang || 'ar';
const title = it => (typeof it.title === 'string' ? it.title : (it.title && (it.title[lang()] || it.title.ar)) || '');
const load = (el, path) => { el.onerror = () => { el.onerror = null; el.src = path.includes('/') ? path.split('/').pop() : 'gallery/' + path; }; el.src = path; };
const dlg = document.getElementById('lightbox'), img = document.getElementById('lbImg'), cap = document.getElementById('lbCap');
function render() {
grid.textContent = ''; empty.hidden = items.length > 0;
items.forEach(it => {
const b = document.createElement('button'); b.type = 'button'; b.className = 'gallery-item';
b.setAttribute('aria-label', title(it) || 'drawing');
const im = document.createElement('img'); load(im, it.thumb || it.src); im.width = 520; im.height = 520; im.alt = title(it); im.loading = 'lazy'; im.decoding = 'async';
b.append(im);
b.addEventListener('click', () => { load(img, it.src); img.alt = title(it); cap.textContent = title(it); dlg.showModal(); });
grid.append(b);
});
}
document.getElementById('lbClose').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
render();
document.addEventListener('langchange', render);
})();
(function () {
const $ = id => document.getElementById(id);
const cfg = window.DOEY_CONFIG || {};
const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase);
const T = s => (window.T ? window.T(s) : s);
const fmtDate = d => new Intl.DateTimeFormat(document.documentElement.lang || 'ar', { dateStyle: 'medium', timeStyle: 'short' }).format(d);
const store = {
get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } },
set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
let sb, user = null, owner = false, myProfile = null;
const profiles = {}, clikes = {}, cmine = new Set();
let ownerId;
const posts = [...document.querySelectorAll('.post[data-post]')].map(art => ({ art, id: art.dataset.post, likes: 0, liked: false, comments: [], replyTo: null }));
const byId = Object.fromEntries(posts.map(p => [p.id, p]));
function hue(str) { let h = 0; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }
function avatar(profile, name, size) {
const wrap = el('span', 'avatar'); wrap.style.width = wrap.style.height = size + 'px';
if (profile && profile.avatar_url) { const im = el('img'); im.src = profile.avatar_url; im.alt = ''; im.width = im.height = size; im.loading = 'lazy'; im.decoding = 'async'; wrap.append(im); }
else { wrap.textContent = (name || '?').trim().charAt(0).toUpperCase(); wrap.style.background = 'hsl(' + hue(name || '?') + ' 55% 38%)'; wrap.style.fontSize = Math.round(size * .45) + 'px'; }
return wrap;
}
window.DOEY_AVATAR = avatar;
const touch = matchMedia('(pointer:coarse)');
const postUrl = p => location.origin + location.pathname + '#' + p.art.id;
const postText = p => { const t = (p.art.querySelector('.post-text') || {}).textContent || ''; const f = t.trim().split('\n')[0]; return f.length > 110 ? f.slice(0, 107) + '…' : f; };
const enc = encodeURIComponent;
const TARGETS = [
['واتساب', (u, t) => 'https://wa.me/?text=' + enc(t + ' ' + u)],
['فيسبوك', u => 'https://www.facebook.com/sharer/sharer.php?u=' + enc(u)],
['إكس (تويتر)', (u, t) => 'https://twitter.com/intent/tweet?url=' + enc(u) + '&text=' + enc(t)],
['تيليجرام', (u, t) => 'https://t.me/share/url?url=' + enc(u) + '&text=' + enc(t)]
];
async function copyText(text) {
try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;font-size:16px';
document.body.appendChild(ta); ta.focus(); ta.select();
let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); return ok;
}
function closeMenus(except) { posts.forEach(p => { if (p.menu && p.menu !== except) { p.menu.hidden = true; p.shareBtn.setAttribute('aria-expanded', 'false'); } }); }
function buildShare(p) {
const wrap = el('div', 'share-wrap');
p.shareBtn = el('button', 'like-btn'); p.shareBtn.type = 'button'; p.shareBtn.setAttribute('aria-haspopup', 'menu'); p.shareBtn.setAttribute('aria-expanded', 'false');
p.menu = el('div', 'share-menu'); p.menu.hidden = true; p.menu.setAttribute('role', 'menu');
p.shareBtn.addEventListener('click', async e => {
e.stopPropagation();
const u = postUrl(p), t = postText(p);
if (touch.matches && navigator.share) { try { await navigator.share({ title: 'Doey', text: t, url: u }); } catch (err) {} return; }
const open = p.menu.hidden; closeMenus(open ? p.menu : null);
p.menu.hidden = !open; p.shareBtn.setAttribute('aria-expanded', String(open));
if (open) { const f = p.menu.querySelector('button,a'); if (f) f.focus(); }
});
p.menu.addEventListener('click', e => e.stopPropagation());
wrap.append(p.shareBtn, p.menu); return wrap;
}
function fillMenu(p) {
const u = postUrl(p), t = postText(p); p.menu.textContent = '';
const copy = el('button', '', '🔗 ' + T('نسخ الرابط')); copy.type = 'button'; copy.setAttribute('role', 'menuitem');
copy.addEventListener('click', async () => { const ok = await copyText(u); closeMenus(); if (window.showToast) showToast(ok ? T('تم نسخ رابط المنشور ✓') : u); });
p.menu.append(copy);
TARGETS.forEach(([name, mk]) => {
const a = el('a', '', name === 'واتساب' ? '🟢 ' + T(name) : name === 'فيسبوك' ? '🔵 ' + T(name) : name === 'تيليجرام' ? '✈️ ' + T(name) : '✖ ' + T(name));
a.href = mk(u, t); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('role', 'menuitem'); a.addEventListener('click', () => closeMenus()); p.menu.append(a);
});
if (navigator.share) {
const more = el('button', '', '⋯ ' + T('المزيد…')); more.type = 'button'; more.setAttribute('role', 'menuitem');
more.addEventListener('click', async () => { closeMenus(); try { await navigator.share({ title: 'Doey', text: t, url: u }); } catch (e) {} }); p.menu.append(more);
}
}
document.addEventListener('click', () => closeMenus());
addEventListener('keydown', e => { if (e.key === 'Escape') { const open = posts.find(p => p.menu && !p.menu.hidden); closeMenus(); if (open) open.shareBtn.focus(); } });
function build(p) {
const actions = el('div', 'post-actions');
p.likeBtn = el('button', 'like-btn'); p.likeBtn.type = 'button';
p.heart = el('span', 'heart', '♡'); p.heart.setAttribute('aria-hidden', 'true');
p.likeLabel = el('span'); p.likeCount = el('span', '', '0');
p.likeBtn.append(p.heart, ' ', p.likeLabel, ' ', p.likeCount);
p.countEl = el('span', 'muted');
actions.append(p.likeBtn, buildShare(p), p.countEl);
const box = el('div', 'comments'); p.list = el('ul', 'comment-list');
const form = el('form', 'comment-form'); p.form = form;
p.nameIn = el('input'); p.nameIn.type = 'text'; p.nameIn.maxLength = 20; p.nameIn.required = true; p.nameIn.autocomplete = 'nickname'; p.nameIn.value = store.get('doey_name');
p.banner = el('div', 'reply-banner'); p.banner.hidden = true; p.bannerText = el('span'); p.bannerCancel = el('button', 'reply-btn'); p.bannerCancel.type = 'button';
p.banner.append(p.bannerText, p.bannerCancel);
p.ta = el('textarea'); p.ta.maxLength = 500; p.ta.rows = 3; p.ta.required = true;
const row = el('div', 'c-row'); p.err = el('span', 'muted'); p.err.setAttribute('role', 'alert');
p.submit = el('button', 'auth-btn'); p.submit.type = 'submit'; row.append(p.err, p.submit);
form.append(p.nameIn, p.banner, p.ta, row); box.append(p.list, form);
p.art.append(actions, box);
p.likeBtn.addEventListener('click', () => toggleLike(p));
p.bannerCancel.addEventListener('click', () => setReply(p, null));
form.addEventListener('submit', e => { e.preventDefault(); submitComment(p); });
fillMenu(p); labels(p);
}
function labels(p) {
p.likeLabel.textContent = T('إعجاب'); p.shareBtn.textContent = T('↗ مشاركة'); p.shareBtn.setAttribute('aria-label', T('مشاركة المنشور'));
p.nameIn.placeholder = T('اسمك (يظهر مع تعليقك)'); p.nameIn.setAttribute('aria-label', T('اسمك'));
p.ta.placeholder = T('اكتب تعليقاً...'); p.ta.setAttribute('aria-label', T('اكتب تعليقاً'));
p.submit.textContent = T('نشر التعليق'); p.bannerCancel.textContent = T('إلغاء');
if (p.replyTo) p.bannerText.textContent = T('الرد على') + ' ' + p.replyTo.name;
const fixed = owner || !!myProfile; p.nameIn.hidden = fixed; p.nameIn.required = !fixed; fillMenu(p);
p.heart.textContent = p.liked ? '♥' : '♡'; p.likeBtn.classList.toggle('on', p.liked); p.likeBtn.setAttribute('aria-pressed', String(p.liked));
}
function setReply(p, c) {
p.replyTo = c ? { id: c.id, name: c.author_name, isReply: !!c.parent_id } : null;
p.banner.hidden = !c;
if (c) {
p.bannerText.textContent = T('الرد على') + ' ' + c.author_name;
if (c.parent_id && !p.ta.value.trim()) p.ta.value = '@' + c.author_name + ' ';
p.form.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); p.ta.focus();
}
}
function node(p, c, isReply) {
const li = el('li', 'comment'); li.id = 'c' + c.id;
const prof = profiles[c.user_id], isSiteOwner = !!ownerId && c.user_id === ownerId;
const head = el('div', 'c-head');
const who = el(prof ? 'button' : 'span', 'c-who');
if (prof) { who.type = 'button'; who.addEventListener('click', () => document.dispatchEvent(new CustomEvent('doey-show-profile', { detail: Object.assign({}, prof, { site_owner: isSiteOwner }) }))); }
const shownName = prof ? prof.display_name : c.author_name;
who.append(avatar(prof, shownName, 34), el('strong', isSiteOwner ? 'owner-name' : '', shownName));
if (isSiteOwner) { const ob = el('span', 'owner-badge', '★'); ob.title = T('مالك الموقع'); ob.setAttribute('aria-label', T('مالك الموقع')); who.append(ob); }
else if (prof && prof.verified) { const bd = el('span', 'member-badge', '✓'); bd.title = T('عضو مسجَّل'); bd.setAttribute('aria-label', T('عضو مسجَّل')); who.append(bd); }
head.append(who, el('time', '', fmtDate(new Date(c.created_at))));
li.append(head, el('p', '', c.body));
const acts = el('div', 'comment-head-row');
const lk = el('button', 'cl-btn' + (cmine.has(c.id) ? ' on' : ''), (cmine.has(c.id) ? '♥ ' : '♡ ') + (clikes[c.id] || 0)); lk.type = 'button';
lk.setAttribute('aria-pressed', String(cmine.has(c.id))); lk.setAttribute('aria-label', T('إعجاب') + ' — ' + c.author_name);
lk.addEventListener('click', () => toggleCommentLike(c, lk)); acts.append(lk);
const rb = el('button', 'reply-btn', '↩ ' + T('رد')); rb.type = 'button'; rb.setAttribute('aria-label', T('رد') + ' — ' + c.author_name);
rb.addEventListener('click', () => setReply(p, c)); acts.append(rb);
if (user && (user.id === c.user_id || owner)) {
const del = el('button', 'c-del', T('حذف')); del.type = 'button'; del.setAttribute('aria-label', T('حذف') + ' — ' + c.author_name);
del.addEventListener('click', async () => { await sb.from('comments').delete().eq('id', c.id); loadComments(); }); acts.append(del);
}
li.append(acts); return li;
}
function renderComments(p) {
p.list.textContent = '';
const kids = {}; p.comments.filter(c => c.parent_id).forEach(c => { (kids[c.parent_id] = kids[c.parent_id] || []).push(c); });
p.comments.filter(c => !c.parent_id).forEach(c => {
const li = node(p, c, false), r = kids[c.id] || [];
if (r.length) { const ul = el('ul', 'replies'); r.forEach(x => ul.append(node(p, x, true))); li.append(ul); }
p.list.append(li);
});
p.countEl.textContent = p.comments.length + ' ' + T('تعليق');
}
async function loadComments() {
const { data, error } = await sb.from('comments').select('id,post_id,parent_id,user_id,author_name,body,created_at')
.in('post_id', posts.map(p => p.id)).order('created_at', { ascending: true }).limit(500);
if (ownerId === undefined) { const o = await sb.rpc('owner_user_id'); ownerId = o.data || null; }
if (!error && data.length) {
const ids = [...new Set(data.map(c => c.user_id))];
const pr = await sb.rpc('get_profiles', { p_ids: ids });
Object.keys(profiles).forEach(k => delete profiles[k]); (pr.data || []).forEach(x => { profiles[x.id] = x; });
const cl = await sb.rpc('comment_like_counts'); Object.keys(clikes).forEach(k => delete clikes[k]); (cl.data || []).forEach(x => { clikes[x.comment_id] = x.likes; });
cmine.clear(); if (user) { const m = await sb.from('comment_likes').select('comment_id'); (m.data || []).forEach(x => cmine.add(x.comment_id)); }
}
posts.forEach(p => { p.comments = error ? [] : data.filter(c => c.post_id === p.id); if (error) p.countEl.textContent = T('تعذّر تحميل التعليقات'); else renderComments(p); });
document.dispatchEvent(new Event('doey-comments'));
}
async function toggleCommentLike(c, btn) {
btn.disabled = true;
if (await ensureSession()) {
if (cmine.has(c.id)) await sb.from('comment_likes').delete().eq('comment_id', c.id); else await sb.from('comment_likes').insert({ comment_id: c.id });
await loadComments();
}
}
async function loadLikes() {
const r = await sb.rpc('like_counts'); const counts = {}; (r.data || []).forEach(x => { counts[x.post_id] = x.likes; });
let mine = new Set();
if (user) { const m = await sb.from('post_likes').select('post_id'); (m.data || []).forEach(x => mine.add(x.post_id)); }
posts.forEach(p => { p.likes = counts[p.id] || 0; p.liked = mine.has(p.id); p.likeCount.textContent = p.likes; labels(p); });
}
async function ensureSession() {
if (user) return true;
const { data, error } = await sb.auth.signInAnonymously();
if (error) return false; user = data.user; return true;
}
async function toggleLike(p) {
p.likeBtn.disabled = true;
if (await ensureSession()) {
if (p.liked) await sb.from('post_likes').delete().eq('post_id', p.id); else await sb.from('post_likes').insert({ post_id: p.id });
await loadLikes();
}
p.likeBtn.disabled = false;
}
async function submitComment(p) {
const text = p.ta.value.trim(), name = owner ? 'Doey' : myProfile ? myProfile.display_name : p.nameIn.value.trim();
if (!text || !name) return;
p.submit.disabled = true; let error = null;
const ok = await ensureSession();
if (ok) ({ error } = await sb.from('comments').insert({ post_id: p.id, body: text, author_name: name, parent_id: p.replyTo ? p.replyTo.id : null }));
p.err.textContent = (!ok || error) ? T('تعذّر النشر. جرّب اسماً آخر أو انتظر قليلاً (الحد 3 تعليقات في الدقيقة).') : '';
if (ok && !error) { if (!myProfile && !owner) store.set('doey_name', name); p.ta.value = ''; setReply(p, null); await loadComments(); }
p.submit.disabled = false;
}
async function setUser(u) {
user = u; owner = false; myProfile = null;
if (user) {
const r = await sb.rpc('is_owner'); owner = r.data === true;
const pr = await sb.from('profiles').select('id,display_name,bio,avatar_url').eq('id', user.id).maybeSingle(); myProfile = pr.data || null;
}
$('ownerBtn').textContent = T(owner ? 'خروج المالك' : 'دخول المالك');
await loadLikes(); await loadComments(); posts.forEach(labels);
document.dispatchEvent(new CustomEvent('doey-auth', { detail: { user, owner, profile: myProfile } }));
}
posts.forEach(build);
if (!configured) {
$('backendNote').hidden = false; $('ownerBtn').hidden = true;
posts.forEach(p => { p.likeBtn.disabled = true; p.form.hidden = true; });
document.addEventListener('langchange', () => posts.forEach(labels));
return;
}
sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
function attachPost(art, id) {
  const safeId = String(id || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 64);
  if (!safeId || byId[safeId]) return;
  art.dataset.post = safeId;
  const p = { art, id: safeId, likes: 0, liked: false, comments: [], replyTo: null };
  posts.push(p);
  byId[safeId] = p;
  build(p);
  labels(p);
  if (configured) { loadLikes(); loadComments(); }
}
function detachPost(id) {
  const safeId = String(id || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 64);
  const idx = posts.findIndex(x => x.id === safeId);
  if (idx >= 0) posts.splice(idx, 1);
  delete byId[safeId];
}
window.DOEY_API = { sb, ensureSession: () => ensureSession(), user: () => user, google: () => !!user && !user.is_anonymous, ownerId: () => ownerId, owner: () => owner, profile: () => myProfile,
setProfile: p => { myProfile = p; posts.forEach(labels); loadComments(); }, reload: () => loadComments(), attachPost, detachPost };
const dlg = $('authDialog'), form = $('authForm'), msg = $('authMsg');
$('ownerBtn').addEventListener('click', async () => { if (owner) { await sb.auth.signOut(); return; } msg.textContent = ''; dlg.showModal(); });
$('authClose').addEventListener('click', () => dlg.close());
form.addEventListener('submit', async e => {
e.preventDefault(); msg.textContent = ''; $('authSubmit').disabled = true;
const { error } = await sb.auth.signInWithPassword({ email: $('a_email').value.trim(), password: $('a_password').value });
if (error) msg.textContent = T('بيانات الدخول غير صحيحة.'); else { dlg.close(); form.reset(); }
$('authSubmit').disabled = false;
});
document.addEventListener('langchange', () => { posts.forEach(labels); posts.forEach(renderComments); $('ownerBtn').textContent = T(owner ? 'خروج المالك' : 'دخول المالك'); });
sb.auth.onAuthStateChange((event, session) => { setUser(session ? session.user : null); });
sb.auth.getSession().then(({ data }) => setUser(data.session ? data.session.user : null));
})();
window.DOEY_CHANGELOG = [
{ when: { ar: '29 ديسمبر 2026', en: 'December 29, 2026', es: '29 de diciembre de 2026' },
title: { ar: 'الدردشات والغروبات وتحسينات الموقع', en: 'Chats, groups and site improvements', es: 'Chats, grupos y mejoras del sitio' },
items: [
{ type: 'new', ar: 'زر "الدردشات" أمام زر القائمة: أضف أصدقاءك وتحدث معهم مباشرة، وأرسل رسائل نصية وصوراً وإيموجيات وفيديوهات.', en: 'New "Chats" button before the Menu button: add friends, chat with them directly, and send text messages, images, emojis and videos.', es: 'Nuevo botón "Chats" antes del botón Menú: añade amigos, chatea directamente y envía mensajes de texto, imágenes, emojis y videos.' },
{ type: 'new', ar: 'إنشاء غروبات: أنشئ مجموعات دردشة مع أصدقائك، وشارك الصور والفيديوهات والإيموجيات والرسائل في مكان واحد.', en: 'Create groups: start group chats with your friends and share images, videos, emojis and messages in one place.', es: 'Crear grupos: crea chats grupales con tus amigos y comparte imágenes, videos, emojis y mensajes en un solo lugar.' },
{ type: 'improved', ar: 'تحسينات عامة على الموقع: شريط تقدّم القراءة، أزرار وصول سريع في الواجهة الرئيسية، وتحسين التجاوب على الشاشات الصغيرة.', en: 'General site improvements: reading progress bar, quick-action hero buttons and better mobile responsiveness.', es: 'Mejoras generales del sitio: barra de progreso de lectura, botones de acceso rápido en la portada y mejor diseño móvil.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'علامة المالك وإدارة الغرف وتحسينات', en: 'Owner badge, room management and improvements', es: 'Insignia del propietario, gestión de salas y mejoras' },
items: [
{ type: 'new', ar: 'علامة ★ صفراء بجانب اسم المالك تثبت أنه مالك الموقع، في التعليقات وبطاقة الملف الشخصي والحساب. وهي مرتبطة بحساب المالك في قاعدة البيانات فلا يمكن تقليدها.', en: 'A yellow ★ badge next to the owner’s name proves they own the site, in comments, the profile card and the account menu. It is tied to the owner account in the database, so it cannot be faked.', es: 'Una insignia ★ amarilla junto al nombre del propietario demuestra que es el dueño del sitio, en comentarios, la tarjeta de perfil y el menú de cuenta. Está ligada a la cuenta del propietario en la base de datos, así que no se puede falsificar.' },
{ type: 'new', ar: 'منشئ الغرفة يستطيع تعديل اسمها أو حذفها، ويعود إليها دون كلمة مرور. وعند الحذف يُخرَج كل المشاهدين.', en: 'The room creator can rename or delete the room and can return to it without a password. Deleting removes all viewers.', es: 'El creador de la sala puede cambiarle el nombre o eliminarla y volver a ella sin contraseña. Al eliminarla se expulsa a todos los espectadores.' },
{ type: 'new', ar: 'داخل الغرفة: دردشة نصية مباشرة، وتفاعلات إيموجي تطير فوق الفيديو، وزر "نسخ رابط الدعوة" يفتح لصديقك نافذة الدخول إلى غرفتك مباشرة.', en: 'Inside the room: live text chat, emoji reactions that float over the video, and a “Copy invite link” button that opens the join window for your room straight away.', es: 'Dentro de la sala: chat de texto en vivo, reacciones con emojis que flotan sobre el video y un botón “Copiar enlace de invitación” que abre directamente la ventana para entrar a tu sala.' },
{ type: 'new', ar: 'يمكن تثبيت الموقع كتطبيق على الجوال أو الحاسوب (من قائمة الحساب أو من متصفحك)، وتعمل واجهته حتى بلا إنترنت.', en: 'You can install the site as an app on your phone or computer (from the account menu or your browser), and its interface works even offline.', es: 'Puedes instalar el sitio como aplicación en el móvil o el ordenador (desde el menú de cuenta o tu navegador), y su interfaz funciona incluso sin conexión.' },
{ type: 'improved', ar: 'أمان الغرفة: أي تغيير في الفيديو أو الاسم أو إغلاق الغرفة يُتحقق منه من قاعدة البيانات، فلا يستطيع مشاهد عادي افتعاله.', en: 'Room security: any change of video, name or closing of the room is verified against the database, so an ordinary viewer cannot fake it.', es: 'Seguridad de la sala: cualquier cambio de video, nombre o cierre de la sala se verifica en la base de datos, así que un espectador normal no puede falsificarlo.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'ملفات شخصية للجميع', en: 'Profiles for everyone', es: 'Perfiles para todos' },
items: [
{ type: 'fixed', ar: 'المالك صار يستطيع تغيير صورته ووصفه (الاسم يبقى Doey).', en: 'The owner can now change their picture and bio (the name stays Doey).', es: 'El propietario ahora puede cambiar su foto y su descripción (el nombre sigue siendo Doey).' },
{ type: 'new', ar: 'كل زائر، حتى من كان قبل التحديث، يستطيع إنشاء ملفه الشخصي وتغيير اسمه وصورته ووصفه بلا تسجيل دخول، ويظهر الاسم الجديد على تعليقاته القديمة. وعلامة ✓ تبقى لأصحاب حسابات Google فقط.', en: 'Every visitor, even those who were here before the update, can create a profile and change their name, picture and bio without signing in, and the new name shows on their old comments. The ✓ badge stays for Google accounts only.', es: 'Todos los visitantes, incluso quienes estaban antes de la actualización, pueden crear su perfil y cambiar su nombre, foto y descripción sin iniciar sesión, y el nuevo nombre aparece en sus comentarios antiguos. La insignia ✓ queda solo para cuentas de Google.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'غرف المشاهدة والأصدقاء', en: 'Watch rooms and friends', es: 'Salas de visualización y amigos' },
items: [
{ type: 'new', ar: 'شاهد مع صديقك فيديوهات يوتيوب: أنشئ غرفة باسم وكلمة مرور وعامة أو خاصة مع رابط الفيديو، وادخل غرفة بالبحث عن اسمها أو من قائمة الغرف. تشاهدان الفيديو نفسه معاً، والتشغيل والإيقاف والتقديم متزامنة.', en: 'Watch YouTube videos with a friend: create a room with a name, password, public or private setting and a video link, and join a room by searching its name or picking from the list. You watch the same video together, with play, pause and seeking in sync.', es: 'Mira videos de YouTube con un amigo: crea una sala con nombre, contraseña, pública o privada y un enlace de video, y entra a una sala buscando su nombre o eligiéndola de la lista. Ven el mismo video juntos, con reproducción, pausa y avance sincronizados.' },
{ type: 'new', ar: 'قسم الأصدقاء: أضف أصدقاءك باسم حساباتهم في الموقع، واقبل الطلبات أو ارفضها، وزر "دخول غرف الأصدقاء" يعرض غرف أصدقائك في حسابك فقط.', en: 'A Friends section: add friends by their account names on the site, accept or decline requests, and the “Friends’ rooms” button shows only the rooms of friends in your account.', es: 'Una sección de Amigos: añade amigos por el nombre de su cuenta en el sitio, acepta o rechaza solicitudes, y el botón “Salas de amigos” muestra solo las salas de los amigos de tu cuenta.' },
{ type: 'changed', ar: 'القائمة العلوية صارت زر "القائمة" في كل الشاشات، لأن الأقسام زادت ولم تعد تتسع في صف واحد.', en: 'The top menu is now a “Menu” button on every screen, because there are more sections and they no longer fit in one row.', es: 'El menú superior ahora es un botón “Menú” en todas las pantallas, porque hay más secciones y ya no caben en una fila.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'الحسابات والإشعارات وإعجاب التعليقات', en: 'Accounts, notifications and comment likes', es: 'Cuentas, notificaciones y me gusta en comentarios' },
items: [
{ type: 'new', ar: 'تسجيل الدخول بحساب Google بحماية عالية (تبادل مفاتيح PKCE وسياسات أمان على قاعدة البيانات)، وتبقى تعليقاتك السابقة مرتبطة بحسابك.', en: 'Google sign-in with strong protection (PKCE key exchange and database security policies), and your earlier comments stay linked to your account.', es: 'Inicio de sesión con Google con protección sólida (intercambio de claves PKCE y políticas de seguridad en la base de datos); tus comentarios anteriores siguen vinculados a tu cuenta.' },
{ type: 'new', ar: 'ملف شخصي للأعضاء: غيّر اسمك وصورتك وأضف وصفاً قصيراً يظهر لزوار الموقع، وتظهر علامة ✓ بجانب اسمك في التعليقات.', en: 'Member profiles: change your name and picture and add a short bio that visitors can see, with a ✓ badge next to your name in comments.', es: 'Perfiles de miembros: cambia tu nombre y tu foto y añade una breve descripción visible para los visitantes, con una insignia ✓ junto a tu nombre en los comentarios.' },
{ type: 'new', ar: 'زر إعجاب على كل تعليق، وجرس إشعارات يخبرك بالردود على تعليقاتك وبالإعجابات وبكل جديد في الموقع.', en: 'A like button on every comment, and a notification bell that tells you about replies to your comments, likes, and anything new on the site.', es: 'Un botón de me gusta en cada comentario y una campana de notificaciones que te avisa de respuestas a tus comentarios, me gusta y novedades del sitio.' },
{ type: 'new', ar: 'مشروع جديد في "مشاريعي": Maze layout function، مرحلة بلاتفورم متاهة صعبة ومليئة بالعوائق، مع علامة Platform.', en: 'A new project in "My projects": Maze layout function, a platformer maze level that is hard and full of obstacles, with a Platform tag.', es: 'Un proyecto nuevo en "Mis proyectos": Maze layout function, un nivel de plataformas tipo laberinto difícil y lleno de obstáculos, con una etiqueta Platform.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'الردود ومنشور جديد وألعاب جديدة', en: 'Replies, a new post and new games', es: 'Respuestas, una publicación nueva y juegos nuevos' },
items: [
{ type: 'new', ar: 'زر "رد" على كل تعليق: ترد على صاحب التعليق مباشرة، وتظهر الردود تحت التعليق الأصلي.', en: 'A "Reply" button on every comment: you answer the commenter directly, and replies appear under the original comment.', es: 'Un botón "Responder" en cada comentario: respondes directamente al autor y las respuestas aparecen bajo el comentario original.' },
{ type: 'new', ar: 'منشور جديد كُتب في الموقع نفسه (تأجيل اليوم الثالث من مرحلة Relax) مع علامة تبيّن أنه من الموقع وليس من منصة أخرى. ولكل منشور الآن إعجاباته وتعليقاته.', en: 'A new post written on the site itself (postponing day 3 of the Relax level) with a badge showing it comes from the site, not another platform. Every post now has its own likes and comments.', es: 'Una publicación nueva escrita en el propio sitio (aplazamiento del día 3 del nivel Relax) con una insignia que indica que viene del sitio y no de otra plataforma. Cada publicación tiene ahora sus propios me gusta y comentarios.' },
{ type: 'new', ar: 'تعريفان جديدان في قسم الألعاب: Blood Strike وPayback 2، بشرح مفصّل وواضح للجميع.', en: 'Two new entries in the games section: Blood Strike and Payback 2, with a detailed, clear explanation for everyone.', es: 'Dos entradas nuevas en la sección de juegos: Blood Strike y Payback 2, con una explicación detallada y clara para todos.' },
{ type: 'improved', ar: 'زر المشاركة أذكى: على الجوال يفتح قائمة المشاركة الأصلية، وعلى الحاسوب تظهر قائمة بنسخ الرابط وواتساب وفيسبوك وإكس وتيليجرام.', en: 'A smarter share button: on phones it opens the native share sheet, and on desktop it shows a menu with copy link, WhatsApp, Facebook, X and Telegram.', es: 'Un botón de compartir más inteligente: en el móvil abre el menú nativo y en el escritorio muestra un menú con copiar enlace, WhatsApp, Facebook, X y Telegram.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'الأداء والقائمة وإصلاحات', en: 'Speed, menu and fixes', es: 'Velocidad, menú y correcciones' },
items: [
{ type: 'improved', ar: 'الموقع أسرع في التحميل والتمرير: ملفات أقل، وتأثيرات الإضاءة أخف على الجوال، والأقسام تُرسم عند الاقتراب منها فقط.', en: 'The site loads and scrolls faster: fewer files, lighter glow effects on phones, and sections render only as you approach them.', es: 'El sitio carga y se desplaza más rápido: menos archivos, efectos de luz más ligeros en el móvil y secciones que se dibujan solo al acercarte.' },
{ type: 'changed', ar: 'قائمة جديدة: زر "القائمة" على الجوال يفتح لوحة أنيقة بكل الأقسام، وعلى الحاسوب شريط أنيق يضيء القسم الذي تتصفحه.', en: 'A new menu: on phones a "Menu" button opens a neat panel with every section, and on desktop a refined bar highlights the section you are viewing.', es: 'Un menú nuevo: en el móvil un botón "Menú" abre un panel con todas las secciones, y en el escritorio una barra elegante resalta la sección que estás viendo.' },
{ type: 'fixed', ar: 'ترجمة قسمي "ما الجديد؟" و"التصويت" تعمل الآن كاملة عند تغيير اللغة.', en: 'The "What\'s new?" and voting sections now translate fully when you change the language.', es: 'Las secciones "¿Qué hay de nuevo?" y de votación ahora se traducen por completo al cambiar el idioma.' },
{ type: 'fixed', ar: 'ملفات الموقع صارت في ملف واحد، فلا يحدث تعارض بين نسخ قديمة وجديدة بعد التحديث.', en: 'The site scripts are now a single file, so old and new versions no longer clash after an update.', es: 'Los scripts del sitio ahora son un solo archivo, así que las versiones antiguas y nuevas ya no chocan tras una actualización.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'تحسين الألوان والإضاءة', en: 'Colors and lighting refresh', es: 'Renovación de colores e iluminación' },
items: [
{ type: 'improved', ar: 'خلفية أغنى بتدرجات زرقاء وإضاءات ناعمة تتحرك ببطء (وتتوقف لمن فعّل "تقليل الحركة" في جهازه).', en: 'A richer background with blue gradients and soft lights that drift slowly (they stop if you enabled "reduce motion").', es: 'Un fondo más rico con degradados azules y luces suaves que se mueven despacio (se detienen si activaste "reducir movimiento").' },
{ type: 'improved', ar: 'بطاقات زجاجية شفافة بظلال أنعم، وتوهج خفيف عند لمسها أو تمرير المؤشر عليها.', en: 'Glassy translucent cards with softer shadows and a gentle glow when you touch or hover them.', es: 'Tarjetas de cristal translúcido con sombras más suaves y un brillo sutil al tocarlas o pasar el cursor.' },
{ type: 'improved', ar: 'أزرار بتدرج أزرق وتوهج خفيف، وعناوين أوضح، ونص أفتح لقراءة أريح.', en: 'Buttons with a blue gradient and soft glow, clearer headings, and lighter text for easier reading.', es: 'Botones con degradado azul y brillo suave, títulos más claros y texto más luminoso para leer mejor.' },
{ type: 'changed', ar: 'الشريط العلوي صف واحد على الشاشات الكبيرة، وصفان مرتبان على الأجهزة الأصغر.', en: 'The top bar is a single row on large screens and two tidy rows on smaller devices.', es: 'La barra superior es una sola fila en pantallas grandes y dos filas ordenadas en dispositivos pequeños.' }
] },
{ when: { ar: '23 ديسمبر 2026', en: 'December 23, 2026', es: '23 de diciembre de 2026' },
title: { ar: 'ما الجديد والتصويت', en: "What's new and voting", es: 'Novedades y votación' },
items: [
{ type: 'new', ar: 'قسم "ما الجديد؟" الذي تقرؤه الآن: يشرح لك مع كل تحديث ما أُضيف وما تحسّن وما تغيّر.', en: 'The "What\'s new?" section you are reading: with every update it explains what was added, improved and changed.', es: 'La sección "¿Qué hay de nuevo?" que estás leyendo: con cada actualización explica qué se añadió, mejoró y cambió.' },
{ type: 'new', ar: 'تصويت للتحديثات القادمة: اختر حتى 3 أفكار تريدها، والأكثر تصويتاً يُنفَّذ أولاً.', en: 'Voting for upcoming updates: pick up to 3 ideas you want, and the most voted get built first.', es: 'Votación de próximas actualizaciones: elige hasta 3 ideas y las más votadas se harán primero.' },
{ type: 'improved', ar: 'القائمة العلوية على الجوال صارت أصغر وقابلة للتمرير، فتترك مساحة أكبر للمحتوى.', en: 'The top menu on phones is now smaller and scrollable, leaving more room for content.', es: 'El menú superior en el móvil ahora es más pequeño y desplazable, y deja más espacio al contenido.' },
{ type: 'improved', ar: 'محاذاة النصوص صحيحة في الإنجليزية والإسبانية، ووصف الألعاب أسهل قراءة.', en: 'Text alignment is correct in English and Spanish, and game descriptions are easier to read.', es: 'La alineación del texto es correcta en inglés y español, y las descripciones de juegos se leen mejor.' },
{ type: 'changed', ar: 'صورة المعاينة عند مشاركة رابط الموقع صارت تظهر بشكل صحيح في واتساب وفيسبوك.', en: 'The preview image now shows correctly when you share the site link on WhatsApp and Facebook.', es: 'La imagen de vista previa ahora se muestra bien al compartir el enlace en WhatsApp y Facebook.' }
] },
{ when: { ar: 'ديسمبر 2026', en: 'December 2026', es: 'Diciembre de 2026' },
title: { ar: 'المعرض واللغات والروابط', en: 'Gallery, languages and links', es: 'Galería, idiomas y enlaces' },
items: [
{ type: 'new', ar: 'معرض رسوماتي بخمس رسمات تُكبَّر عند الضغط عليها.', en: 'My art gallery with five drawings you can tap to enlarge.', es: 'Mi galería de arte con cinco dibujos que puedes ampliar al tocarlos.' },
{ type: 'new', ar: 'زر تغيير اللغة: العربية والإنجليزية والإسبانية.', en: 'Language switcher: Arabic, English and Spanish.', es: 'Selector de idioma: árabe, inglés y español.' },
{ type: 'new', ar: 'قسم روابط الألعاب برابط Google Play الرسمي لكل لعبة وفصل.', en: 'A game links section with the official Google Play link for each game and chapter.', es: 'Una sección de enlaces con el enlace oficial de Google Play para cada juego y capítulo.' },
{ type: 'improved', ar: 'بطاقات الألعاب أقصر، وزر "التفاصيل الكاملة" يفتح الشرح الكامل.', en: 'Game cards are shorter, and a "Full details" button opens the whole description.', es: 'Las tarjetas de juegos son más cortas y el botón "Detalles completos" abre toda la descripción.' },
{ type: 'improved', ar: 'إشعار حقوق النشر أوضح وأشمل.', en: 'A clearer, more complete copyright notice.', es: 'Un aviso de derechos de autor más claro y completo.' }
] },
{ when: { ar: 'ديسمبر 2026', en: 'December 2026', es: 'Diciembre de 2026' },
title: { ar: 'التفاعل', en: 'Interaction', es: 'Interacción' },
items: [
{ type: 'new', ar: 'الإعجاب والتعليق على المنشورات بدون إنشاء حساب.', en: 'Like and comment on posts without creating an account.', es: 'Da me gusta y comenta publicaciones sin crear una cuenta.' },
{ type: 'improved', ar: 'حماية من التعليقات المتكررة، وأسماء مثل Doey محجوزة لي فقط.', en: 'Protection against repeated comments, and names like Doey are reserved for me.', es: 'Protección contra comentarios repetidos, y nombres como Doey están reservados para mí.' }
] },
{ when: { ar: '18 ديسمبر 2026', en: 'December 18, 2026', es: '18 de diciembre de 2026' },
title: { ar: 'إطلاق الموقع', en: 'Site launch', es: 'Lanzamiento del sitio' },
items: [
{ type: 'new', ar: 'الصفحة الرئيسية وحساباتي ومشاريعي وتعريف الألعاب والمنشور المثبّت.', en: 'Home page, my accounts, my projects, game info and the pinned post.', es: 'Página de inicio, mis cuentas, mis proyectos, información de juegos y la publicación fijada.' }
] }
];
window.DOEY_VOTE_OPTIONS = [
{ id: 'owner-posts', ar: 'لوحة منشورات أنشر منها من الموقع نفسه', en: 'A posts panel to publish from the site itself', es: 'Un panel para publicar desde el propio sitio' },
{ id: 'character-page', ar: 'صفحة تعريف بشخصية Doey وقصتها', en: "A page introducing Doey's character and story", es: 'Una página que presente al personaje Doey y su historia' },
{ id: 'drawing-requests', ar: 'طلبات رسم من الزوار', en: 'Drawing requests from visitors', es: 'Pedidos de dibujo de los visitantes' },
{ id: 'wallpapers', ar: 'خلفيات شاشة من رسوماتي', en: 'Wallpapers made from my drawings', es: 'Fondos de pantalla con mis dibujos' },
{ id: 'more-games', ar: 'تعريف بألعاب أخرى', en: 'Info about more games', es: 'Información sobre más juegos' },
{ id: 'install-app', ar: 'تثبيت الموقع كتطبيق على الجوال', en: 'Install the site as a phone app', es: 'Instalar el sitio como app en el móvil' }
];
(function () {
const $ = id => document.getElementById(id);
const lang = () => document.documentElement.lang || 'ar';
const T = s => (window.T ? window.T(s) : s);
const pick = o => o[lang()] || o.ar;
const MAX = 3;
const TYPES = { new: { ar: 'جديد', en: 'New', es: 'Nuevo' }, improved: { ar: 'تحسين', en: 'Improved', es: 'Mejora' }, changed: { ar: 'تغيير', en: 'Changed', es: 'Cambio' }, fixed: { ar: 'إصلاح', en: 'Fix', es: 'Corrección' } };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
function renderLog() {
const box = $('changelogList'); box.textContent = '';
window.DOEY_CHANGELOG.forEach((entry, i) => {
const art = el('article', 'card log-entry');
const head = el('div', 'log-head');
head.append(el('h3', '', pick(entry.title)), el('time', 'muted', pick(entry.when)));
if (i === 0) head.append(el('span', 'badge latest', { ar: 'الأحدث', en: 'Latest', es: 'Último' }[lang()]));
const ul = el('ul', 'log-items');
entry.items.forEach(it => {
const li = el('li'); li.append(el('span', 'badge ' + it.type, pick(TYPES[it.type])), el('span', 'log-text', pick(it)));
ul.append(li);
});
art.append(head, ul); box.append(art);
});
}
const api = () => window.DOEY_API;
let counts = {}, mine = new Set(), busy = false;
function setStatus(msg) { $('voteStatus').textContent = msg || (T('أصواتك:') + ' ' + mine.size + '/' + MAX); }
function renderVotes(msg) {
const list = $('voteList'); list.textContent = '';
const total = Object.values(counts).reduce((a, b) => a + b, 0);
window.DOEY_VOTE_OPTIONS.forEach(o => {
const n = counts[o.id] || 0, pct = total ? Math.round(100 * n / total) : 0, on = mine.has(o.id);
const li = el('li', 'vote-row' + (on ? ' on' : ''));
const top = el('div', 'vote-top');
const btn = el('button', 'auth-btn vote-btn' + (on ? '' : ' ghost'), on ? T('تم التصويت ✓') : T('صوّت'));
btn.type = 'button'; btn.setAttribute('aria-pressed', String(on)); btn.disabled = busy || !api();
btn.addEventListener('click', () => toggle(o.id));
top.append(el('span', 'vote-name', pick(o)), btn);
const bar = el('div', 'vote-bar'); const fill = el('div', 'vote-fill'); fill.style.width = pct + '%'; bar.append(fill);
li.append(top, bar, el('span', 'muted vote-count', T('أصوات') + ': ' + n + (total ? ' · ' + pct + '%' : '')));
list.append(li);
});
setStatus(msg);
}
async function loadVotes() {
if (!api()) return;
const r = await api().sb.rpc('vote_counts');
counts = {}; (r.data || []).forEach(x => { counts[x.option_id] = x.votes; });
mine = new Set();
if (api().user()) { const m = await api().sb.from('update_votes').select('option_id'); (m.data || []).forEach(x => mine.add(x.option_id)); }
renderVotes();
}
async function toggle(id) {
if (busy) return;
if (!mine.has(id) && mine.size >= MAX) { renderVotes(T('وصلت للحد الأقصى (3 أصوات). ألغِ صوتاً لتختار غيره.')); return; }
busy = true; renderVotes();
let err = null;
if (await api().ensureSession()) {
const q = mine.has(id) ? api().sb.from('update_votes').delete().eq('option_id', id) : api().sb.from('update_votes').insert({ option_id: id });
({ error: err } = await q);
} else err = true;
await loadVotes(); busy = false;
renderVotes(err ? T('تعذّر تسجيل صوتك. حاول مرة أخرى.') : undefined);
}
renderLog(); renderVotes();
if (!api()) $('voteNote').hidden = false; else loadVotes();
document.addEventListener('langchange', () => { renderLog(); renderVotes(); });
})();
(function () {
const api = () => window.DOEY_API;
if (!api()) return;
const $ = id => document.getElementById(id);
const T = s => (window.T ? window.T(s) : s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const sb = api().sb;
const hdr = document.querySelector('header'), menuBtn = $('menuBtn');
const lang = () => document.documentElement.lang || 'ar';
const fmt = d => new Intl.DateTimeFormat(lang(), { dateStyle: 'medium', timeStyle: 'short' }).format(d);
const NAME_RE = /^[A-Za-z0-9_ \u0600-\u06FF]{2,20}$/;
const store = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const toast = m => (window.showToast ? window.showToast(m) : null);
const bell = el('button', 'hdr-btn'); bell.type = 'button'; bell.id = 'bellBtn'; bell.setAttribute('aria-haspopup', 'true'); bell.setAttribute('aria-expanded', 'false');
const bellIco = el('span', '', '🔔'); bellIco.setAttribute('aria-hidden', 'true'); const badge = el('span', 'bell-badge'); badge.hidden = true; bell.append(bellIco, badge);
const acct = el('button', 'hdr-btn'); acct.type = 'button'; acct.id = 'acctBtn'; acct.setAttribute('aria-haspopup', 'true'); acct.setAttribute('aria-expanded', 'false');
const bellPanel = el('div', 'pop'); bellPanel.hidden = true; const acctPanel = el('div', 'pop'); acctPanel.hidden = true;
const chatsBtnEl = $('chatsBtn');
hdr.insertBefore(bell, chatsBtnEl || menuBtn); hdr.insertBefore(acct, chatsBtnEl || menuBtn); hdr.append(bellPanel, acctPanel);
function closePops(except) { [[bell, bellPanel], [acct, acctPanel]].forEach(([b, p]) => { if (p !== except) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } }); }
function togglePop(b, p, onOpen) { const open = p.hidden; closePops(open ? p : null); p.hidden = !open; b.setAttribute('aria-expanded', String(open)); if (open && onOpen) onOpen(); }
bell.addEventListener('click', e => { e.stopPropagation(); togglePop(bell, bellPanel, renderBell); });
acct.addEventListener('click', e => { e.stopPropagation(); togglePop(acct, acctPanel, renderAcct); });
[bellPanel, acctPanel].forEach(p => p.addEventListener('click', e => e.stopPropagation()));
document.addEventListener('click', () => closePops());
addEventListener('keydown', e => { if (e.key === 'Escape') closePops(); });
let notes = [];
const log = () => window.DOEY_CHANGELOG || [];
const postEls = () => [...document.querySelectorAll('.post[data-post]')];
const newsKeys = () => [...log().slice(0, 5).map(e => 'log:' + e.title.ar), ...postEls().map(a => 'post:' + a.dataset.post)];
function seenSet() { try { return new Set(JSON.parse(store.get('doey_seen') || 'null') || []); } catch (e) { return new Set(); } }
function saveSeen(set) { store.set('doey_seen', JSON.stringify([...set])); }
(function initSeen() {
if (store.get('doey_seen')) return;
const all = newsKeys(), latestLog = all.find(k => k.startsWith('log:')), latestPost = all.filter(k => k.startsWith('post:')).pop();
saveSeen(new Set(all.filter(k => k !== latestLog && k !== latestPost)));
})();
const pick = o => o[lang()] || o.ar;
function newsItems() {
const seen = seenSet(), out = [];
log().slice(0, 5).forEach(e => out.push({ key: 'log:' + e.title.ar, text: T('جديد في الموقع:') + ' ' + pick(e.title), target: '#whatsnew', unread: !seen.has('log:' + e.title.ar), news: true }));
postEls().forEach(a => { const t = ((a.querySelector('.post-text') || {}).textContent || '').trim().split('\n')[0]; out.push({ key: 'post:' + a.dataset.post, text: T('منشور جديد:') + ' ' + (t.length > 60 ? t.slice(0, 57) + '…' : t), target: '#' + a.id, unread: !seen.has('post:' + a.dataset.post), news: true }); });
return out;
}
function dbItems() {
return notes.map(n => {
const actor = n.actor_name === 'زائر' ? T('زائر') : n.actor_name;
const msg = { reply: 'ردّ على تعليقك', comment_like: 'أعجب بتعليقك', friend_request: 'أرسل لك طلب صداقة', friend_accept: 'قبل طلب صداقتك' }[n.kind] || 'أعجب بتعليقك';
return { id: n.id, kind: n.kind, text: actor + ' ' + T(msg), time: new Date(n.created_at), unread: !n.read, post: n.post_id, comment: n.comment_id };
});
}
function unreadCount() { return dbItems().filter(i => i.unread).length + newsItems().filter(i => i.unread).length; }
function updateBadge() { const n = unreadCount(); badge.hidden = n === 0; badge.textContent = n > 9 ? '9+' : String(n); bell.setAttribute('aria-label', T('الإشعارات') + (n ? ' (' + n + ')' : '')); }
async function loadNotes() {
if (!api().user()) { notes = []; updateBadge(); return; }
const r = await sb.from('notifications').select('id,kind,post_id,comment_id,actor_name,read,created_at').order('created_at', { ascending: false }).limit(30);
notes = r.data || []; updateBadge(); if (!bellPanel.hidden) renderBell();
}
function goTo(selector) {
const t = document.querySelector(selector); if (!t) return;
t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' });
t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 2200);
}
async function openItem(it) {
closePops();
if (it.news) { const s = seenSet(); s.add(it.key); saveSeen(s); updateBadge(); goTo(it.target); return; }
const n = notes.find(x => x.id === it.id); if (n) n.read = true; updateBadge();
sb.from('notifications').update({ read: true }).eq('id', it.id);
if (it.kind === 'friend_request' || it.kind === 'friend_accept') { goTo('#friends'); return; }
goTo(it.comment && document.getElementById('c' + it.comment) ? '#c' + it.comment : '#post-' + (it.post || '').replace(/^post-/, ''));
}
async function markAll() {
const s = seenSet(); newsKeys().forEach(k => s.add(k)); saveSeen(s);
notes.forEach(n => { n.read = true; }); updateBadge(); renderBell();
if (api().user()) sb.from('notifications').update({ read: true }).eq('read', false);
}
function renderBell() {
bellPanel.textContent = '';
const head = el('div', 'pop-head'); head.append(el('strong', '', T('الإشعارات')));
const all = el('button', 'reply-btn', T('تعليم الكل كمقروء')); all.type = 'button'; all.addEventListener('click', markAll); head.append(all);
const ul = el('ul', 'notes');
const news = newsItems().map((i, k) => ({ ...i, sort: 0 - k })), keep = [...news.filter(i => i.unread), ...news.filter(i => !i.unread).slice(0, 2)];
const items = [...dbItems().map(i => ({ ...i, sort: i.time.getTime() })), ...keep].sort((a, b) => b.sort - a.sort);
if (!items.length) ul.append(el('li', 'muted notes-empty', T('لا توجد إشعارات.')));
items.slice(0, 20).forEach(it => {
const li = el('li'); const b = el('button', 'note' + (it.unread ? ' unread' : '')); b.type = 'button';
b.append(el('span', 'note-dot'), el('span', 'note-text', (it.news ? '✨ ' : /friend/.test(it.kind) ? '👥 ' : it.kind === 'reply' ? '↩ ' : '♥ ') + it.text));
if (it.time) b.append(el('time', 'muted', fmt(it.time)));
b.addEventListener('click', () => openItem(it)); li.append(b); ul.append(li);
});
bellPanel.append(head, ul);
}
function initialAvatar() { const p = api().profile(); return window.DOEY_AVATAR(p, p ? p.display_name : '👤', 30); }
function renderAcctBtn() {
acct.textContent = ''; const p = api().profile(), u = api().user();
if (p) acct.append(window.DOEY_AVATAR(p, p.display_name, 30));
else if (api().owner()) acct.append(el('span', '', '⭐'));
else acct.append(el('span', '', '👤'));
acct.setAttribute('aria-label', p ? p.display_name : T('حسابي'));
acct.classList.toggle('member', !!p || api().owner()); acct.classList.toggle('owner-ring', api().owner());
}
async function google() {
const redirectTo = location.origin + location.pathname, opts = { provider: 'google', options: { redirectTo, queryParams: { prompt: 'select_account' } } };
const u = api().user(); let res;
if (u && u.is_anonymous) { res = await sb.auth.linkIdentity(opts); if (res.error) res = await sb.auth.signInWithOAuth(opts); }
else res = await sb.auth.signInWithOAuth(opts);
if (res.error) toast(T('تعذّر بدء تسجيل الدخول بـ Google. تأكد من إعداد الخدمة.'));
}
function googleBtn() { const g = el('button', 'google-btn'); g.type = 'button'; g.append(el('span', 'g-logo', 'G'), el('span', '', T('تسجيل الدخول بـ Google'))); g.addEventListener('click', google); return g; }
let installEv = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; });
function installBtn() { const b = el('button', 'auth-btn ghost', '📲 ' + T('تثبيت الموقع كتطبيق')); b.type = 'button'; b.addEventListener('click', async () => { closePops(); installEv.prompt(); installEv = null; }); return b; }
function renderAcct() {
acctPanel.textContent = ''; const p = api().profile(), u = api().user();
if (p) {
const row = el('div', 'acct-row'); row.append(window.DOEY_AVATAR(p, p.display_name, 52));
const info = el('div'); info.append(el('strong', '', p.display_name)); if (api().owner()) info.append(' ', el('span', 'owner-pill', '★ ' + T('مالك الموقع'))); info.append(el('div', 'muted', p.bio || T('لا يوجد وصف بعد.'))); row.append(info);
const edit = el('button', 'auth-btn', T('تعديل ملفي الشخصي')); edit.type = 'button'; edit.addEventListener('click', () => { closePops(); openProfile(false); });
const out = el('button', 'auth-btn ghost', T('تسجيل الخروج')); out.type = 'button';
out.addEventListener('click', async () => { if (u && u.is_anonymous && !confirm(T('إذا خرجت فلن تستطيع العودة لهذا الحساب وملفه الشخصي. متأكد؟'))) return; closePops(); await sb.auth.signOut(); });
acctPanel.append(row, edit);
if (api().owner()) acctPanel.append(el('p', 'muted small', T('اسم المالك ثابت (Doey)، ويمكنك تغيير الصورة والوصف.')));
if (u && u.is_anonymous) { acctPanel.append(el('p', 'muted small', T('احفظ حسابك: اربطه بـ Google حتى لا تفقده عند تغيير الجهاز أو مسح بيانات المتصفح.'))); acctPanel.append(googleBtn()); }
acctPanel.append(out);
} else if (api().owner()) {
acctPanel.append(el('strong', '', T('أنت مسجّل كمالك')));
const mk = el('button', 'auth-btn', T('إنشاء ملفي الشخصي')); mk.type = 'button'; mk.addEventListener('click', async () => { closePops(); if (await ensureProfile(true)) openProfile(false); });
const out = el('button', 'auth-btn ghost', T('تسجيل الخروج')); out.type = 'button'; out.addEventListener('click', async () => { closePops(); await sb.auth.signOut(); });
acctPanel.append(mk, out);
} else {
acctPanel.append(el('strong', '', T('حسابي')), el('p', 'muted', T('أنشئ ملفاً شخصياً بصورة ووصف واسم تختاره، أو سجّل الدخول بـ Google لتحمي اسمك وتصلك إشعارات تعليقاتك.')));
const mk = el('button', 'auth-btn', T('إنشاء ملفي الشخصي')); mk.type = 'button'; mk.addEventListener('click', async () => { closePops(); if (await ensureProfile(true)) openProfile(true); });
acctPanel.append(mk, googleBtn(), el('p', 'muted small', T('الدخول عبر حساب Google الرسمي: لا نرى كلمة مرورك ولا نحفظها.')));
}
if (installEv) acctPanel.append(installBtn());
}
const dlg = el('dialog', 'dlg'); dlg.setAttribute('aria-labelledby', 'pfTitle');
dlg.innerHTML = '<form id="pfForm" novalidate><div class="d-head"><h2 id="pfTitle"></h2><button type="button" id="pfClose" class="auth-btn ghost">×</button></div>' +
'<div class="pf-avatar"><span id="pfAv"></span><div class="pf-btns"><label class="auth-btn pf-file"><span id="pfPick"></span><input id="pfFile" type="file" accept="image/png,image/jpeg,image/webp" hidden></label><button type="button" id="pfRemove" class="auth-btn ghost"></button></div></div>' +
'<label><span id="pfNameL"></span><input id="pfName" type="text" maxlength="20" autocomplete="nickname"></label>' +
'<label><span id="pfBioL"></span><textarea id="pfBio" maxlength="160" rows="3"></textarea></label><span class="muted small" id="pfCount"></span>' +
'<p id="pfMsg" role="alert" class="muted"></p><button class="auth-btn primary" id="pfSave" type="submit"></button></form>';
document.body.append(dlg);
const pf = id => dlg.querySelector('#' + id);
let pendingBlob = null, removeAvatar = false, previewUrl = '';
function fillLabels() {
pf('pfNameL').textContent = T('الاسم الظاهر في تعليقاتك'); pf('pfBioL').textContent = T('وصف قصير عنك (اختياري)');
pf('pfPick').textContent = T('تغيير الصورة'); pf('pfRemove').textContent = T('حذف الصورة'); pf('pfSave').textContent = T('حفظ');
pf('pfClose').setAttribute('aria-label', T('إغلاق')); pf('pfCount').textContent = pf('pfBio').value.length + '/160';
}
function setPreview(profile, blob) {
const box = pf('pfAv'); box.textContent = ''; if (previewUrl) URL.revokeObjectURL(previewUrl);
if (blob) { previewUrl = URL.createObjectURL(blob); const a = el('span', 'avatar'); a.style.width = a.style.height = '84px'; const im = el('img'); im.src = previewUrl; im.alt = ''; im.width = im.height = 84; a.append(im); box.append(a); }
else box.append(window.DOEY_AVATAR(removeAvatar ? { ...profile, avatar_url: null } : profile, pf('pfName').value || profile.display_name, 84));
}
function openProfile(welcome) {
const p = api().profile(); if (!p) return;
pendingBlob = null; removeAvatar = false; pf('pfMsg').textContent = '';
pf('pfTitle').textContent = welcome ? T('أهلاً بك! أكمل ملفك الشخصي') : T('ملفي الشخصي');
pf('pfName').value = p.display_name; pf('pfName').readOnly = api().owner(); pf('pfBio').value = p.bio || ''; fillLabels(); setPreview(p, null);
if (api().owner()) pf('pfMsg').textContent = T('اسم المالك ثابت (Doey)، ويمكنك تغيير الصورة والوصف.');
dlg.showModal();
}
pf('pfClose').addEventListener('click', () => dlg.close());
pf('pfBio').addEventListener('input', () => { pf('pfCount').textContent = pf('pfBio').value.length + '/160'; });
pf('pfName').addEventListener('input', () => { if (!pendingBlob) setPreview(api().profile(), null); });
pf('pfRemove').addEventListener('click', () => { pendingBlob = null; removeAvatar = true; setPreview(api().profile(), null); });
async function processImage(file) {
if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) throw new Error('type');
if (file.size > 8 * 1024 * 1024) throw new Error('big');
const bmp = await createImageBitmap(file), s = Math.min(bmp.width, bmp.height), cv = document.createElement('canvas'); cv.width = cv.height = 256;
cv.getContext('2d').drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, 256, 256);
let blob = await new Promise(r => cv.toBlob(r, 'image/webp', 0.85)); if (!blob || blob.type !== 'image/webp') blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.85));
return blob;
}
pf('pfFile').addEventListener('change', async e => {
const f = e.target.files[0]; if (!f) return; pf('pfMsg').textContent = '';
try { pendingBlob = await processImage(f); removeAvatar = false; setPreview(api().profile(), pendingBlob); }
catch (err) { pf('pfMsg').textContent = T('الصورة غير صالحة. اختر صورة PNG أو JPG أو WEBP.'); }
e.target.value = '';
});
dlg.querySelector('#pfForm').addEventListener('submit', async e => {
e.preventDefault(); const p = api().profile(), msg = pf('pfMsg'); msg.textContent = '';
const name = pf('pfName').value.trim().replace(/\s+/g, ' '), bio = pf('pfBio').value.trim();
if (!api().owner() && !NAME_RE.test(name)) { msg.textContent = T('الاسم من 2 إلى 20 حرفاً: عربي أو إنجليزي أو أرقام أو _ فقط.'); return; }
pf('pfSave').disabled = true;
try {
let avatar_url = removeAvatar ? null : p.avatar_url, uploaded = null;
if (pendingBlob) {
const ext = pendingBlob.type === 'image/webp' ? 'webp' : 'jpg', path = p.id + '/' + Date.now() + '.' + ext;
const up = await sb.storage.from('avatars').upload(path, pendingBlob, { contentType: pendingBlob.type, cacheControl: '31536000', upsert: false });
if (up.error) throw new Error('upload');
uploaded = path; avatar_url = sb.storage.from('avatars').getPublicUrl(path).data.publicUrl;
}
const r = await sb.from('profiles').update({ display_name: name, bio, avatar_url }).eq('id', p.id).select('id,display_name,bio,avatar_url').single();
if (r.error) { if (uploaded) sb.storage.from('avatars').remove([uploaded]); throw r.error; }
const old = p.avatar_url && p.avatar_url.split('/avatars/')[1];
if (old && old !== uploaded && (pendingBlob || removeAvatar)) sb.storage.from('avatars').remove([old]);
api().setProfile(r.data); renderAcctBtn(); dlg.close(); toast(T('تم حفظ ملفك الشخصي ✓'));
} catch (err) {
const m = (err && (err.message || '')) + '', c = err && err.code;
msg.textContent = c === '23505' ? T('هذا الاسم مستخدم، اختر اسماً آخر.') : /reserved/.test(m) ? T('هذا الاسم محجوز.') : m === 'upload' ? T('تعذّر رفع الصورة. تأكد أن حجمها صغير.') : T('تعذّر الحفظ. حاول مرة أخرى.');
}
pf('pfSave').disabled = false;
});
const card = el('dialog', 'dlg'); card.setAttribute('aria-label', T('ملف عضو'));
const cardBox = el('div', 'pcard'); const cardClose = el('button', 'auth-btn ghost', '×'); cardClose.type = 'button'; cardClose.addEventListener('click', () => card.close());
card.append(cardClose, cardBox); card.addEventListener('click', e => { if (e.target === card) card.close(); }); document.body.append(card);
document.addEventListener('doey-show-profile', e => {
const p = e.detail; cardBox.textContent = ''; cardClose.setAttribute('aria-label', T('إغلاق'));
cardBox.append(window.DOEY_AVATAR(p, p.display_name, 84), el('h3', '', p.display_name), p.site_owner ? el('span', 'owner-pill', '★ ' + T('مالك الموقع')) : p.verified ? el('span', 'member-badge big', '✓ ' + T('عضو مسجَّل')) : el('span'), el('p', 'muted', p.bio || T('لا يوجد وصف بعد.')));
card.showModal();
});
document.addEventListener('doey-login', google);
async function ensureProfile(manual) {
const u = api().user(); if (!u || (u.is_anonymous && !manual) || api().profile()) return false;
const md = u.user_metadata || {};
let base = api().owner() ? 'Doey' : String(manual ? (store.get('doey_name') || '') : (md.full_name || md.name || '')).replace(/[^A-Za-z0-9_ \u0600-\u06FF]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
if (base.length < 2) base = 'عضو';
for (let i = 0; i < 4; i++) {
const name = i ? base.slice(0, 16) + ' ' + (100 + Math.floor(Math.random() * 900)) : base;
const r = await sb.from('profiles').insert({ id: u.id, display_name: name, bio: '' }).select('id,display_name,bio,avatar_url').single();
if (!r.error) { api().setProfile(r.data); return true; }
if (r.error.code !== '23505') break;
}
return false;
}
document.addEventListener('doey-auth', async () => {
const created = await ensureProfile();
renderAcctBtn(); if (!acctPanel.hidden) renderAcct(); loadNotes();
if (created) openProfile(true);
});
document.addEventListener('doey-comments', () => { renderAcctBtn(); });
document.addEventListener('langchange', () => { updateBadge(); if (!bellPanel.hidden) renderBell(); if (!acctPanel.hidden) renderAcct(); fillLabels(); renderAcctBtn(); });
setInterval(() => { if (!document.hidden) loadNotes(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadNotes(); });
renderAcctBtn(); updateBadge();
})();
(function () {
const api = () => window.DOEY_API;
const $ = id => document.getElementById(id);
const T = s => (window.T ? window.T(s) : s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const toast = m => (window.showToast ? window.showToast(m) : null);
const actions = $('watchActions'), roomView = $('roomView'), friendsBox = $('friendsBox');
const NAME_RE = /^[A-Za-z0-9_ \-\u0600-\u06FF]{2,30}$/;
if (!api()) {
actions.querySelectorAll('button').forEach(b => { b.disabled = true; });
$('watchNote').hidden = false; friendsBox.append(el('p', 'muted', T('تعمل الغرف والأصدقاء بعد ربط الموقع بالخدمة.'))); return;
}
const sb = api().sb, me = () => api().user(), prof = () => api().profile();
const isMember = () => !!(prof() && api().google());
function ytId(u) {
u = (u || '').trim(); if (/^[A-Za-z0-9_-]{11}$/.test(u)) return u;
try {
const x = new URL(u), h = x.hostname.replace(/^(www|m)\./, '');
const ok = s => (/^[A-Za-z0-9_-]{11}$/.test(s || '') ? s : null);
if (h === 'youtu.be') return ok(x.pathname.slice(1, 12));
if (h === 'youtube.com' || h === 'youtube-nocookie.com' || h === 'music.youtube.com') {
if (x.searchParams.get('v')) return ok(x.searchParams.get('v').slice(0, 11));
const m = x.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/); if (m) return m[1];
}
} catch (e) {}
return null;
}
function mapError(err) {
const m = ((err && err.message) || '') + '', c = err && err.code;
if (c === '23505') return T('اسم الغرفة مستخدم، اختر اسماً آخر.');
if (/bad room name/.test(m)) return T('اسم الغرفة من 2 إلى 30 حرفاً: عربي أو إنجليزي أو أرقام أو _ أو -.');
if (/password required/.test(m)) return T('الغرفة الخاصة تحتاج كلمة مرور (4 أحرف على الأقل).');
if (/bad password/.test(m)) return T('كلمة المرور من 4 إلى 40 حرفاً.');
if (/too many rooms/.test(m)) return T('وصلت للحد الأقصى: غرفتان نشطتان. غادر غرفة أولاً.');
if (/bad video/.test(m)) return T('رابط يوتيوب غير صالح.');
if (/name taken|bad name/.test(m)) return T('اسمك غير متاح، اختر اسماً آخر.');
return T('تعذّر تنفيذ العملية. حاول مرة أخرى.');
}
function mkDialog(titleKey) {
const d = el('dialog', 'dlg wide'); d.setAttribute('aria-label', T(titleKey));
d.addEventListener('click', e => { if (e.target === d) d.close(); }); document.body.append(d); return d;
}
function header(d, titleKey) {
const h = el('div', 'd-head'); const t = el('h2', '', T(titleKey)); const x = el('button', 'auth-btn ghost', '×'); x.type = 'button'; x.setAttribute('aria-label', T('إغلاق')); x.addEventListener('click', () => d.close()); h.append(t, x); return h;
}
const field = (labelKey, input) => { const l = el('label'); l.append(el('span', '', T(labelKey)), input); return l; };
function nickField() {
if (prof()) return null;
const i = el('input'); i.type = 'text'; i.maxLength = 20; i.value = store.get('doey_name'); i.autocomplete = 'nickname'; i.id = 'nickIn'; return i;
}
const nickValue = i => (prof() ? null : (i ? i.value.trim() : null));
function openCreate() {
const d = mkDialog('إنشاء غرفة'); const f = el('form'); f.noValidate = true;
const name = el('input'); name.type = 'text'; name.maxLength = 30; name.required = true;
const pw = el('input'); pw.type = 'password'; pw.maxLength = 40; pw.autocomplete = 'new-password';
const vis = el('div', 'radios');
const mkR = (v, k, on) => { const l = el('label', 'radio'); const r = el('input'); r.type = 'radio'; r.name = 'vis'; r.value = v; r.checked = on; l.append(r, el('span', '', T(k))); return l; };
vis.append(mkR('public', 'عامة (تظهر في قائمة الغرف)', true), mkR('private', 'خاصة (لا تظهر، تُفتح باسمها بالضبط وكلمة المرور)', false));
const url = el('input'); url.type = 'url'; url.required = true; url.placeholder = 'https://www.youtube.com/watch?v=...'; url.dir = 'ltr';
const nick = nickField(); const msg = el('p', 'muted'); msg.setAttribute('role', 'alert');
const ok = el('button', 'auth-btn primary', T('إنشاء الغرفة')); ok.type = 'submit';
f.append(header(d, 'إنشاء غرفة'), field('تخصيص اسم الغرفة', name), field('تخصيص كلمة المرور (اختيارية للعامة، مطلوبة للخاصة)', pw), (() => { const w = el('div', 'fld'); w.append(el('span', '', T('عامة أو خاصة')), vis); return w; })(), field('رابط الفيديو لكي تشاهده معاً (يوتيوب)', url));
if (nick) f.append(field('اسمك في الغرفة', nick));
f.append(msg, ok); d.append(f);
f.addEventListener('submit', async e => {
e.preventDefault(); msg.textContent = '';
const id = ytId(url.value), isPub = f.querySelector('input[name=vis]:checked').value === 'public', n = name.value.trim().replace(/\s+/g, ' ');
if (!NAME_RE.test(n)) { msg.textContent = mapError({ message: 'bad room name' }); return; }
if (!id) { msg.textContent = T('رابط يوتيوب غير صالح.'); return; }
if (!isPub && pw.value.length < 4) { msg.textContent = mapError({ message: 'password required' }); return; }
ok.disabled = true;
if (!(await api().ensureSession())) { msg.textContent = T('تعذّر تنفيذ العملية. حاول مرة أخرى.'); ok.disabled = false; return; }
const nv = nickValue(nick); if (nv) store.set('doey_name', nv);
const r = await sb.rpc('create_room', { p_name: n, p_password: pw.value, p_public: isPub, p_video: id, p_nick: nv });
ok.disabled = false;
if (r.error) { msg.textContent = mapError(r.error); return; }
d.close(); d.remove(); enterRoom(r.data);
});
d.addEventListener('close', () => d.remove()); d.showModal(); name.focus();
}
function openJoin(mode, preset) {
const friends = mode === 'friends', d = mkDialog(friends ? 'غرف الأصدقاء' : 'الدخول إلى غرفة');
const box = el('div', 'join-box'); const q = el('input'); q.type = 'search'; q.placeholder = T('ابحث عن غرفة باسمها...'); q.setAttribute('aria-label', T('ابحث عن غرفة باسمها...')); q.autocomplete = 'off';
const list = el('ul', 'room-list'); const msg = el('p', 'muted'); msg.setAttribute('role', 'status');
const pwRow = el('form', 'pw-row'); pwRow.hidden = true; const pw = el('input'); pw.type = 'password'; pw.placeholder = T('كلمة مرور الغرفة'); pw.maxLength = 40; pw.autocomplete = 'off';
const go = el('button', 'auth-btn', T('انضمام')); go.type = 'submit'; pwRow.append(pw, go);
const nick = nickField(); let target = null;
box.append(header(d, friends ? 'غرف الأصدقاء' : 'الدخول إلى غرفة'));
if (!friends) box.append(q);
if (nick) box.append(field('اسمك في الغرفة', nick));
box.append(msg, list, pwRow); d.append(box);
async function join(room, password) {
msg.textContent = ''; if (!(await api().ensureSession())) { msg.textContent = T('تعذّر تنفيذ العملية. حاول مرة أخرى.'); return; }
const nv = nickValue(nick); if (nv) store.set('doey_name', nv);
const r = await sb.rpc('join_room', { p_room: room.id, p_password: password || '', p_nick: nv });
if (r.error) { msg.textContent = mapError(r.error); return; }
const j = r.data || {};
if (j.ok) { d.close(); enterRoom(room.id); return; }
msg.textContent = j.reason === 'wrong_password' ? T('كلمة المرور غير صحيحة.') : j.reason === 'locked' ? T('محاولات كثيرة خاطئة. انتظر 10 دقائق.') : j.reason === 'full' ? T('الغرفة ممتلئة.') : T('الغرفة غير موجودة أو انتهت.');
}
function render(rows) {
list.textContent = '';
if (!rows.length) { list.append(el('li', 'muted empty-li', T(friends ? 'لا توجد غرف لأصدقائك الآن.' : 'لا توجد غرف مطابقة. جرّب اسماً آخر أو أنشئ غرفتك.'))); return; }
rows.forEach(r => {
const li = el('li', 'room-item'); const info = el('div');
info.append(el('strong', '', r.name)); const meta = el('div', 'muted small', (r.has_password ? '🔒 ' : '🔓 ') + (r.is_public ? T('عامة') : T('خاصة')) + ' · ' + T('المضيف:') + ' ' + r.host_name + ' · ' + r.members + ' ' + T('مشاهد'));
info.append(meta); const b = el('button', 'auth-btn', T('انضمام')); b.type = 'button';
b.addEventListener('click', () => { if (r.has_password) { target = r; pwRow.hidden = false; pw.value = ''; pw.placeholder = T('كلمة مرور الغرفة') + ': ' + r.name; pw.focus(); } else join(r, ''); });
li.append(info, b); list.append(li);
});
}
async function load() {
msg.textContent = '';
if (!(await api().ensureSession())) { msg.textContent = T('تعذّر تنفيذ العملية. حاول مرة أخرى.'); return; }
if (friends && !isMember()) { list.textContent = ''; msg.textContent = T('سجّل الدخول بـ Google لترى غرف أصدقائك.'); const g = el('button', 'google-btn'); g.type = 'button'; g.append(el('span', 'g-logo', 'G'), el('span', '', T('تسجيل الدخول بـ Google'))); g.addEventListener('click', () => { d.close(); document.dispatchEvent(new Event('doey-login')); }); list.append(el('li')); list.lastChild.append(g); return; }
const r = friends ? await sb.rpc('friend_rooms') : await sb.rpc('find_rooms', { q: q.value });
if (r.error) { msg.textContent = mapError(r.error); return; }
render(r.data || []);
}
let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(load, 300); });
pwRow.addEventListener('submit', e => { e.preventDefault(); if (target) join(target, pw.value); });
if (preset) q.value = preset;
d.addEventListener('close', () => d.remove()); d.showModal(); load();
}
let room = null, ch = null, player = null, members = {}, applying = 0, lastT = 0, lastTs = 0, playingNow = false, timers = [];
let ytReady = null;
function loadYT() {
if (ytReady) return ytReady;
ytReady = new Promise((res, rej) => {
if (window.YT && window.YT.Player) return res();
window.onYouTubeIframeAPIReady = () => res();
const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ytReady = null; rej(); }; document.head.append(s);
});
return ytReady;
}
const curT = () => { try { return player.getCurrentTime() || 0; } catch (e) { return 0; } };
const state = () => { try { return player.getPlayerState(); } catch (e) { return -1; } };
const send = payload => { if (ch) ch.send({ type: 'broadcast', event: 'sync', payload }); };
const apply = fn => { applying++; try { fn(); } catch (e) {} setTimeout(() => { applying = Math.max(0, applying - 1); }, 900); };
const leaderId = () => { if (members[room.host]) return room.host; return Object.keys(members).sort((a, b) => members[a].joined - members[b].joined)[0]; };
const iAmLeader = () => me() && leaderId() === me().id;
const sendState = () => send({ type: 'state', playing: state() === 1, t: curT(), v: room.video_id });
function onMsg(m) {
if (!player || !player.getPlayerState || !m) return;
if (m.type === 'play') apply(() => { if (Math.abs(curT() - m.t) > 1) player.seekTo(m.t, true); player.playVideo(); });
else if (m.type === 'pause') apply(() => { player.pauseVideo(); player.seekTo(m.t, true); });
else if (m.type === 'seek') apply(() => player.seekTo(m.t, true));
else if (m.type === 'video' || m.type === 'rename') syncFromDb();
else if (m.type === 'closed') { setTimeout(checkClosed, 900); setTimeout(checkClosed, 3000); }
else if (m.type === 'chat') addChat(m, false);
else if (m.type === 'react') floatReact(m.e);
else if (m.type === 'hello') { if (iAmLeader()) sendState(); }
else if (m.type === 'state') {
if (m.v && m.v !== room.video_id) { syncFromDb(); return; }
const st = state(); if (Math.abs(curT() - m.t) > 2) apply(() => player.seekTo(m.t, true));
if (m.playing && st !== 1 && st !== 3) apply(() => player.playVideo()); if (!m.playing && st === 1) apply(() => player.pauseVideo());
}
}
function renderMembers() {
const box = $('rvMembers'); if (!box) return; box.textContent = '';
Object.keys(members).forEach(k => box.append(el('span', 'mem-chip' + (k === room.host ? ' host' : ''), (k === room.host ? '👑 ' : '👤 ') + members[k].name + (api().ownerId && k === api().ownerId() ? ' ★' : ''))));
$('rvCount').textContent = Object.keys(members).length + ' ' + T('مشاهد');
}
let chatLog = null, lastSent = 0;
const EMOJI = ['👍', '❤️', '😂', '😮', '👏', '🔥'];
const myName = () => (prof() && prof().display_name) || store.get('doey_name') || T('زائر');
function addChat(m, mine) {
if (!chatLog) return; const t = String(m.text || '').slice(0, 200).trim(), n = String(m.name || '—').slice(0, 20); if (!t) return;
const li = el('li', 'chat-msg' + (mine ? ' mine' : '')); li.append(el('b', '', n + ': '), document.createTextNode(t)); chatLog.append(li);
while (chatLog.children.length > 100) chatLog.firstChild.remove(); chatLog.scrollTop = chatLog.scrollHeight;
}
function floatReact(e) {
if (!EMOJI.includes(e)) return; const box = roomView.querySelector('.player-box'); if (!box) return;
const s = el('span', 'react', e); s.style.insetInlineStart = (8 + Math.random() * 80) + '%'; box.append(s); setTimeout(() => s.remove(), 2300);
}
async function syncFromDb() {
if (!room) return;
const r = await sb.from('rooms').select('id,host,host_name,name,is_public,video_id').eq('id', room.id).single();
if (r.error || !r.data) return checkClosed();
const d = r.data;
if (d.name !== room.name) { room.name = d.name; const h = roomView.querySelector('.room-head h3'); if (h) h.textContent = '🎬 ' + d.name; }
if (d.video_id !== room.video_id) { room.video_id = d.video_id; apply(() => player.loadVideoById(d.video_id)); }
}
async function closeLocal() { await leaveLocal(); store.set('doey_room', ''); roomView.hidden = true; roomView.textContent = ''; actions.hidden = false; }
async function checkClosed() {
if (!room) return; const r = await sb.from('rooms').select('id').eq('id', room.id).single();
if (r.error || !r.data) { toast(T('أغلق المضيف الغرفة.')); await closeLocal(); }
}
async function enterRoom(id) {
const r = await sb.from('rooms').select('id,host,host_name,name,is_public,video_id').eq('id', id).single();
if (r.error || !r.data) { toast(T('الغرفة غير موجودة أو انتهت.')); store.set('doey_room', ''); return; }
if (room) await leaveLocal();
room = r.data; store.set('doey_room', room.id); members = {}; chatLog = el('ul', 'chat-log');
actions.hidden = true; roomView.hidden = false; buildRoomView();
try { await loadYT(); } catch (e) { $('rvStatus').textContent = T('تعذّر تحميل مشغّل يوتيوب. تحقق من اتصالك.'); return; }
player = new YT.Player('ytBox', { host: 'https://www.youtube-nocookie.com', videoId: room.video_id, width: '100%', height: '100%',
playerVars: { playsinline: 1, rel: 0, modestbranding: 1, origin: location.origin },
events: { onReady: connect, onStateChange: e => { if (applying) return; if (e.data === 1) send({ type: 'play', t: curT() }); else if (e.data === 2) send({ type: 'pause', t: curT() }); } } });
roomView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
async function connect() {
const s = await sb.auth.getSession(); if (s.data.session) sb.realtime.setAuth(s.data.session.access_token);
const uid = me().id, nm = (prof() && prof().display_name) || store.get('doey_name') || T('زائر');
ch = sb.channel('room:' + room.id, { config: { private: true, broadcast: { self: false }, presence: { key: uid } } });
ch.on('broadcast', { event: 'sync' }, ({ payload }) => onMsg(payload));
ch.on('presence', { event: 'sync' }, () => { const st = ch.presenceState(); members = {}; Object.keys(st).forEach(k => { const m = st[k][0] || {}; members[k] = { name: m.name || '—', joined: m.joined || 0 }; }); renderMembers(); });
ch.subscribe(status => {
if (status === 'SUBSCRIBED') { ch.track({ name: nm, joined: Date.now() }); send({ type: 'hello' }); $('rvStatus').textContent = T('متصل ✓ التشغيل متزامن مع من في الغرفة'); }
else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') $('rvStatus').textContent = T('انقطع الاتصال، جارٍ إعادة المحاولة...');
});
timers.push(setInterval(() => { if (!player || !player.getPlayerState) return; const t = curT(), now = Date.now(), exp = lastT + (playingNow ? (now - lastTs) / 1000 : 0);
if (!applying && lastTs && Math.abs(t - exp) > 1.8) send({ type: 'seek', t }); playingNow = state() === 1; lastT = t; lastTs = now; }, 700));
timers.push(setInterval(() => { if (iAmLeader()) sendState(); }, 5000));
timers.push(setInterval(() => sb.rpc('touch_room', { p_room: room.id }), 240000));
}
async function leaveLocal() {
timers.forEach(clearInterval); timers = [];
if (ch) { try { await sb.removeChannel(ch); } catch (e) {} ch = null; }
if (player && player.destroy) { try { player.destroy(); } catch (e) {} } player = null; room = null; members = {}; chatLog = null;
}
async function leave() {
const id = room && room.id; await closeLocal();
if (id) sb.rpc('leave_room', { p_room: id });
}
function buildRoomView() {
const keep = roomView.querySelector('.player-box'); roomView.textContent = '';
const head = el('div', 'room-head'); const left = el('div');
left.append(el('h3', '', '🎬 ' + room.name), el('span', 'chip', room.is_public ? T('عامة') : T('خاصة')), el('span', 'muted', ' ' + T('المضيف:') + ' ' + room.host_name), (api().ownerId && api().ownerId() === room.host) ? (() => { const o = el('span', 'owner-badge', '★'); o.title = T('مالك الموقع'); return o; })() : document.createTextNode(''));
const right = el('div', 'room-btns'); const inv = el('button', 'auth-btn ghost', '🔗 ' + T('نسخ رابط الدعوة')); inv.type = 'button';
inv.addEventListener('click', async () => { const u = location.origin + location.pathname + '#room=' + encodeURIComponent(room.name); try { await navigator.clipboard.writeText(u); toast(T('تم نسخ رابط الدعوة ✓')); } catch (e) { toast(u); } });
right.append(inv);
const isHost = me() && room.host === me().id; let rf = null;
if (isHost) {
const ren = el('button', 'auth-btn ghost', '✏️ ' + T('تعديل اسم الغرفة')); ren.type = 'button';
const del = el('button', 'auth-btn danger', '🗑️ ' + T('حذف الغرفة')); del.type = 'button';
rf = el('form', 'video-form'); rf.hidden = true; const ri = el('input'); ri.type = 'text'; ri.maxLength = 30; ri.value = room.name; ri.required = true; ri.setAttribute('aria-label', T('تعديل اسم الغرفة'));
const rb = el('button', 'auth-btn', T('حفظ')); rb.type = 'submit'; rf.append(ri, rb);
ren.addEventListener('click', () => { rf.hidden = !rf.hidden; if (!rf.hidden) { ri.value = room.name; ri.focus(); } });
rf.addEventListener('submit', async e => { e.preventDefault(); const n = ri.value.trim().replace(/\s+/g, ' ');
if (!NAME_RE.test(n)) { toast(mapError({ message: 'bad room name' })); return; }
const r = await sb.rpc('rename_room', { p_room: room.id, p_name: n }); if (r.error) { toast(mapError(r.error)); return; }
if (!r.data) { toast(T('تعذّر تنفيذ العملية. حاول مرة أخرى.')); return; }
room.name = n; head.querySelector('h3').textContent = '🎬 ' + n; rf.hidden = true; send({ type: 'rename' }); toast(T('تم تعديل اسم الغرفة ✓')); });
del.addEventListener('click', async () => { if (!confirm(T('حذف الغرفة نهائياً؟ سيُخرَج كل المشاهدين.'))) return;
send({ type: 'closed' }); await new Promise(r => setTimeout(r, 400));
const r = await sb.rpc('delete_room', { p_room: room.id }); if (r.error || !r.data) { toast(T('تعذّر تنفيذ العملية. حاول مرة أخرى.')); return; }
await closeLocal(); toast(T('تم حذف الغرفة ✓')); });
right.append(ren, del);
}
const lv = el('button', 'auth-btn', T('مغادرة الغرفة')); lv.type = 'button'; lv.addEventListener('click', leave); right.append(lv); head.append(left, right);
let box = keep; if (!box) { box = el('div', 'player-box'); const yt = el('div'); yt.id = 'ytBox'; box.append(yt); }
const bar = el('div', 'room-bar'); const st = el('span', 'muted'); st.id = 'rvStatus'; st.setAttribute('role', 'status'); st.textContent = ch ? T('متصل ✓ التشغيل متزامن مع من في الغرفة') : T('جارٍ الاتصال...');
const cnt = el('strong'); cnt.id = 'rvCount'; const mem = el('div', 'mem-chips'); mem.id = 'rvMembers'; bar.append(st, cnt, mem);
const react = el('div', 'react-bar'); EMOJI.forEach(e => { const b = el('button', 'react-btn', e); b.type = 'button'; b.setAttribute('aria-label', e); b.addEventListener('click', () => { send({ type: 'react', e }); floatReact(e); }); react.append(b); });
const chat = el('div', 'chat'); const cf = el('form', 'chat-form'); const ci = el('input'); ci.type = 'text'; ci.maxLength = 200; ci.placeholder = T('اكتب رسالة للغرفة...'); ci.setAttribute('aria-label', T('اكتب رسالة للغرفة...')); ci.autocomplete = 'off';
const cb = el('button', 'auth-btn', T('إرسال')); cb.type = 'submit'; cf.append(ci, cb);
cf.addEventListener('submit', e => { e.preventDefault(); const t = ci.value.trim(), now = Date.now(); if (!t || now - lastSent < 700 || !ch) return; lastSent = now; const m = { type: 'chat', name: myName(), text: t.slice(0, 200) }; send(m); addChat(m, true); ci.value = ''; });
chat.append(el('strong', '', T('دردشة الغرفة')), chatLog, cf);
roomView.append(head, ...(rf ? [rf] : []), box, bar, react, chat, el('p', 'muted small', T('إن لم يبدأ الفيديو تلقائياً اضغط تشغيل مرة واحدة. أي شخص في الغرفة يستطيع التشغيل والإيقاف والتقديم، ويغيّر المضيف وحده الفيديو.')));
if (isHost) {
const f = el('form', 'video-form'); const u = el('input'); u.type = 'url'; u.placeholder = T('رابط فيديو يوتيوب جديد'); u.dir = 'ltr'; u.required = true;
const b = el('button', 'auth-btn', T('تغيير الفيديو')); b.type = 'submit'; f.append(u, b);
f.addEventListener('submit', async e => { e.preventDefault(); const id = ytId(u.value); if (!id) { toast(T('رابط يوتيوب غير صالح.')); return; }
const r = await sb.rpc('set_room_video', { p_room: room.id, p_video: id }); if (r.error || !r.data) { toast(T('تعذّر تنفيذ العملية. حاول مرة أخرى.')); return; }
room.video_id = id; apply(() => player.loadVideoById(id)); send({ type: 'video', id }); u.value = ''; });
roomView.append(f);
}
}
async function renderFriends() {
friendsBox.textContent = '';
if (!isMember()) {
const c = el('div', 'card friend-login'); c.append(el('p', '', T('سجّل الدخول بحساب Google لإضافة الأصدقاء ومشاهدة غرفهم.')));
const g = el('button', 'google-btn'); g.type = 'button'; g.append(el('span', 'g-logo', 'G'), el('span', '', T('تسجيل الدخول بـ Google'))); g.addEventListener('click', () => document.dispatchEvent(new Event('doey-login')));
c.append(g); friendsBox.append(c); return;
}
const add = el('form', 'add-friend'); const inp = el('input'); inp.type = 'text'; inp.maxLength = 20; inp.placeholder = T('اسم صديقك كما يظهر في حسابه'); inp.required = true; inp.setAttribute('aria-label', T('اسم صديقك كما يظهر في حسابه'));
const b = el('button', 'auth-btn', T('إرسال طلب صداقة')); b.type = 'submit'; const msg = el('p', 'muted'); msg.setAttribute('role', 'status'); add.append(inp, b);
add.addEventListener('submit', async e => { e.preventDefault(); b.disabled = true;
const r = await sb.rpc('send_friend_request', { p_name: inp.value }); b.disabled = false;
const m = { sent: 'تم إرسال طلب الصداقة ✓', not_found: 'لا يوجد عضو بهذا الاسم.', self: 'لا يمكنك إضافة نفسك.', exists: 'بينكما طلب أو صداقة بالفعل.', too_many: 'لديك طلبات كثيرة معلّقة.', need_profile: 'أكمل ملفك الشخصي أولاً.' };
msg.textContent = r.error ? T('تعذّر تنفيذ العملية. حاول مرة أخرى.') : T(m[r.data] || m.not_found); if (r.data === 'sent') { inp.value = ''; renderFriends(); } });
friendsBox.append(add, msg);
const r = await sb.rpc('list_friends'); const rows = r.data || [];
const groups = [['طلبات صداقة وصلتك', rows.filter(x => x.status === 'pending' && x.direction === 'in'), 'in'], ['أصدقائي', rows.filter(x => x.status === 'accepted'), 'ok'], ['طلبات أرسلتها', rows.filter(x => x.status === 'pending' && x.direction === 'out'), 'out']];
groups.forEach(([title, items, kind]) => {
if (kind !== 'ok' && !items.length) return;
friendsBox.append(el('h3', 'fr-title', T(title) + ' (' + items.length + ')'));
const ul = el('ul', 'friend-list'); if (!items.length) ul.append(el('li', 'muted', T('لا يوجد أصدقاء بعد. أرسل طلباً باسم صديقك.')));
items.forEach(f => {
const li = el('li', 'friend-item'); li.append(window.DOEY_AVATAR({ avatar_url: f.other_avatar }, f.other_name, 40), el('strong', '', f.other_name)); const bt = el('div', 'fr-btns');
const mk = (k, cls, fn) => { const x = el('button', cls, T(k)); x.type = 'button'; x.addEventListener('click', async () => { x.disabled = true; await fn(); renderFriends(); }); return x; };
if (kind === 'in') bt.append(mk('قبول', 'auth-btn', () => sb.rpc('respond_friend_request', { p_id: f.id, p_accept: true })), mk('رفض', 'auth-btn ghost', () => sb.rpc('respond_friend_request', { p_id: f.id, p_accept: false })));
else bt.append(mk(kind === 'ok' ? 'إزالة' : 'إلغاء الطلب', 'auth-btn ghost', () => sb.from('friendships').delete().eq('id', f.id)));
li.append(bt); ul.append(li);
});
friendsBox.append(ul);
});
}
$('wCreate').addEventListener('click', openCreate);
$('wJoin').addEventListener('click', () => openJoin('search'));
$('wFriends').addEventListener('click', () => openJoin('friends'));
document.addEventListener('doey-auth', async () => { renderFriends(); const id = store.get('doey_room'); if (id && !room && me()) enterRoom(id); });
document.addEventListener('langchange', () => { renderFriends(); if (room) { buildRoomView(); renderMembers(); } });
renderFriends();
function checkInvite() { if (location.hash.indexOf('#room=') === 0 && !room && !document.querySelector('dialog.dlg[open]')) { try { openJoin('search', decodeURIComponent(location.hash.slice(6))); } catch (e) {} } }
setTimeout(checkInvite, 900); addEventListener('hashchange', checkInvite);
})();
(function () {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const lang = () => document.documentElement.lang || 'ar';
const toast = m => (window.showToast ? window.showToast(m) : null);

/* Scroll progress bar */
const prog = $('scrollProgress');
if (prog) {
  let raf = 0;
  const updProg = () => {
    raf = 0;
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? Math.min(100, Math.max(0, (scrollY / h) * 100)) : 0) + '%';
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(updProg); }, { passive: true });
  addEventListener('resize', updProg, { passive: true });
  updProg();
}

/* Extend translations for Chats, Groups, Media & Hero CTAs */
const CHAT_I18N = {
  'الدردشات': ['Chats', 'Chats'],
  '🚀 مشاريعي': ['🚀 My projects', '🚀 Mis proyectos'],
  '💬 الدردشات': ['💬 Chats', '💬 Chats'],
  '🎬 شاهد مع صديقك': ['🎬 Watch with a friend', '🎬 Ver con un amigo'],
  'إضافة صديق': ['Add friend', 'Añadir amigo'],
  'إنشاء غروب': ['Create group', 'Crear grupo'],
  'الكل': ['All', 'Todos'],
  'الأصدقاء': ['Friends', 'Amigos'],
  'الغروبات': ['Groups', 'Grupos'],
  'ابحث في الدردشات...': ['Search chats...', 'Buscar chats...'],
  'اسم الصديق...': ['Friend name...', 'Nombre del amigo...'],
  'إضافة': ['Add', 'Añadir'],
  'اسم الغروب...': ['Group name...', 'Nombre del grupo...'],
  'أيقونة الغروب': ['Group icon', 'Icono del grupo'],
  'اختر الأصدقاء للانضمام:': ['Select friends to join:', 'Elige amigos para unirse:'],
  'لا يوجد أصدقاء لاختيارهم بعد، يمكنك إنشاء الغروب ثم إضافة أعضاء لاحقاً.': ['No friends to pick yet; you can create the group and add members later.', 'Aún no hay amigos; puedes crear el grupo y añadir miembros después.'],
  'إنشاء': ['Create', 'Crear'],
  'اختر محادثة أو أضف صديقاً للبدء': ['Select a chat or add a friend to start', 'Elige un chat o añade un amigo para empezar'],
  'تحدث مع أصدقائك وأرسل رسائل نصية وصوراً وإيموجيات وفيديوهات، أو أنشئ غروباً جماعياً.': ['Chat with your friends using text, images, emojis and videos, or create a group chat.', 'Chatea con tus amigos con texto, imágenes, emojis y videos, o crea un grupo.'],
  'لا توجد محادثات بعد': ['No chats yet', 'Aún no hay chats'],
  'اكتب رسالة...': ['Type a message...', 'Escribe un mensaje...'],
  'إرسال': ['Send', 'Enviar'],
  'إيموجي': ['Emoji', 'Emoji'],
  'إرسال صورة': ['Send image', 'Enviar imagen'],
  'إرسال فيديو': ['Send video', 'Enviar video'],
  'رجوع': ['Back', 'Volver'],
  'صديق': ['Friend', 'Amigo'],
  'عضو': ['member', 'miembro'],
  'العودة للأعلى': ['Back to top', 'Volver arriba'],
  'عضو واحد': ['1 member', '1 miembro'],
  'عضوان': ['2 members', '2 miembros'],
  'حذف المحادثة؟': ['Delete chat?', '¿Eliminar chat?'],
  'سيتم حذف جميع الرسائل من هذه المحادثة.': ['All messages in this chat will be deleted.', 'Se eliminarán todos los mensajes de este chat.'],
  'تم مسح المحادثة ✓': ['Chat cleared ✓', 'Chat limpiado ✓'],
  'تم الحفظ ✓': ['Saved ✓', 'Guardado ✓'],
  'حفظ الفيديو': ['Save video', 'Guardar video'],
  'عرض الفيديو': ['Video player', 'Reproductor de video'],
  'كتم الصوت': ['Mute', 'Silenciar'],
  'تشغيل الصوت': ['Unmute', 'Activar sonido'],
  'مستوى الصوت': ['Volume', 'Volumen'],
  'أعضاء': ['members', 'miembros'],
  'إضافة عضو': ['Add member', 'Añadir miembro'],
  'تمت إضافة الصديق ✓': ['Friend added ✓', 'Amigo añadido ✓'],
  'تم إنشاء الغروب ✓': ['Group created ✓', 'Grupo creado ✓'],
  'أدخل اسم الصديق أولاً.': ['Enter a friend name first.', 'Escribe el nombre del amigo primero.'],
  'أدخل اسم الغروب أولاً.': ['Enter a group name first.', 'Escribe el nombre del grupo primero.'],
  'الصديق موجود بالفعل في القائمة.': ['This friend is already in your list.', 'Este amigo ya está en tu lista.'],
  'سجّل الدخول بـ Google للمزامنة السحابية بين الأجهزة، أو ابدأ الدردشة محلياً الآن.': ['Sign in with Google to sync across devices, or chat locally right now.', 'Inicia sesión con Google para sincronizar entre dispositivos, o chatea localmente ahora.'],
  'صورة': ['Photo', 'Foto'],
  'فيديو': ['Video', 'Video'],
  'حجم الفيديو كبير جداً للمتصفح (الحد 25 ميجابايت).': ['Video is too large (max 25 MB).', 'El video es demasiado grande (máx. 25 MB).'],
  'تمت إضافة العضو ✓': ['Member added ✓', 'Miembro añadido ✓'],
  'طلبات صداقة': ['Friend requests', 'Solicitudes de amistad'],
  'قبول': ['Accept', 'Aceptar'],
  'رفض': ['Decline', 'Rechazar'],
  'إلغاء': ['Cancel', 'Cancelar'],
  'أنت': ['You', 'Tú'],
  'لا يوجد أعضاء متاحون للإضافة.': ['No available friends to add.', 'No hay amigos disponibles para añadir.'],
  'إغلاق': ['Close', 'Cerrar'],
  '🎥 عرض الفيديو': ['🎥 Video player', '🎥 Reproductor de video'],
  'تكبير': ['Expand', 'Ampliar'],
  '⬇ تحميل': ['⬇ Download', '⬇ Descargar'],
  'رد': ['Reply', 'Responder'],
  'نسخ': ['Copy', 'Copiar'],
  'حذف': ['Delete', 'Eliminar'],
  'تم نسخ الرسالة ✓': ['Message copied ✓', 'Mensaje copiado ✓'],
  'الرد على': ['Replying to', 'Respondiendo a'],
  'مسح المحادثة': ['Clear chat', 'Limpiar chat'],
  'أفلت الصورة أو الفيديو هنا للإرسال': ['Drop image or video here to send', 'Suelta la imagen o video aquí para enviar'],
  'اليوم': ['Today', 'Hoy'],
  'أمس': ['Yesterday', 'Ayer'],
  'تعذّر تشغيل الفيديو.': ['Could not play video.', 'No se pudo reproducir el video.'],
  'تفاعل': ['React', 'Reaccionar'],
  'إعدادات الغروب': ['Group settings', 'Ajustes del grupo'],
  'مسؤول الغروب': ['Group admin', 'Admin del grupo'],
  'مسؤول': ['Admin', 'Admin'],
  'أنت المسؤول': ['You are admin', 'Eres admin'],
  'عدد الأعضاء': ['Members', 'Miembros'],
  'أعضاء الغروب': ['Group members', 'Miembros del grupo'],
  'تغيير اسم الغروب': ['Change group name', 'Cambiar nombre del grupo'],
  'تغيير صورة الغروب': ['Change group picture', 'Cambiar imagen del grupo'],
  'رفع صورة': ['Upload image', 'Subir imagen'],
  'إزالة الصورة': ['Remove image', 'Quitar imagen'],
  'حفظ': ['Save', 'Guardar'],
  'كنيتك في الغروب': ['Your nickname in this group', 'Tu apodo en este grupo'],
  'اكتب كنية جديدة...': ['Enter a nickname...', 'Escribe un apodo...'],
  'مسح الكنية': ['Clear nickname', 'Borrar apodo'],
  'حذف الغروب': ['Delete group', 'Eliminar grupo'],
  'الخروج من الغروب': ['Leave group', 'Salir del grupo'],
  'هل أنت متأكد من حذف الغروب وجميع رسائله؟': ['Are you sure you want to delete this group and all its messages?', '¿Seguro que quieres eliminar este grupo y todos sus mensajes?'],
  'هل أنت متأكد من الخروج من هذا الغروب؟': ['Are you sure you want to leave this group?', '¿Seguro que quieres salir de este grupo?'],
  'تأكيد الحذف': ['Confirm delete', 'Confirmar eliminación'],
  'تأكيد الخروج': ['Confirm leave', 'Confirmar salida'],
  'تم تحديث اسم الغروب ✓': ['Group name updated ✓', 'Nombre del grupo actualizado ✓'],
  'تم تحديث صورة الغروب ✓': ['Group picture updated ✓', 'Imagen del grupo actualizada ✓'],
  'تم تحديث أيقونة الغروب ✓': ['Group icon updated ✓', 'Icono del grupo actualizado ✓'],
  'تم تحديث كنيتك ✓': ['Nickname updated ✓', 'Apodo actualizado ✓'],
  'تم مسح الكنية ✓': ['Nickname cleared ✓', 'Apodo borrado ✓'],
  'تم حذف الغروب ✓': ['Group deleted ✓', 'Grupo eliminado ✓'],
  'تم الخروج من الغروب ✓': ['You left the group ✓', 'Saliste del grupo ✓'],
  'فشل تنفيذ العملية، حاول مرة أخرى.': ['Action failed, please try again.', 'La acción falló, inténtalo de nuevo.'],
  'الاسم الأصلي': ['Original name', 'Nombre original'],
  'اضغط لعرض الإعدادات والأعضاء': ['Click for settings & members', 'Pulsa para ajustes y miembros'],
  'منطقة الخطر': ['Danger zone', 'Zona de peligro'],
  'لا يوجد أعضاء مسجلون بعد.': ['No members listed yet.', 'Aún no hay miembros.'],
  'تمت إزالة الصورة ✓': ['Image removed ✓', 'Imagen quitada ✓'],
  'صانع الغروب': ['Group creator', 'Creador del grupo'],
  'الإعدادات': ['Settings', 'Ajustes'],
  'سيظهر اسمك داخل الغروب:': ['Your name will appear as:', 'Tu nombre aparecerá como:']
};
const origT = window.T;
window.T = s => {
  const l = lang();
  if (l === 'ar') return s;
  const idx = l === 'en' ? 0 : l === 'es' ? 1 : -1;
  if (idx >= 0 && CHAT_I18N[s]) return CHAT_I18N[s][idx];
  return origT ? origT(s) : s;
};
const T = s => window.T(s);

function syncStaticBtns() {
  const cb = $('chatsBtn');
  if (cb) {
    cb.setAttribute('aria-label', T('الدردشات'));
    const sp = cb.querySelector('span:nth-child(2)');
    if (sp) sp.textContent = T('الدردشات');
  }
  const hb = $('heroChatsBtn');
  if (hb) hb.textContent = T('💬 الدردشات');
  const hp = document.querySelector('.hero-actions a[href="#projects"]');
  if (hp) hp.textContent = T('🚀 مشاريعي');
  const hw = document.querySelector('.hero-actions a[href="#watch"]');
  if (hw) hw.textContent = T('🎬 شاهد مع صديقك');
  const cd = $('chatsDialog');
  if (cd) cd.setAttribute('aria-label', T('الدردشات'));
  const vl = $('videoLightbox');
  if (vl) vl.setAttribute('aria-label', T('🎥 عرض الفيديو'));
}

const dlg = $('chatsDialog');
const chatsBtn = $('chatsBtn');
const heroChatsBtn = $('heroChatsBtn');
const chatsBadge = $('chatsBadge');
if (!dlg || !chatsBtn) return;

const api = () => window.DOEY_API || null;
const sb = () => (api() && api().sb) || null;
const me = () => (api() && api().user && api().user()) || null;
const prof = () => (api() && api().profile && api().profile()) || null;
const isGoogle = () => !!(api() && api().google && api().google());
const myId = () => (me() && me().id) || localStore.get('doey_guest_id', () => 'guest-' + Math.random().toString(36).slice(2, 10));
const myName = () => (prof() && prof().display_name) || (localStorage.getItem('doey_name') || '').trim() || T('أنت');

const localStore = {
  get(k, fallbackFn) {
    try {
      const v = localStorage.getItem(k);
      if (v) return v;
      if (fallbackFn) { const nv = fallbackFn(); localStorage.setItem(k, nv); return nv; }
      return '';
    } catch (e) { return fallbackFn ? fallbackFn() : ''; }
  },
  getJson(k, def) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  },
  setJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
};

const K_FRIENDS = 'doey_chats_friends_v1';
const K_GROUPS = 'doey_chats_groups_v1';
const K_MSGS = 'doey_chats_msgs_v1';
const K_UNREAD = 'doey_chats_unread_v1';

const EMOJIS = [
  '😀','😂','😍','🥰','😎','🤩','🥳','😭','😡','🤯','🤔','😴',
  '👍','👎','👏','🙌','🤝','🙏','💪','✌️','❤️','💙','💜','🔥',
  '✨','🎉','🎊','🎮','🏆','⚡','💯','👀','💀','🤡','🫶','🤗',
  '🌟','🎵','🎬','📸','🎥','💬','👑','🚀','🌈','🍕','☕','🧃'
];
const GROUP_ICONS = ['💬', '🎮', '🔥', '🎨', '🎵', '⭐', '🚀', '💙'];

const EMOJI_CATS = [
  ['😀', [
    '😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','🫠','😉','😊','😇','🥰','😍','🤩','😘','😗','☺️','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🫢','🫣','🤫','🤔','🫡','🤐','🤨','😐','😑','😶','🫥','😏','😒','🙄','😬','😮‍💨','🤥','🫨','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','😵‍💫','🤯','🤠','🥳','🥸','😎','🤓','🧐','😕','🫤','😟','🙁','☹️','😮','😯','😲','😳','🥺','🥹','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻','👽','👾','🤖'
  ]],
  ['👍', [
    '👋','🤚','🖐️','✋','🖖','🫱','🫲','🫳','🫴','🫷','🫸','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦿','🦵','🦶','👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁️','👅','👄','🫦','👶','🧒','👦','👧','🧑','👱','👨','🧔','👩','🧓','👴','👵','🙍','🙎','🙅','🙆','💁','🙋','🧏','🙇','🤦','🤷','👮','🕵️','💂','🥷','👷','🫅','🤴','👸','👳','👲','🧕','🤵','👰','🤰','🫃','🫄','👼','🎅','🤶','🦸','🦹','🧙','🧚','🧛','🧜','🧝','🧞','🧟','🧌','💆','💇','🚶','🧍','🧎','🏃','💃','🕺','👯','🧖','🧗','🏋️','🤼','🤸','⛹️','🤾','🏌️','🏇','🧘','🏄','🏊','🤽','🚣','🚴','🚵'
  ]],
  ['❤️', [
    '❤️','🧡','💛','💚','💙','🩵','💜','🤎','🖤','🩶','🤍','🩷','💔','❤️‍🔥','❤️‍🩹','❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️','✝️','☪️','🕉️','☸️','🪯','✡️','🔯','🕎','☯️','☦️','🛐','⛎','♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓','🆔','⚛️','💯','🔥','💥','💫','💦','💨','🕳️','✨','⭐','🌟','⚡','☄️','☀️','🌙','🌈','❄️','✅','❌','❓','❗','‼️','⁉️','⭕','🛑','⛔','🚫','💢','♻️','⚜️','🔱','📛','🔰','⚠️','🔔','🔕','🎵','🎶','➕','➖','✖️','➗','♾️','💲','💱','™️','©️','®️','✔️','☑️'
  ]],
  ['🐶', [
    '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷','🐽','🐸','🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞','🐜','🪰','🪲','🪳','🦟','🦗','🕷️','🕸️','🦂','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦓','🦍','🦧','🦣','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🦬','🐃','🐂','🐄','🐎','🐖','🐏','🐑','🦙','🐐','🦌','🐕','🐩','🦮','🐕‍🦺','🐈','🐈‍⬛','🪶','🐓','🦃','🦤','🦚','🦜','🦢','🦩','🕊️','🐇','🦝','🦨','🦡','🦫','🦦','🦥','🐁','🐀','🐿️','🦔','🌵','🎄','🌲','🌳','🌴','🪵','🌱','🌿','☘️','🍀','🎍','🪴','🎋','🍃','🍂','🍁','🍄','🐚','🪨','🌾','💐','🌷','🌹','🥀','🪷','🌺','🌸','🌼','🌻','🌞','🌝','🌛','🌜','🌚','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','🌎','🌍','🌏','☁️','⛅','⛈️','🌤️','🌥️','🌦️','🌧️','🌨️','🌩️','🌪️','🌫️','🌬️','☂️','☔','💧','🌊'
  ]],
  ['🍕', [
    '🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🫑','🌽','🥕','🫒','🧄','🧅','🥔','🍠','🥐','🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🦴','🌭','🍔','🍟','🍕','🫓','🥪','🥙','🧆','🌮','🌯','🫔','🥗','🥘','🫕','🥫','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','MOON','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🫘','🍯','🥛','🍼','🫖','☕','🍵','🧃','🥤','🧋','🫙','🍶','🍺','🍻','🥂','🍷','🫗','🥃','🍸','🍹','🧉','🍾','🧊','🥄','🍴','🍽️','🥣','🥡','🥢','🧂'
  ]],
  ['🎮', [
    '⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🪀','🏓','🏸','🏒','🏑','🥍','🏏','🪃','🥅','⛳','🪁','🏹','🎣','🤿','🥊','🥋','🎽','🛹','🛼','🛷','⛸️','🥌','🎿','⛷️','🏂','🪂','🏆','🥇','🥈','🥉','🏅','🎖️','🏵️','🎗️','🎫','🎟️','🎪','🤹','🎭','🩰','🎨','🎬','🎤','🎧','🎼','🎹','🥁','🪘','🎷','🎺','🪗','🎸','🪕','🎻','🎲','♟️','🎯','🎳','🎮','🕹️','🎰','🧩','🎉','🎊','🎈','🎁','🎀','🪅','🪩','🎆','🎇','🧨','✨','🎃','🎄','🎆','🎎','🎏','🎐','🧧'
  ]],
  ['🚀', [
    '🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🦯','🦽','🦼','🛴','🚲','🛵','🏍️','🛺','🚨','🚔','🚍','🚘','🚖','🚡','🚠','🚟','🚃','🚋','🚞','🚝','🚄','🚅','🚈','🚂','🚆','🚇','🚊','🚉','✈️','🛫','🛬','🛩️','💺','🛰️','🚀','🛸','🚁','🛶','⛵','🚤','🛥️','🛳️','⛴️','🚢','⚓','🪝','⛽','🚧','🚦','🚥','🗺️','🗿','🗽','🗼','🏰','🏯','🏟️','🎡','🎢','🎠','⛲','⛱️','🏖️','🏝️','🏜️','🌋','⛰️','🏔️','🗻','🏕️','⛺','🏠','🏡','🏘️','🏚️','🏗️','🏭','🏢','🏬','🏣','🏤','🏥','🏦','🏨','🏪','🏫','🏩','💒','🏛️','⛪','🕌','🕍','🛕','🕋','🌃','🏙️','🌄','🌅','🌆','🌇','🌉','🌌','🌠','🎇'
  ]],
  ['💡', [
    '⌚','📱','📲','💻','⌨️','🖥️','🖨️','🖱️','🖲️','🕹️','🗜️','💽','💾','💿','📀','📼','📷','📸','📹','🎥','📽️','🎞️','📞','☎️','📟','📠','📺','📻','🎙️','🎚️','🎛️','🧭','⏱️','⏲️','⏰','🕰️','⌛','⏳','📡','🔋','🪫','🔌','💡','🔦','🕯️','🪔','🧯','🛢️','💸','💵','💴','💶','💷','🪙','💰','💳','💎','⚖️','🪜','🧰','🪛','🔧','🔨','⚒️','🛠️','⛏️',' Carpentry','🔩','⚙️','🧱','⛓️','🧲','🔫','💣','🧨','🪓','🔪','🗡️','⚔️','🛡️','🔮','🪄','🧿','💈','⚗️','🔭','🔬','🕳️','🩹','🩺','💊','💉','🩸','🧬','🦠','🧫','🧪','🌡️','🧹','🪠','🧺','🧻','🚽','🚰','🚿','🛁','🧼','🪥','RAZOR','🧽','🪣','🧴','🔑','🗝️','🚪','🪑','🛋️','🛏️','🛌','🧸','🪆','🖼️','🪞','🪟','🛍️','🛒','🎁','✉️','📧','📨','📩','📤','📥','📦','📫','📪','📬','📭','📮','🗳️','✏️','✒️','🖋️','🖊️','🖌️','🖍️','📝','💼','📁','📂','🗂️','📅','📆','🗒️','🗓️','📇','📈','📉','📊','📋','📌','📍','📎','🖇️','📏','📐','✂️','🗃️','🗄️','🗑️','🔒','🔓','🔏','🔐','🔑','🏷️','🔖'
  ]]
];
// Filter out any accidental non-emoji placeholder strings
EMOJI_CATS.forEach(c => { c[1] = c[1].filter(x => !/[a-zA-Z]/.test(x)); });

function buildEmojiPicker(container, onPick, btnCls) {
  container.textContent = '';
  const tabsRow = el('div', 'emoji-tabs');
  const grid = el('div', 'emoji-full-grid');
  let activeCat = 0;

  const renderCat = idx => {
    activeCat = idx;
    tabsRow.querySelectorAll('.emoji-tab').forEach((b, i) => b.classList.toggle('active', i === idx));
    grid.textContent = '';
    const list = EMOJI_CATS[idx][1];
    const frag = document.createDocumentFragment();
    list.forEach(em => {
      const b = el('button', btnCls, em);
      b.type = 'button';
      b.addEventListener('click', e => {
        e.stopPropagation();
        onPick(em);
      });
      frag.append(b);
    });
    grid.append(frag);
    grid.scrollTop = 0;
  };

  EMOJI_CATS.forEach(([icon], i) => {
    const tb = el('button', 'emoji-tab' + (i === 0 ? ' active' : ''), icon);
    tb.type = 'button';
    tb.addEventListener('click', e => {
      e.stopPropagation();
      renderCat(i);
    });
    tabsRow.append(tb);
  });

  container.append(tabsRow, grid);
  renderCat(0);
}

function mkUiSvg(d) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.setAttribute('width', '18');
  s.setAttribute('height', '18');
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = d;
  return s;
}
const SVG_SETTINGS = '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>';
const SVG_TRASH = '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>';
const SVG_USER_PLUS = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>';
const SVG_VOL_ON = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';
const SVG_VOL_OFF = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
const SVG_DOWNLOAD = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>';
const SVG_CHECK = '<polyline points="20 6 9 17 4 12"/>';

let state = {
  tab: 'all',
  search: '',
  subpanel: null, // 'add-friend' | 'create-group' | 'add-member' | null
  activeKey: null, // 'dm:<id>' | 'grp:<id>'
  mobileView: 'list', // 'list' | 'chat'
  friends: [], // { id, name, avatar, source: 'cloud'|'local', uid }
  requests: [], // incoming cloud requests
  groups: [], // { id, name, icon, members: [{id, name}], source: 'cloud'|'local' }
  messages: {}, // { [roomKey]: [ { id, senderId, senderName, text, mediaType, mediaUrl, createdAt } ] }
  unread: localStore.getJson(K_UNREAD, {}),
  pendingMedia: null, // { type: 'image'|'video', url, file, name }
  replyTo: null, // { id, senderName, text, mediaType }
  cloudChats: null, // null = untested, true/false
  rtChannel: null
};

const bc = ('BroadcastChannel' in window) ? new BroadcastChannel('doey_chats_sync') : null;
if (bc) {
  bc.onmessage = e => {
    const d = e.data;
    if (!d || d.type !== 'msg') return;
    pushMessageLocal(d.roomKey, d.msg, false);
  };
}

function fmtTime(iso) {
  try {
    return new Intl.DateTimeFormat(lang(), { hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
  } catch (e) { return ''; }
}

function isEmojiOnly(str) {
  if (!str) return false;
  const s = str.trim();
  if (!s || s.length > 16) return false;
  return /^[\p{Emoji}\p{Emoji_Presentation}\u200d\ufe0f\s]+$/u.test(s) && !/[0-9a-zA-Z\u0600-\u06FF]/.test(s);
}

function dmKey(otherId) {
  const a = String(myId()), b = String(otherId);
  return 'dm:' + (a < b ? a + '_' + b : b + '_' + a);
}
function grpKey(gid) { return 'grp:' + gid; }

function updateBadge() {
  const total = Object.values(state.unread).reduce((acc, n) => acc + (Number(n) || 0), 0) + state.requests.length;
  chatsBadge.hidden = total === 0;
  chatsBadge.textContent = total > 9 ? '9+' : String(total);
}

async function detectCloudChats() {
  if (state.cloudChats !== null) return state.cloudChats;
  if (!sb() || !me()) { state.cloudChats = false; return false; }
  try {
    const r = await sb().from('chat_groups').select('id').limit(1);
    state.cloudChats = !r.error;
  } catch (e) { state.cloudChats = false; }
  return state.cloudChats;
}

async function loadAllData() {
  // Load local data first
  const locFriends = localStore.getJson(K_FRIENDS, []);
  const locGroups = localStore.getJson(K_GROUPS, []);
  const locMsgs = localStore.getJson(K_MSGS, {});
  state.messages = Object.assign({}, locMsgs, state.messages);

  let cloudFriends = [];
  let cloudReqs = [];
  if (sb() && isGoogle()) {
    try {
      const r = await sb().rpc('list_friends');
      const rows = r.data || [];
      cloudFriends = rows.filter(x => x.status === 'accepted').map(x => ({
        id: 'u_' + x.other_id,
        uid: x.other_id,
        name: x.other_name,
        avatar: x.other_avatar,
        source: 'cloud'
      }));
      cloudReqs = rows.filter(x => x.status === 'pending' && x.direction === 'in');
    } catch (e) {}
  }

  // Merge cloud + local friends (deduplicate by name)
  const seenNames = new Set(cloudFriends.map(f => f.name.toLowerCase()));
  state.friends = [...cloudFriends, ...locFriends.filter(f => !seenNames.has(f.name.toLowerCase()))];
  state.requests = cloudReqs;

  let cloudGroups = [];
  if (await detectCloudChats()) {
    try {
      let gr = await sb().from('chat_groups').select('id,name,icon,image_url,created_by').order('created_at', { ascending: false });
      if (gr.error) {
        gr = await sb().from('chat_groups').select('id,name,icon,created_by').order('created_at', { ascending: false });
      }
      if (gr.data) {
        cloudGroups = gr.data.map(g => ({
          id: g.id,
          name: g.name,
          icon: g.icon || '💬',
          imageUrl: g.image_url || '',
          createdBy: g.created_by || '',
          members: [],
          memberCount: 0,
          source: 'cloud'
        }));
      }
    } catch (e) {}
  }
  const normLoc = locGroups.map(g => ({
    ...g,
    icon: g.icon || '💬',
    imageUrl: g.imageUrl || '',
    createdBy: g.createdBy || (g.members && g.members[0] ? g.members[0].id : myId()),
    members: Array.isArray(g.members) ? g.members : [],
    source: 'local'
  }));
  const seenGids = new Set(cloudGroups.map(g => String(g.id)));
  state.groups = [...cloudGroups, ...normLoc.filter(g => !seenGids.has(String(g.id)))];

  // Fetch member lists for cloud groups in background so counts are accurate
  if (cloudGroups.length) {
    Promise.all(cloudGroups.map(g => loadGroupMembers(g))).then(() => {
      if (dlg.open) {
        renderSidebarList();
        if (state.activeKey && state.activeKey.startsWith('grp:')) renderMainPane();
      }
    }).catch(() => {});
  }

  updateBadge();
}

function saveLocalGroup(group) {
  const loc = localStore.getJson(K_GROUPS, []);
  const idx = loc.findIndex(x => String(x.id) === String(group.id));
  if (idx >= 0) loc[idx] = group;
  else loc.unshift(group);
  localStore.setJson(K_GROUPS, loc);
}

function removeLocalGroup(groupId) {
  const loc = localStore.getJson(K_GROUPS, []).filter(x => String(x.id) !== String(groupId));
  localStore.setJson(K_GROUPS, loc);
}

function isGroupAdmin(g) {
  if (!g) return false;
  if (g.createdBy) return String(g.createdBy) === String(myId());
  if (g.source === 'local') {
    return !g.members || !g.members.length || String(g.members[0].id) === String(myId());
  }
  return false;
}

function getMyGroupNickname(g) {
  if (!g || !Array.isArray(g.members)) return '';
  const meStr = String(myId());
  const row = g.members.find(m => String(m.id) === meStr);
  return row && row.nickname ? String(row.nickname).trim() : '';
}

function memberDisplayName(m) {
  if (!m) return T('عضو');
  const nick = (m.nickname || '').trim();
  return nick || m.name || T('عضو');
}

function makeGroupAvatar(g, size = 40) {
  const box = el('div', 'grp-avatar' + (g && g.imageUrl ? ' grp-avatar-img' : ''));
  if (size !== 40) {
    box.style.width = size + 'px';
    box.style.height = size + 'px';
    if (size >= 60) {
      box.style.borderRadius = '22px';
      box.style.fontSize = '2.1rem';
    }
  }
  if (g && g.imageUrl) {
    const img = el('img');
    img.src = g.imageUrl;
    img.alt = g.name || '';
    box.append(img);
  } else {
    box.textContent = (g && g.icon) || '💬';
  }
  return box;
}

function groupMemberCount(g) {
  if (!g) return 1;
  if (Array.isArray(g.members) && g.members.length > 0) return g.members.length;
  return g.memberCount || 1;
}

function fmtMembersCount(n) {
  const c = Math.max(1, Number(n) || 1);
  const l = lang();
  if (l === 'en') return c === 1 ? '1 member' : c + ' members';
  if (l === 'es') return c === 1 ? '1 miembro' : c + ' miembros';
  if (c === 1) return 'عضو واحد';
  if (c === 2) return 'عضوان';
  if (c >= 3 && c <= 10) return c + ' أعضاء';
  return c + ' عضواً';
}

async function loadGroupMembers(g) {
  if (!g) return [];
  if (g.source !== 'cloud' || !(await detectCloudChats())) {
    if (!Array.isArray(g.members)) g.members = [];
    if (!g.members.length) g.members = [{ id: g.createdBy || myId(), name: myName(), nickname: '', isAdmin: true }];
    g.memberCount = g.members.length;
    return g.members;
  }
  try {
    const rpc = await sb().rpc('get_chat_group_members', { p_group_id: g.id });
    if (!rpc.error && Array.isArray(rpc.data)) {
      g.members = rpc.data.map(r => ({
        id: r.user_id,
        name: r.display_name || T('عضو'),
        avatar: r.avatar_url || '',
        nickname: r.nickname || '',
        isAdmin: !!r.is_admin
      }));
      g.memberCount = g.members.length;
      return g.members;
    }
  } catch (e) {}
  try {
    const q = await sb().from('chat_group_members').select('user_id,nickname').eq('group_id', g.id);
    if (!q.error && Array.isArray(q.data)) {
      g.members = q.data.map(r => {
        const fr = state.friends.find(f => String(f.uid) === String(r.user_id));
        const isMe = String(r.user_id) === String(myId());
        return {
          id: r.user_id,
          name: isMe ? myName() : (fr ? fr.name : T('عضو')),
          avatar: fr ? (fr.avatar || '') : '',
          nickname: r.nickname || '',
          isAdmin: String(r.user_id) === String(g.createdBy)
        };
      });
      g.memberCount = g.members.length;
      return g.members;
    }
  } catch (e) {}
  return g.members || [];
}

async function loadMessagesFor(roomKey) {
  if (!roomKey) return;
  if (await detectCloudChats()) {
    try {
      const r = await sb().from('chat_messages').select('id,room_key,sender_id,sender_name,body,media_type,media_url,created_at').eq('room_key', roomKey).order('created_at', { ascending: true }).limit(100);
      if (!r.error && r.data) {
        state.messages[roomKey] = r.data.map(m => ({
          id: m.id,
          senderId: m.sender_id,
          senderName: m.sender_name,
          text: m.body || '',
          mediaType: m.media_type || null,
          mediaUrl: m.media_url || null,
          createdAt: m.created_at
        }));
      }
    } catch (e) {}
  }
  if (!state.messages[roomKey]) state.messages[roomKey] = [];
}

function pushMessageLocal(roomKey, msg, persist = true) {
  if (!state.messages[roomKey]) state.messages[roomKey] = [];
  if (state.messages[roomKey].some(m => m.id === msg.id)) return;
  state.messages[roomKey].push(msg);
  if (state.messages[roomKey].length > 100) state.messages[roomKey] = state.messages[roomKey].slice(-100);

  if (persist) {
    const all = localStore.getJson(K_MSGS, {});
    // Avoid exceeding localStorage quota with huge video data URLs
    const safeList = (state.messages[roomKey] || []).map(m => {
      if (m.mediaType === 'video' && m.mediaUrl && m.mediaUrl.startsWith('blob:')) {
        return { ...m, mediaUrl: m.mediaUrl };
      }
      if (m.mediaUrl && m.mediaUrl.length > 600000) {
        return { ...m, mediaUrl: '' };
      }
      return m;
    });
    all[roomKey] = safeList;
    localStore.setJson(K_MSGS, all);
  }

  if (!dlg.open || state.activeKey !== roomKey) {
    state.unread[roomKey] = (state.unread[roomKey] || 0) + 1;
    localStore.setJson(K_UNREAD, state.unread);
    updateBadge();
  }
  if (dlg.open) {
    renderSidebarList();
    if (state.activeKey === roomKey) renderMessages();
  }
}

function subscribeRealtime() {
  if (!sb() || state.rtChannel) return;
  try {
    const ch = sb().channel('doey-global-chats');
    ch.on('broadcast', { event: 'chat-msg' }, ({ payload }) => {
      if (!payload || !payload.roomKey || !payload.msg) return;
      if (payload.msg.senderId === myId()) return;
      pushMessageLocal(payload.roomKey, payload.msg, true);
    });
    ch.subscribe();
    state.rtChannel = ch;
  } catch (e) {}
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 1080;
        let w = img.width, h = img.height;
        if (w > max || h > max) {
          if (w > h) { h = Math.round((h * max) / w); w = max; }
          else { w = Math.round((w * max) / h); h = max; }
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadMedia(file, kind) {
  if (sb() && me() && await detectCloudChats()) {
    try {
      const ext = (file.name.split('.').pop() || (kind === 'image' ? 'jpg' : 'mp4')).toLowerCase();
      const path = `${me().id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      const up = await sb().storage.from('chat-media').upload(path, file, { upsert: false, contentType: file.type });
      if (!up.error) {
        const pub = sb().storage.from('chat-media').getPublicUrl(path);
        if (pub && pub.data && pub.data.publicUrl) return pub.data.publicUrl;
      }
    } catch (e) {}
  }
  if (kind === 'image') return await compressImage(file);
  return URL.createObjectURL(file);
}

/* Build Dialog DOM */
let shell, sideList, mainPane, msgsEl, composeInput, previewEl, emojiPop, subpanelEl;

function buildDialog() {
  dlg.textContent = '';
  shell = el('div', 'chats-shell');
  shell.dataset.view = state.mobileView;

  /* Sidebar */
  const side = el('aside', 'chats-side');
  const sHead = el('div', 'chats-side-head');
  sHead.append(el('h2', '', '💬 ' + T('الدردشات')));
  const closeBtn = el('button', 'auth-btn ghost', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', T('إغلاق'));
  closeBtn.addEventListener('click', () => dlg.close());
  sHead.append(closeBtn);

  const sActs = el('div', 'chats-side-actions');
  const addFrBtn = el('button', 'auth-btn', '➕ ' + T('إضافة صديق'));
  addFrBtn.type = 'button';
  addFrBtn.addEventListener('click', () => {
    state.subpanel = state.subpanel === 'add-friend' ? null : 'add-friend';
    renderSubpanel();
  });
  const newGrpBtn = el('button', 'auth-btn ghost', '👥 ' + T('إنشاء غروب'));
  newGrpBtn.type = 'button';
  newGrpBtn.addEventListener('click', () => {
    state.subpanel = state.subpanel === 'create-group' ? null : 'create-group';
    renderSubpanel();
  });
  sActs.append(addFrBtn, newGrpBtn);

  subpanelEl = el('div', 'chats-subpanel');
  subpanelEl.hidden = true;

  const tabs = el('div', 'chats-tabs');
  tabs.setAttribute('role', 'tablist');
  [['all', 'الكل'], ['friends', 'الأصدقاء'], ['groups', 'الغروبات']].forEach(([k, label]) => {
    const b = el('button', 'chats-tab', T(label));
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(state.tab === k));
    b.addEventListener('click', () => {
      state.tab = k;
      tabs.querySelectorAll('.chats-tab').forEach((x, idx) => x.setAttribute('aria-selected', String(['all', 'friends', 'groups'][idx] === k)));
      renderSidebarList();
    });
    tabs.append(b);
  });

  const sSearch = el('div', 'chats-search');
  const qIn = el('input');
  qIn.type = 'search';
  qIn.placeholder = T('ابحث في الدردشات...');
  qIn.value = state.search;
  qIn.addEventListener('input', () => { state.search = qIn.value.trim().toLowerCase(); renderSidebarList(); });
  sSearch.append(qIn);

  sideList = el('ul', 'chats-list');
  side.append(sHead, sActs, subpanelEl, tabs, sSearch, sideList);

  /* Main Chat Pane */
  mainPane = el('section', 'chats-main');
  shell.append(side, mainPane);
  dlg.append(shell);

  renderSubpanel();
  renderSidebarList();
  renderMainPane();
}

function renderSubpanel() {
  subpanelEl.textContent = '';
  if (!state.subpanel) { subpanelEl.hidden = true; return; }
  subpanelEl.hidden = false;

  if (state.subpanel === 'add-friend') {
    const f = el('form', '');
    f.style.display = 'grid'; f.style.gap = '8px';
    const inp = el('input'); inp.type = 'text'; inp.maxLength = 25; inp.placeholder = T('اسم الصديق...'); inp.required = true;
    const row = el('div', ''); row.style.display = 'flex'; row.style.gap = '6px';
    const ok = el('button', 'auth-btn', T('إضافة')); ok.type = 'submit'; ok.style.flex = '1';
    const cancel = el('button', 'auth-btn ghost', T('إلغاء')); cancel.type = 'button';
    cancel.addEventListener('click', () => { state.subpanel = null; renderSubpanel(); });
    row.append(ok, cancel);
    const status = el('p', 'muted small'); status.style.margin = '0';
    f.append(inp, row, status);

    f.addEventListener('submit', async e => {
      e.preventDefault();
      const name = inp.value.trim().replace(/\s+/g, ' ');
      if (!name) { status.textContent = T('أدخل اسم الصديق أولاً.'); return; }
      ok.disabled = true;

      if (sb() && isGoogle()) {
        const r = await sb().rpc('send_friend_request', { p_name: name });
        if (!r.error && r.data === 'sent') {
          ok.disabled = false;
          toast(T('تم إرسال طلب الصداقة ✓'));
          state.subpanel = null;
          await loadAllData();
          renderSubpanel();
          renderSidebarList();
          return;
        }
      }

      // Local friend addition (works immediately in guest mode or if user isn't on Google yet)
      if (state.friends.some(x => x.name.toLowerCase() === name.toLowerCase())) {
        status.textContent = T('الصديق موجود بالفعل في القائمة.');
        ok.disabled = false;
        return;
      }
      const newFr = { id: 'loc_' + Date.now(), uid: 'loc_' + Date.now(), name, avatar: '', source: 'local' };
      const loc = localStore.getJson(K_FRIENDS, []);
      loc.unshift(newFr);
      localStore.setJson(K_FRIENDS, loc);
      state.friends.unshift(newFr);
      ok.disabled = false;
      toast(T('تمت إضافة الصديق ✓'));
      state.subpanel = null;
      renderSubpanel();
      openConversation(dmKey(newFr.uid));
    });

    subpanelEl.append(f);
    setTimeout(() => inp.focus(), 50);
  } else if (state.subpanel === 'create-group') {
    const f = el('form', '');
    f.style.display = 'grid'; f.style.gap = '8px';
    const inp = el('input'); inp.type = 'text'; inp.maxLength = 30; inp.placeholder = T('اسم الغروب...'); inp.required = true;
    let chosenIcon = GROUP_ICONS[0];
    const iconRow = el('div', ''); iconRow.style.display = 'flex'; iconRow.style.gap = '4px'; iconRow.style.flexWrap = 'wrap';
    GROUP_ICONS.forEach((ic, idx) => {
      const b = el('button', 'chats-tool-btn', ic);
      b.type = 'button';
      b.style.width = '32px'; b.style.height = '32px'; b.style.fontSize = '1rem';
      if (idx === 0) b.style.borderColor = '#49d7ff';
      b.addEventListener('click', () => {
        chosenIcon = ic;
        iconRow.querySelectorAll('button').forEach(x => { x.style.borderColor = '#78bfff33'; });
        b.style.borderColor = '#49d7ff';
      });
      iconRow.append(b);
    });

    const picksLabel = el('span', 'muted small', T('اختر الأصدقاء للانضمام:'));
    const picks = el('div', 'grp-member-picks');
    const selected = new Set();
    if (!state.friends.length) {
      picks.append(el('p', 'muted small', T('لا يوجد أصدقاء لاختيارهم بعد، يمكنك إنشاء الغروب ثم إضافة أعضاء لاحقاً.')));
    } else {
      state.friends.forEach(fr => {
        const lbl = el('label', 'grp-pick');
        const cb = el('input'); cb.type = 'checkbox';
        cb.addEventListener('change', () => { if (cb.checked) selected.add(fr); else selected.delete(fr); });
        lbl.append(cb, el('span', '', fr.name));
        picks.append(lbl);
      });
    }

    const row = el('div', ''); row.style.display = 'flex'; row.style.gap = '6px';
    const ok = el('button', 'auth-btn', T('إنشاء')); ok.type = 'submit'; ok.style.flex = '1';
    const cancel = el('button', 'auth-btn ghost', T('إلغاء')); cancel.type = 'button';
    cancel.addEventListener('click', () => { state.subpanel = null; renderSubpanel(); });
    row.append(ok, cancel);

    f.append(inp, iconRow, picksLabel, picks, row);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const gname = inp.value.trim().replace(/\s+/g, ' ');
      if (!gname) { toast(T('أدخل اسم الغروب أولاً.')); return; }
      ok.disabled = true;

      const creatorId = myId();
      const mems = [{ id: creatorId, name: myName(), nickname: '', isAdmin: true }, ...[...selected].map(x => ({ id: x.uid || x.id, name: x.name, nickname: '', isAdmin: false }))];
      let newGrp = { id: 'g_' + Date.now(), name: gname, icon: chosenIcon, imageUrl: '', createdBy: creatorId, members: mems, memberCount: mems.length, source: 'local' };

      if (await detectCloudChats()) {
        try {
          const r = await sb().rpc('create_chat_group', { p_name: gname, p_icon: chosenIcon, p_members: [...selected].filter(x => x.source === 'cloud').map(x => x.uid) });
          if (!r.error && r.data) newGrp = { id: r.data, name: gname, icon: chosenIcon, imageUrl: '', createdBy: creatorId, members: mems, memberCount: mems.length, source: 'cloud' };
        } catch (e) {}
      }

      if (newGrp.source === 'local') {
        const loc = localStore.getJson(K_GROUPS, []);
        loc.unshift(newGrp);
        localStore.setJson(K_GROUPS, loc);
      }
      state.groups.unshift(newGrp);
      ok.disabled = false;
      toast(T('تم إنشاء الغروب ✓'));
      state.subpanel = null;
      renderSubpanel();
      openConversation(grpKey(newGrp.id));
    });

    subpanelEl.append(f);
    setTimeout(() => inp.focus(), 50);
  }
}

function getAllConversations() {
  const items = [];
  if (state.tab === 'all' || state.tab === 'friends') {
    state.friends.forEach(f => {
      const k = dmKey(f.uid || f.id);
      const msgs = state.messages[k] || [];
      const last = msgs[msgs.length - 1];
      items.push({
        key: k,
        kind: 'dm',
        name: f.name,
        avatar: f.avatar,
        peer: f,
        lastMsg: last,
        lastTs: last ? new Date(last.createdAt).getTime() : 0,
        unread: state.unread[k] || 0
      });
    });
  }
  if (state.tab === 'all' || state.tab === 'groups') {
    state.groups.forEach(g => {
      const k = grpKey(g.id);
      const msgs = state.messages[k] || [];
      const last = msgs[msgs.length - 1];
      items.push({
        key: k,
        kind: 'group',
        name: g.name,
        icon: g.icon || '💬',
        group: g,
        lastMsg: last,
        lastTs: last ? new Date(last.createdAt).getTime() : 0,
        unread: state.unread[k] || 0
      });
    });
  }
  return items
    .filter(it => !state.search || it.name.toLowerCase().includes(state.search))
    .sort((a, b) => b.lastTs - a.lastTs);
}

function renderSidebarList() {
  if (!sideList) return;
  sideList.textContent = '';

  if (!isGoogle()) {
    const note = el('div', 'req-banner');
    note.append(el('span', 'muted small', T('سجّل الدخول بـ Google للمزامنة السحابية بين الأجهزة، أو ابدأ الدردشة محلياً الآن.')));
    const gb = el('button', 'google-btn'); gb.type = 'button'; gb.style.padding = '7px 10px'; gb.style.fontSize = '.8rem';
    gb.append(el('span', 'g-logo', 'G'), el('span', '', T('تسجيل الدخول بـ Google')));
    gb.addEventListener('click', () => { dlg.close(); document.dispatchEvent(new Event('doey-login')); });
    note.append(gb);
    sideList.append(note);
  }

  if (state.requests.length) {
    const box = el('div', 'req-banner');
    box.append(el('strong', '', T('طلبات صداقة') + ' (' + state.requests.length + ')'));
    state.requests.forEach(req => {
      const row = el('div', 'req-row');
      row.append(el('span', '', req.other_name));
      const btns = el('div', ''); btns.style.display = 'flex'; btns.style.gap = '4px';
      const acc = el('button', 'auth-btn', T('قبول')); acc.type = 'button'; acc.style.padding = '4px 8px'; acc.style.fontSize = '.75rem';
      const rej = el('button', 'auth-btn ghost', T('رفض')); rej.type = 'button'; rej.style.padding = '4px 8px'; rej.style.fontSize = '.75rem';
      acc.addEventListener('click', async () => { await sb().rpc('respond_friend_request', { p_id: req.id, p_accept: true }); await loadAllData(); renderSidebarList(); });
      rej.addEventListener('click', async () => { await sb().rpc('respond_friend_request', { p_id: req.id, p_accept: false }); await loadAllData(); renderSidebarList(); });
      btns.append(acc, rej);
      row.append(btns);
      box.append(row);
    });
    sideList.append(box);
  }

  const items = getAllConversations();
  if (!items.length) {
    const emp = el('li', 'muted empty-li', T('لا توجد محادثات بعد'));
    sideList.append(emp);
    return;
  }

  items.forEach(it => {
    const li = el('li');
    const btn = el('button', 'chat-row' + (state.activeKey === it.key ? ' active' : ''));
    btn.type = 'button';

    if (it.kind === 'group') {
      btn.append(makeGroupAvatar(it.group, 40));
    } else if (window.DOEY_AVATAR) {
      btn.append(window.DOEY_AVATAR({ avatar_url: it.avatar }, it.name, 40));
    } else {
      const av = el('span', 'avatar', it.name.slice(0, 1).toUpperCase());
      av.style.width = '40px'; av.style.height = '40px';
      btn.append(av);
    }

    const info = el('div', 'chat-row-info');
    const top = el('div', 'chat-row-top');
    top.append(el('span', 'chat-row-name', it.name));
    if (it.lastMsg) top.append(el('span', 'chat-row-time', fmtTime(it.lastMsg.createdAt)));

    let subText = it.kind === 'group' ? fmtMembersCount(groupMemberCount(it.group)) : T('صديق');
    if (it.lastMsg) {
      if (it.lastMsg.mediaType === 'image') subText = '📷 ' + T('صورة') + (it.lastMsg.text ? ' · ' + it.lastMsg.text : '');
      else if (it.lastMsg.mediaType === 'video') subText = '🎥 ' + T('فيديو') + (it.lastMsg.text ? ' · ' + it.lastMsg.text : '');
      else subText = it.lastMsg.text;
    }
    info.append(top, el('div', 'chat-row-sub', subText));
    btn.append(info);
    if (it.unread > 0) btn.append(el('span', 'chat-unread', it.unread > 9 ? '9+' : String(it.unread)));

    btn.addEventListener('click', () => openConversation(it.key));
    li.append(btn);
    sideList.append(li);
  });
}

async function openConversation(key) {
  state.activeKey = key;
  state.mobileView = 'chat';
  if (shell) shell.dataset.view = 'chat';
  state.unread[key] = 0;
  localStore.setJson(K_UNREAD, state.unread);
  updateBadge();
  await loadMessagesFor(key);
  if (key.startsWith('grp:')) {
    const g = state.groups.find(x => grpKey(x.id) === key);
    if (g) await loadGroupMembers(g);
  }
  renderSidebarList();
  renderMainPane();
}

function activeConversationMeta() {
  if (!state.activeKey) return null;
  if (state.activeKey.startsWith('dm:')) {
    const f = state.friends.find(x => dmKey(x.uid || x.id) === state.activeKey);
    if (!f) return null;
    return { kind: 'dm', key: state.activeKey, name: f.name, avatar: f.avatar, subtitle: T('صديق'), peer: f };
  }
  if (state.activeKey.startsWith('grp:')) {
    const g = state.groups.find(x => grpKey(x.id) === state.activeKey);
    if (!g) return null;
    const cnt = groupMemberCount(g);
    const names = (g.members || []).map(m => memberDisplayName(m)).join('، ');
    return { kind: 'group', key: state.activeKey, name: g.name, icon: g.icon || '💬', imageUrl: g.imageUrl || '', subtitle: fmtMembersCount(cnt) + (names ? ' · ' + names : ''), group: g };
  }
  return null;
}

function fmtDur(sec) {
  if (!isFinite(sec) || sec <= 0) return '';
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function fmtDayLabel(iso) {
  try {
    const d = new Date(iso), now = new Date();
    const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    if (sameDay(d, now)) return T('اليوم');
    const yest = new Date(now); yest.setDate(now.getDate() - 1);
    if (sameDay(d, yest)) return T('أمس');
    return new Intl.DateTimeFormat(lang(), { dateStyle: 'medium' }).format(d);
  } catch (e) { return ''; }
}

let vlbCurrentUrl = '';
function syncVlbMuteIcon() {
  const v = $('vlbVideo'), mBtn = $('vlbMute');
  if (!v || !mBtn) return;
  const isMuted = v.muted || v.volume === 0;
  mBtn.textContent = '';
  mBtn.append(mkUiSvg(isMuted ? SVG_VOL_OFF : SVG_VOL_ON));
  mBtn.classList.toggle('muted', isMuted);
  mBtn.title = isMuted ? T('تشغيل الصوت') : T('كتم الصوت');
  mBtn.setAttribute('aria-label', mBtn.title);
}

function setVlbSaveState(saved) {
  const sBtn = $('vlbSave');
  if (!sBtn) return;
  sBtn.textContent = '';
  sBtn.classList.toggle('saved', !!saved);
  sBtn.append(mkUiSvg(saved ? SVG_CHECK : SVG_DOWNLOAD), el('span', '', saved ? T('تم الحفظ ✓') : T('حفظ')));
}

function openVideoLightbox(url, caption) {
  const vlb = $('videoLightbox'), v = $('vlbVideo'), cap = $('vlbCap'), titleEl = $('vlbTitle'), vol = $('vlbVol');
  if (!vlb || !v) return;
  vlbCurrentUrl = url;
  if (titleEl) titleEl.textContent = T('عرض الفيديو');
  setVlbSaveState(false);
  v.src = url;
  v.muted = false;
  if (vol) vol.value = String(v.volume || 1);
  syncVlbMuteIcon();
  if (cap) { cap.textContent = caption || ''; cap.hidden = !caption; }
  vlb.showModal();
  v.play().catch(() => {
    v.muted = true;
    syncVlbMuteIcon();
    v.play().catch(() => {});
  });
}

(function initVideoLightbox() {
  const vlb = $('videoLightbox'), v = $('vlbVideo'), cl = $('vlbClose'), mBtn = $('vlbMute'), vol = $('vlbVol'), sBtn = $('vlbSave');
  if (!vlb) return;
  const stop = () => { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } };
  if (cl) cl.addEventListener('click', () => vlb.close());
  vlb.addEventListener('click', e => { if (e.target === vlb) vlb.close(); });
  vlb.addEventListener('close', stop);
  if (mBtn && v) {
    mBtn.addEventListener('click', () => {
      v.muted = !v.muted;
      if (!v.muted && v.volume === 0) { v.volume = 1; if (vol) vol.value = '1'; }
      syncVlbMuteIcon();
    });
  }
  if (vol && v) {
    vol.addEventListener('input', () => {
      v.volume = Number(vol.value);
      v.muted = v.volume === 0;
      syncVlbMuteIcon();
    });
  }
  if (v) v.addEventListener('volumechange', syncVlbMuteIcon);
  if (sBtn) {
    sBtn.addEventListener('click', async () => {
      if (!vlbCurrentUrl) return;
      try {
        const res = await fetch(vlbCurrentUrl);
        const blob = await res.blob();
        const objUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objUrl;
        a.download = 'doey-video-' + Date.now() + '.mp4';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
      } catch (e) {
        const a = document.createElement('a');
        a.href = vlbCurrentUrl;
        a.download = 'doey-video-' + Date.now() + '.mp4';
        a.target = '_blank';
        a.rel = 'noopener';
        document.body.append(a);
        a.click();
        a.remove();
      }
      setVlbSaveState(true);
      toast(T('تم الحفظ ✓'));
      setTimeout(() => setVlbSaveState(false), 2600);
    });
  }
})();

let replyBarEl = null;

function renderReplyBar() {
  if (!replyBarEl) return;
  replyBarEl.textContent = '';
  if (!state.replyTo) { replyBarEl.hidden = true; return; }
  replyBarEl.hidden = false;
  const preview = state.replyTo.text || (state.replyTo.mediaType === 'image' ? '📷 ' + T('صورة') : state.replyTo.mediaType === 'video' ? '🎥 ' + T('فيديو') : '');
  replyBarEl.append(el('span', '', T('الرد على') + ' ' + state.replyTo.senderName + ': ' + preview));
  const cancel = el('button', 'auth-btn ghost', '×');
  cancel.type = 'button'; cancel.style.padding = '2px 8px';
  cancel.addEventListener('click', () => { state.replyTo = null; renderReplyBar(); });
  replyBarEl.append(cancel);
}

function persistRoomMessages(roomKey) {
  const all = localStore.getJson(K_MSGS, {});
  all[roomKey] = (state.messages[roomKey] || []).map(m => {
    if (m.mediaUrl && m.mediaUrl.length > 600000) return { ...m, mediaUrl: '' };
    return m;
  });
  localStore.setJson(K_MSGS, all);
}

async function deleteMessage(roomKey, msgId) {
  const list = state.messages[roomKey] || [];
  state.messages[roomKey] = list.filter(m => m.id !== msgId);
  persistRoomMessages(roomKey);
  renderMessages();
  renderSidebarList();
  if (await detectCloudChats()) {
    try { await sb().from('chat_messages').delete().eq('id', msgId).eq('sender_id', myId()); } catch (e) {}
  }
}

function toggleMsgReact(roomKey, msgId, emoji) {
  const list = state.messages[roomKey] || [];
  const m = list.find(x => x.id === msgId);
  if (!m) return;
  if (!m.reactions) m.reactions = {};
  const uid = String(myId());
  const arr = m.reactions[emoji] || [];
  const idx = arr.indexOf(uid);
  if (idx >= 0) arr.splice(idx, 1);
  else arr.push(uid);
  if (arr.length) m.reactions[emoji] = arr;
  else delete m.reactions[emoji];
  persistRoomMessages(roomKey);
  renderMessages();
}

function renderMainPane() {
  if (!mainPane) return;
  mainPane.textContent = '';
  const meta = activeConversationMeta();
  if (!meta) {
    const emp = el('div', 'chats-empty-pane');
    emp.append(
      el('div', 'chats-empty-ico', '💬'),
      el('h3', '', T('اختر محادثة أو أضف صديقاً للبدء')),
      el('p', 'muted', T('تحدث مع أصدقائك وأرسل رسائل نصية وصوراً وإيموجيات وفيديوهات، أو أنشئ غروباً جماعياً.'))
    );
    const acts = el('div', ''); acts.style.display = 'flex'; acts.style.gap = '10px'; acts.style.flexWrap = 'wrap'; acts.style.justifyContent = 'center';
    const b1 = el('button', 'auth-btn', '➕ ' + T('إضافة صديق')); b1.type = 'button';
    b1.addEventListener('click', () => { state.subpanel = 'add-friend'; renderSubpanel(); });
    const b2 = el('button', 'auth-btn ghost', '👥 ' + T('إنشاء غروب')); b2.type = 'button';
    b2.addEventListener('click', () => { state.subpanel = 'create-group'; renderSubpanel(); });
    acts.append(b1, b2);
    emp.append(acts);
    mainPane.append(emp);
    return;
  }

  /* Header */
  const head = el('div', 'chats-main-head');
  const backBtn = el('button', 'auth-btn ghost chats-back', '→ ' + T('رجوع'));
  backBtn.type = 'button';
  backBtn.addEventListener('click', () => { state.mobileView = 'list'; if (shell) shell.dataset.view = 'list'; });
  head.append(backBtn);

  if (meta.kind === 'group') {
    const gAv = makeGroupAvatar(meta.group, 40);
    gAv.style.cursor = 'pointer';
    gAv.addEventListener('click', () => openGroupSettings(meta.group));
    head.append(gAv);
  } else if (window.DOEY_AVATAR) head.append(window.DOEY_AVATAR({ avatar_url: meta.avatar }, meta.name, 40));
  else {
    const av = el('span', 'avatar', meta.name.slice(0, 1).toUpperCase());
    av.style.width = '40px'; av.style.height = '40px';
    head.append(av);
  }

  const peer = el('div', 'chats-peer' + (meta.kind === 'group' ? ' clickable' : ''));
  peer.append(el('strong', '', meta.name), el('span', '', meta.subtitle));
  if (meta.kind === 'group') {
    peer.title = T('اضغط لعرض الإعدادات والأعضاء');
    peer.addEventListener('click', () => openGroupSettings(meta.group));
  }
  head.append(peer);

  const headActions = el('div', 'chats-main-actions');
  if (meta.kind === 'group') {
    const cntBtn = el('button', 'grp-head-count-btn', '👥 ' + groupMemberCount(meta.group));
    cntBtn.type = 'button';
    cntBtn.title = T('أعضاء الغروب');
    cntBtn.setAttribute('aria-label', T('أعضاء الغروب'));
    cntBtn.addEventListener('click', () => openGroupSettings(meta.group, 'members'));

    const addMemBtn = el('button', 'chats-tool-btn');
    addMemBtn.type = 'button';
    addMemBtn.title = T('إضافة عضو');
    addMemBtn.setAttribute('aria-label', T('إضافة عضو'));
    addMemBtn.style.width = '34px'; addMemBtn.style.height = '34px'; addMemBtn.style.padding = '0';
    addMemBtn.append(mkUiSvg(SVG_USER_PLUS));
    addMemBtn.addEventListener('click', () => addMemberToGroup(meta.group));

    const settingsBtn = el('button', 'chats-tool-btn settings-ico');
    settingsBtn.type = 'button';
    settingsBtn.title = T('إعدادات الغروب');
    settingsBtn.setAttribute('aria-label', T('إعدادات الغروب'));
    settingsBtn.style.width = '34px'; settingsBtn.style.height = '34px'; settingsBtn.style.padding = '0';
    settingsBtn.append(mkUiSvg(SVG_SETTINGS));
    settingsBtn.addEventListener('click', () => openGroupSettings(meta.group, 'settings'));

    headActions.append(cntBtn, addMemBtn, settingsBtn);
  }
  const clearBtn = el('button', 'chats-tool-btn danger-ico');
  clearBtn.type = 'button'; clearBtn.title = T('مسح المحادثة'); clearBtn.setAttribute('aria-label', T('مسح المحادثة'));
  clearBtn.style.width = '34px'; clearBtn.style.height = '34px'; clearBtn.style.padding = '0';
  clearBtn.append(mkUiSvg(SVG_TRASH));
  clearBtn.addEventListener('click', () => openClearChatConfirm(meta.key));
  headActions.append(clearBtn);
  head.append(headActions);

  /* Drop overlay for Drag & Drop media */
  const dropOverlay = el('div', 'chats-drop-overlay', '📷 🎥 ' + T('أفلت الصورة أو الفيديو هنا للإرسال'));
  dropOverlay.hidden = true;

  /* Messages */
  msgsEl = el('div', 'chats-msgs');
  renderMessages();

  /* Composer */
  const compWrap = el('div', 'chats-compose-wrap');
  replyBarEl = el('div', 'chat-reply-bar');
  replyBarEl.hidden = true;
  renderReplyBar();

  previewEl = el('div', 'media-preview');
  previewEl.hidden = true;

  emojiPop = el('div', 'emoji-pop');
  emojiPop.hidden = true;
  emojiPop.addEventListener('click', e => e.stopPropagation());
  buildEmojiPicker(emojiPop, em => {
    composeInput.value += em;
    composeInput.focus();
  }, 'emoji-item');

  const mkSvg = (d, vb = '0 0 24 24') => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', vb); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = d;
    return s;
  };

  const form = el('form', 'chats-compose');
  const emojiBtn = el('button', 'chats-tool-btn emoji');
  emojiBtn.type = 'button'; emojiBtn.title = T('إيموجي'); emojiBtn.setAttribute('aria-label', T('إيموجي'));
  emojiBtn.append(mkSvg('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>'));
  emojiBtn.addEventListener('click', e => { e.stopPropagation(); emojiPop.hidden = !emojiPop.hidden; });

  const imgInput = el('input'); imgInput.type = 'file'; imgInput.accept = 'image/*'; imgInput.hidden = true;
  const imgBtn = el('button', 'chats-tool-btn photo');
  imgBtn.type = 'button'; imgBtn.title = T('إرسال صورة'); imgBtn.setAttribute('aria-label', T('إرسال صورة'));
  imgBtn.append(mkSvg('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'), el('span', 'btn-lbl', T('صورة')));
  imgBtn.addEventListener('click', () => imgInput.click());

  const vidInput = el('input'); vidInput.type = 'file'; vidInput.accept = 'video/*'; vidInput.hidden = true;
  const vidBtn = el('button', 'chats-tool-btn video');
  vidBtn.type = 'button'; vidBtn.title = T('إرسال فيديو'); vidBtn.setAttribute('aria-label', T('إرسال فيديو'));
  vidBtn.append(mkSvg('<rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="m16 10 5-3v10l-5-3z"/>'), el('span', 'btn-lbl', T('فيديو')));
  vidBtn.addEventListener('click', () => vidInput.click());

  const handleFile = async (file, kind) => {
    if (!file) return;
    if (kind === 'video' && file.size > 25 * 1024 * 1024) {
      toast(T('حجم الفيديو كبير جداً للمتصفح (الحد 25 ميجابايت).'));
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    state.pendingMedia = { type: kind, url: previewUrl, file, name: file.name };
    renderMediaPreview();
  };
  imgInput.addEventListener('change', () => { handleFile(imgInput.files[0], 'image'); imgInput.value = ''; });
  vidInput.addEventListener('change', () => { handleFile(vidInput.files[0], 'video'); vidInput.value = ''; });

  composeInput = el('input', 'chats-input');
  composeInput.type = 'text';
  composeInput.placeholder = T('اكتب رسالة...');
  composeInput.autocomplete = 'off';
  composeInput.addEventListener('paste', e => {
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for (const it of items) {
      if (it.kind === 'file') {
        const f = it.getAsFile();
        if (f && f.type.startsWith('image/')) { handleFile(f, 'image'); break; }
        if (f && f.type.startsWith('video/')) { handleFile(f, 'video'); break; }
      }
    }
  });

  const sendBtn = el('button', 'chats-send-btn');
  sendBtn.type = 'submit';
  sendBtn.setAttribute('aria-label', T('إرسال'));
  sendBtn.append(mkSvg('<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>'), el('span', 'btn-lbl', T('إرسال')));

  form.append(emojiBtn, imgBtn, vidBtn, imgInput, vidInput, composeInput, sendBtn);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    emojiPop.hidden = true;
    const text = composeInput.value.trim();
    const media = state.pendingMedia;
    if (!text && !media) return;

    sendBtn.disabled = true;
    let mediaUrl = null;
    let mediaType = null;
    if (media) {
      mediaType = media.type;
      mediaUrl = await uploadMedia(media.file, media.type);
    }

    const senderDisplay = meta.kind === 'group' ? (getMyGroupNickname(meta.group) || myName()) : myName();
    const msg = {
      id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      senderId: myId(),
      senderName: senderDisplay,
      text,
      mediaType,
      mediaUrl,
      replyTo: state.replyTo ? { ...state.replyTo } : null,
      reactions: {},
      createdAt: new Date().toISOString()
    };

    composeInput.value = '';
    state.pendingMedia = null;
    state.replyTo = null;
    renderMediaPreview();
    renderReplyBar();
    sendBtn.disabled = false;

    pushMessageLocal(meta.key, msg, true);
    if (bc) bc.postMessage({ type: 'msg', roomKey: meta.key, msg });
    if (state.rtChannel) {
      try { state.rtChannel.send({ type: 'broadcast', event: 'chat-msg', payload: { roomKey: meta.key, msg } }); } catch (e) {}
    }
    if (await detectCloudChats()) {
      try {
        await sb().from('chat_messages').insert({
          room_key: meta.key,
          sender_id: myId(),
          sender_name: senderDisplay,
          body: text,
          media_type: mediaType,
          media_url: mediaUrl
        });
      } catch (e) {}
    }
  });

  compWrap.append(emojiPop, replyBarEl, previewEl, form);
  mainPane.append(head, dropOverlay, msgsEl, compWrap);
  mainPane.addEventListener('click', () => { if (emojiPop) emojiPop.hidden = true; });
  mainPane.addEventListener('dragover', e => { e.preventDefault(); dropOverlay.hidden = false; });
  mainPane.addEventListener('dragleave', e => { if (!mainPane.contains(e.relatedTarget)) dropOverlay.hidden = true; });
  mainPane.addEventListener('drop', e => {
    e.preventDefault();
    dropOverlay.hidden = true;
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    if (f.type.startsWith('image/')) handleFile(f, 'image');
    else if (f.type.startsWith('video/')) handleFile(f, 'video');
  });
  setTimeout(() => { if (composeInput) composeInput.focus(); }, 60);
}

function renderMediaPreview() {
  if (!previewEl) return;
  previewEl.textContent = '';
  if (!state.pendingMedia) { previewEl.hidden = true; return; }
  previewEl.hidden = false;
  if (state.pendingMedia.type === 'image') {
    const img = el('img'); img.src = state.pendingMedia.url; img.alt = '';
    previewEl.append(img);
  } else {
    const vid = el('video'); vid.src = state.pendingMedia.url; vid.muted = true;
    previewEl.append(vid);
  }
  previewEl.append(el('span', '', state.pendingMedia.name));
  const rem = el('button', 'auth-btn ghost', '×');
  rem.type = 'button'; rem.style.padding = '4px 10px';
  rem.addEventListener('click', () => { state.pendingMedia = null; renderMediaPreview(); });
  previewEl.append(rem);
}

function renderMessages() {
  if (!msgsEl || !state.activeKey) return;
  msgsEl.textContent = '';
  const roomKey = state.activeKey;
  const list = state.messages[roomKey] || [];
  const meId = String(myId());
  let lastDay = '';

  list.forEach(m => {
    const dayLbl = fmtDayLabel(m.createdAt);
    if (dayLbl && dayLbl !== lastDay) {
      lastDay = dayLbl;
      msgsEl.append(el('div', 'chat-date-sep', dayLbl));
    }

    const mine = String(m.senderId) === meId;
    const wrap = el('div', 'msg-wrap ' + (mine ? 'mine' : 'theirs'));
    const col = el('div', 'msg-col');
    const bubble = el('div', 'msg-bubble');
    if (!mine) bubble.append(el('span', 'msg-sender', m.senderName || '—'));

    if (m.replyTo) {
      const q = el('div', 'msg-reply-quote');
      q.append(
        el('strong', '', m.replyTo.senderName || '—'),
        el('span', '', m.replyTo.text || (m.replyTo.mediaType === 'image' ? '📷 ' + T('صورة') : '🎥 ' + T('فيديو')))
      );
      bubble.append(q);
    }

    if (m.mediaType === 'image' && m.mediaUrl) {
      const img = el('img', 'msg-media-img');
      img.src = m.mediaUrl; img.alt = T('صورة'); img.loading = 'lazy';
      img.addEventListener('click', () => {
        const lb = $('lightbox'), lbImg = $('lbImg'), lbCap = $('lbCap');
        if (lb && lbImg) { lbImg.src = m.mediaUrl; if (lbCap) lbCap.textContent = m.text || ''; lb.showModal(); }
      });
      bubble.append(img);
    } else if (m.mediaType === 'video' && m.mediaUrl) {
      const vWrap = el('div', 'msg-video-wrap');
      const vid = el('video', 'msg-media-vid');
      vid.src = m.mediaUrl; vid.controls = true; vid.playsInline = true; vid.preload = 'metadata';

      const vBar = el('div', 'msg-video-bar');
      const dur = el('span', 'msg-video-dur', '🎥 ' + T('فيديو'));
      vid.addEventListener('loadedmetadata', () => {
        const d = fmtDur(vid.duration);
        if (d) dur.textContent = '🎥 ' + d;
      });
      vid.addEventListener('error', () => {
        dur.textContent = '⚠️ ' + T('تعذّر تشغيل الفيديو.');
      });
      const expBtn = el('button', 'msg-video-expand', '⛶ ' + T('تكبير'));
      expBtn.type = 'button';
      expBtn.addEventListener('click', () => {
        vid.pause();
        openVideoLightbox(m.mediaUrl, m.text || '');
      });
      vid.addEventListener('click', e => {
        e.preventDefault();
        vid.pause();
        openVideoLightbox(m.mediaUrl, m.text || '');
      });
      vBar.append(dur, expBtn);
      vWrap.append(vid, vBar);
      bubble.append(vWrap);
    }

    if (m.text) {
      const p = el('p', 'msg-text' + (!m.mediaType && isEmojiOnly(m.text) ? ' emoji-only' : ''), m.text);
      bubble.append(p);
    }

    const meta = el('div', 'msg-meta');
    meta.append(el('span', '', fmtTime(m.createdAt)));
    bubble.append(meta);
    col.append(bubble);

    /* Reactions row */
    const reacts = m.reactions || {};
    const rKeys = Object.keys(reacts).filter(k => reacts[k] && reacts[k].length);
    if (rKeys.length) {
      const rRow = el('div', 'msg-reacts');
      rKeys.forEach(em => {
        const pill = el('button', 'msg-react-pill' + (reacts[em].includes(meId) ? ' on' : ''), em + ' ' + reacts[em].length);
        pill.type = 'button';
        pill.addEventListener('click', () => toggleMsgReact(roomKey, m.id, em));
        rRow.append(pill);
      });
      col.append(rRow);
    }

    /* Quick Message Actions */
    const acts = el('div', 'msg-actions');
    const rpl = el('button', 'msg-act-btn', '↩️');
    rpl.type = 'button'; rpl.title = T('رد'); rpl.setAttribute('aria-label', T('رد'));
    rpl.addEventListener('click', () => {
      state.replyTo = { id: m.id, senderName: m.senderName || T('أنت'), text: m.text || '', mediaType: m.mediaType || null };
      renderReplyBar();
      if (composeInput) composeInput.focus();
    });

    const reactWrap = el('div', 'msg-react-wrap');
    const reactBtn = el('button', 'msg-act-btn', '😊+');
    reactBtn.type = 'button'; reactBtn.title = T('تفاعل'); reactBtn.setAttribute('aria-label', T('تفاعل'));
    const reactPop = el('div', 'msg-react-pop');
    reactPop.hidden = true;
    reactPop.addEventListener('click', e => e.stopPropagation());
    let reactBuilt = false;
    reactBtn.addEventListener('click', e => {
      e.stopPropagation();
      const wasHidden = reactPop.hidden;
      msgsEl.querySelectorAll('.msg-react-pop').forEach(p => { p.hidden = true; });
      if (wasHidden && !reactBuilt) {
        buildEmojiPicker(reactPop, em => {
          reactPop.hidden = true;
          toggleMsgReact(roomKey, m.id, em);
        }, 'msg-react-opt');
        reactBuilt = true;
      }
      reactPop.hidden = !wasHidden;
    });
    reactWrap.append(reactBtn, reactPop);
    acts.append(rpl, reactWrap);

    if (m.text) {
      const cp = el('button', 'msg-act-btn', '📋');
      cp.type = 'button'; cp.title = T('نسخ'); cp.setAttribute('aria-label', T('نسخ'));
      cp.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(m.text); toast(T('تم نسخ الرسالة ✓')); } catch (e) {}
      });
      acts.append(cp);
    }
    if (mine) {
      const del = el('button', 'msg-act-btn del', '🗑️');
      del.type = 'button'; del.title = T('حذف'); del.setAttribute('aria-label', T('حذف'));
      del.addEventListener('click', () => deleteMessage(roomKey, m.id));
      acts.append(del);
    }

    wrap.append(col, acts);
    msgsEl.append(wrap);
  });
  msgsEl.addEventListener('click', () => msgsEl.querySelectorAll('.msg-react-pop').forEach(p => { p.hidden = true; }));
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

async function addMemberToGroup(g) {
  if (!g) return;
  const existing = new Set((g.members || []).map(m => String(m.id)));
  const candidates = state.friends.filter(f => !existing.has(String(f.uid || f.id)));
  if (!candidates.length) { toast(T('لا يوجد أعضاء متاحون للإضافة.')); return; }
  const next = candidates[0];
  const newMem = { id: next.uid || next.id, name: next.name, avatar: next.avatar || '', nickname: '', isAdmin: false };
  if (g.source === 'cloud' && next.source === 'cloud' && (await detectCloudChats())) {
    try {
      const ins = await sb().from('chat_group_members').insert({ group_id: g.id, user_id: next.uid });
      if (ins.error) { toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
    } catch (e) { toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
  }
  g.members = [...(g.members || []), newMem];
  g.memberCount = g.members.length;
  if (g.source === 'local') saveLocalGroup(g);
  toast(T('تمت إضافة العضو ✓') + ' (' + next.name + ')');
  renderMainPane();
  renderSidebarList();
}

function openClearChatConfirm(roomKey) {
  if (!mainPane || !roomKey) return;
  const prev = mainPane.querySelector('.chat-confirm-overlay');
  if (prev) prev.remove();

  const overlay = el('div', 'chat-confirm-overlay');
  const card = el('div', 'chat-confirm-card');
  const ico = el('div', 'chat-confirm-ico');
  ico.append(mkUiSvg(SVG_TRASH));

  const title = el('h3', '', T('حذف المحادثة؟'));
  const desc = el('p', '', T('سيتم حذف جميع الرسائل من هذه المحادثة.'));
  const btns = el('div', 'chat-confirm-btns');
  const confirmBtn = el('button', 'auth-btn grp-confirm-yes', T('تأكيد الحذف'));
  confirmBtn.type = 'button';
  const cancelBtn = el('button', 'auth-btn ghost', T('إلغاء'));
  cancelBtn.type = 'button';

  const close = () => overlay.remove();
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  cancelBtn.addEventListener('click', close);
  confirmBtn.addEventListener('click', () => {
    state.messages[roomKey] = [];
    persistRoomMessages(roomKey);
    close();
    renderMessages();
    renderSidebarList();
    toast(T('تم مسح المحادثة ✓'));
  });

  btns.append(confirmBtn, cancelBtn);
  card.append(ico, title, desc, btns);
  overlay.append(card);
  mainPane.append(overlay);
}

async function openGroupSettings(g, initialTab = 'settings') {
  if (!mainPane || !g) return;
  await loadGroupMembers(g);

  // Remove any existing overlay first
  const prev = mainPane.querySelector('.grp-settings-overlay');
  if (prev) prev.remove();

  const admin = isGroupAdmin(g);
  const overlay = el('div', 'grp-settings-overlay');
  const panel = el('div', 'grp-settings-panel');

  const closeOverlay = () => overlay.remove();
  overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });

  /* Header */
  const head = el('div', 'grp-settings-head');
  head.append(el('h3', '', '⚙️ ' + T('إعدادات الغروب')));
  const closeBtn = el('button', 'auth-btn ghost', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', T('إغلاق'));
  closeBtn.style.padding = '4px 11px';
  closeBtn.addEventListener('click', closeOverlay);
  head.append(closeBtn);

  /* Tabs: Settings / Members */
  let activeTab = initialTab === 'members' ? 'members' : 'settings';
  const tabsBar = el('div', 'grp-settings-tabs');
  const tabSettingsBtn = el('button', 'grp-settings-tab' + (activeTab === 'settings' ? ' active' : ''), '⚙️ ' + T('الإعدادات'));
  tabSettingsBtn.type = 'button';
  const tabMembersBtn = el('button', 'grp-settings-tab' + (activeTab === 'members' ? ' active' : ''), '👥 ' + T('أعضاء الغروب') + ' (' + groupMemberCount(g) + ')');
  tabMembersBtn.type = 'button';
  tabsBar.append(tabSettingsBtn, tabMembersBtn);

  /* Body */
  const body = el('div', 'grp-settings-body');
  const settingsPane = el('div', ''); settingsPane.style.display = 'grid'; settingsPane.style.gap = '14px';
  const membersPane = el('div', ''); membersPane.style.display = 'grid'; membersPane.style.gap = '14px';
  const applyTab = t => {
    activeTab = t;
    tabSettingsBtn.classList.toggle('active', t === 'settings');
    tabMembersBtn.classList.toggle('active', t === 'members');
    settingsPane.hidden = t !== 'settings';
    membersPane.hidden = t !== 'members';
  };
  tabSettingsBtn.addEventListener('click', () => applyTab('settings'));
  tabMembersBtn.addEventListener('click', () => applyTab('members'));

  /* Hero card */
  const hero = el('div', 'grp-settings-hero');
  const heroAvatarWrap = el('div');
  heroAvatarWrap.append(makeGroupAvatar(g, 72));
  const heroName = el('strong', '', g.name);
  const pills = el('div', 'grp-settings-pills');
  pills.append(el('span', 'grp-pill', '👥 ' + fmtMembersCount(groupMemberCount(g))));
  if (admin) {
    pills.append(el('span', 'grp-pill admin', '👑 ' + T('أنت المسؤول')));
  } else {
    pills.append(el('span', 'grp-pill', '👤 ' + T('عضو')));
  }
  hero.append(heroAvatarWrap, heroName, pills);
  settingsPane.append(hero);

  /* Admin-only: Rename & Picture */
  if (admin) {
    const renameSec = el('div', 'grp-settings-section');
    renameSec.append(el('h4', '', '✏️ ' + T('تغيير اسم الغروب')));
    const rRow = el('form', 'grp-settings-row');
    const nameIn = el('input');
    nameIn.type = 'text';
    nameIn.maxLength = 40;
    nameIn.value = g.name;
    nameIn.placeholder = T('اسم الغروب...');
    const saveNameBtn = el('button', 'auth-btn', T('حفظ'));
    saveNameBtn.type = 'submit';
    rRow.append(nameIn, saveNameBtn);
    rRow.addEventListener('submit', async e => {
      e.preventDefault();
      const nn = nameIn.value.trim().replace(/\s+/g, ' ');
      if (!nn) { toast(T('أدخل اسم الغروب أولاً.')); return; }
      saveNameBtn.disabled = true;
      if (g.source === 'cloud' && (await detectCloudChats())) {
        try {
          let ok = false;
          const rpc = await sb().rpc('update_chat_group', { p_group_id: g.id, p_name: nn });
          if (!rpc.error) ok = true;
          else {
            const up = await sb().from('chat_groups').update({ name: nn }).eq('id', g.id);
            if (!up.error) ok = true;
          }
          if (!ok) { saveNameBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
        } catch (err) { saveNameBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
      }
      g.name = nn;
      if (g.source === 'local') saveLocalGroup(g);
      heroName.textContent = nn;
      saveNameBtn.disabled = false;
      toast(T('تم تحديث اسم الغروب ✓'));
      renderSidebarList();
      const hStrong = mainPane.querySelector('.chats-main-head .chats-peer strong');
      if (hStrong) hStrong.textContent = nn;
    });
    renameSec.append(rRow);
    settingsPane.append(renameSec);

    const picSec = el('div', 'grp-settings-section');
    picSec.append(el('h4', '', '🖼️ ' + T('تغيير صورة الغروب')));
    const iconPicker = el('div', 'grp-icon-picker');
    const syncHeroAv = () => {
      heroAvatarWrap.textContent = '';
      heroAvatarWrap.append(makeGroupAvatar(g, 72));
      renderSidebarList();
      const headAv = mainPane.querySelector('.chats-main-head .grp-avatar');
      if (headAv) {
        const fresh = makeGroupAvatar(g, 40);
        fresh.style.cursor = 'pointer';
        fresh.addEventListener('click', () => openGroupSettings(g));
        headAv.replaceWith(fresh);
      }
    };
    GROUP_ICONS.forEach(ic => {
      const ib = el('button', 'grp-icon-opt' + (!g.imageUrl && g.icon === ic ? ' active' : ''), ic);
      ib.type = 'button';
      ib.addEventListener('click', async () => {
        if (g.source === 'cloud' && (await detectCloudChats())) {
          try {
            const rpc = await sb().rpc('update_chat_group', { p_group_id: g.id, p_icon: ic, p_clear_image: true });
            if (rpc.error) {
              const up = await sb().from('chat_groups').update({ icon: ic, image_url: null }).eq('id', g.id);
              if (up.error) await sb().from('chat_groups').update({ icon: ic }).eq('id', g.id);
            }
          } catch (err) {}
        }
        g.icon = ic;
        g.imageUrl = '';
        if (g.source === 'local') saveLocalGroup(g);
        iconPicker.querySelectorAll('.grp-icon-opt').forEach(x => x.classList.toggle('active', x === ib));
        remImgBtn.hidden = true;
        syncHeroAv();
        toast(T('تم تحديث أيقونة الغروب ✓'));
      });
      iconPicker.append(ib);
    });

    const picFile = el('input');
    picFile.type = 'file';
    picFile.accept = 'image/*';
    picFile.hidden = true;

    const picActions = el('div', 'grp-pic-actions');
    const upImgBtn = el('button', 'auth-btn ghost', '📷 ' + T('رفع صورة'));
    upImgBtn.type = 'button';
    upImgBtn.addEventListener('click', () => picFile.click());

    const remImgBtn = el('button', 'auth-btn ghost', '× ' + T('إزالة الصورة'));
    remImgBtn.type = 'button';
    remImgBtn.hidden = !g.imageUrl;
    remImgBtn.addEventListener('click', async () => {
      if (g.source === 'cloud' && (await detectCloudChats())) {
        try {
          const rpc = await sb().rpc('update_chat_group', { p_group_id: g.id, p_clear_image: true });
          if (rpc.error) await sb().from('chat_groups').update({ image_url: null }).eq('id', g.id);
        } catch (err) {}
      }
      g.imageUrl = '';
      if (g.source === 'local') saveLocalGroup(g);
      remImgBtn.hidden = true;
      iconPicker.querySelectorAll('.grp-icon-opt').forEach(x => x.classList.toggle('active', x.textContent === g.icon));
      syncHeroAv();
      toast(T('تمت إزالة الصورة ✓'));
    });

    picFile.addEventListener('change', async () => {
      const file = picFile.files && picFile.files[0];
      picFile.value = '';
      if (!file) return;
      upImgBtn.disabled = true;
      try {
        const url = await uploadMedia(file, 'image');
        if (g.source === 'cloud' && (await detectCloudChats())) {
          const rpc = await sb().rpc('update_chat_group', { p_group_id: g.id, p_image_url: url });
          if (rpc.error) {
            await sb().from('chat_groups').update({ image_url: url }).eq('id', g.id);
          }
        }
        g.imageUrl = url;
        if (g.source === 'local') saveLocalGroup(g);
        remImgBtn.hidden = false;
        iconPicker.querySelectorAll('.grp-icon-opt').forEach(x => x.classList.remove('active'));
        syncHeroAv();
        toast(T('تم تحديث صورة الغروب ✓'));
      } catch (err) {
        toast(T('فشل تنفيذ العملية، حاول مرة أخرى.'));
      }
      upImgBtn.disabled = false;
    });

    picActions.append(upImgBtn, remImgBtn, picFile);
    picSec.append(iconPicker, picActions);
    settingsPane.append(picSec);
  }

  /* Both Admin & Regular Member: Change own nickname in group */
  const nickSec = el('div', 'grp-settings-section');
  nickSec.append(el('h4', '', '🏷️ ' + T('كنيتك في الغروب')));
  const nForm = el('form', 'grp-settings-row');
  const nickIn = el('input');
  nickIn.type = 'text';
  nickIn.maxLength = 25;
  nickIn.value = getMyGroupNickname(g);
  nickIn.placeholder = T('اكتب كنية جديدة...');
  const saveNickBtn = el('button', 'auth-btn', T('حفظ'));
  saveNickBtn.type = 'submit';
  nForm.append(nickIn, saveNickBtn);

  const clearNickBtn = el('button', 'auth-btn ghost', T('مسح الكنية'));
  clearNickBtn.type = 'button';
  clearNickBtn.style.justifySelf = 'start';
  clearNickBtn.style.padding = '5px 10px';
  clearNickBtn.style.fontSize = '.76rem';
  clearNickBtn.hidden = !getMyGroupNickname(g);

  const applyNickname = async newNick => {
    const clean = newNick.trim().slice(0, 25);
    saveNickBtn.disabled = true;
    clearNickBtn.disabled = true;
    if (g.source === 'cloud' && (await detectCloudChats())) {
      try {
        const rpc = await sb().rpc('set_chat_group_nickname', { p_group_id: g.id, p_nickname: clean });
        if (rpc.error) {
          const up = await sb().from('chat_group_members').update({ nickname: clean }).eq('group_id', g.id).eq('user_id', myId());
          if (up.error) {
            saveNickBtn.disabled = false; clearNickBtn.disabled = false;
            toast(T('فشل تنفيذ العملية، حاول مرة أخرى.'));
            return;
          }
        }
      } catch (err) {
        saveNickBtn.disabled = false; clearNickBtn.disabled = false;
        toast(T('فشل تنفيذ العملية، حاول مرة أخرى.'));
        return;
      }
    }
    const meStr = String(myId());
    if (!Array.isArray(g.members)) g.members = [];
    const found = g.members.find(m => String(m.id) === meStr);
    if (found) found.nickname = clean;
    else g.members.push({ id: myId(), name: myName(), nickname: clean, isAdmin: admin });
    if (g.source === 'local') saveLocalGroup(g);
    saveNickBtn.disabled = false;
    clearNickBtn.disabled = false;
    toast(clean ? T('تم تحديث كنيتك ✓') : T('تم مسح الكنية ✓'));
    renderSidebarList();
    const peerSub = mainPane.querySelector('.chats-main-head .chats-peer span');
    if (peerSub) {
      const names = (g.members || []).map(m => memberDisplayName(m)).join('، ');
      peerSub.textContent = fmtMembersCount(groupMemberCount(g)) + (names ? ' · ' + names : '');
    }
    openGroupSettings(g);
  };

  nForm.addEventListener('submit', e => { e.preventDefault(); applyNickname(nickIn.value); });
  clearNickBtn.addEventListener('click', () => applyNickname(''));
  const nickPrev = el('div', 'grp-nick-preview');
  const nickPrevLbl = el('span', '', T('سيظهر اسمك داخل الغروب:') + ' ');
  const nickPrevVal = el('strong', '', getMyGroupNickname(g) || myName());
  nickPrev.append(nickPrevLbl, nickPrevVal);
  nickIn.addEventListener('input', () => {
    const v = nickIn.value.trim();
    nickPrevVal.textContent = v || myName();
  });

  nickSec.append(nForm, nickPrev, clearNickBtn);
  settingsPane.append(nickSec);

  /* Both Admin & Regular Member: View members & count */
  const memSec = el('div', 'grp-settings-section');
  const memHead = el('div', 'grp-settings-sec-head');
  memHead.append(el('h4', '', '👥 ' + T('أعضاء الغروب') + ' (' + groupMemberCount(g) + ')'));
  if (admin) {
    const quickAdd = el('button', 'auth-btn ghost', '➕ ' + T('إضافة عضو'));
    quickAdd.type = 'button';
    quickAdd.style.padding = '5px 10px';
    quickAdd.style.fontSize = '.76rem';
    quickAdd.addEventListener('click', async () => {
      await addMemberToGroup(g);
      openGroupSettings(g, 'members');
    });
    memHead.append(quickAdd);
  }
  memSec.append(memHead);

  const mList = el('ul', 'grp-members-list');
  const members = Array.isArray(g.members) ? g.members : [];
  if (!members.length) {
    mList.append(el('li', 'muted small', T('لا يوجد أعضاء مسجلون بعد.')));
  } else {
    const meStr = String(myId());
    members.forEach(m => {
      const li = el('li', 'grp-member-row');
      const disp = memberDisplayName(m);
      if (window.DOEY_AVATAR) {
        li.append(window.DOEY_AVATAR({ avatar_url: m.avatar || '' }, disp, 36));
      } else {
        const av = el('span', 'avatar', disp.slice(0, 1).toUpperCase());
        av.style.width = '36px'; av.style.height = '36px';
        li.append(av);
      }
      const info = el('div', 'grp-member-info');
      info.append(el('div', 'grp-member-name', disp));
      if (m.nickname && m.nickname.trim() && m.name && m.nickname.trim() !== m.name) {
        info.append(el('div', 'grp-member-sub', T('الاسم الأصلي') + ': ' + m.name));
      }
      li.append(info);

      const badges = el('div', 'grp-member-badges');
      const mIsAdmin = m.isAdmin || (g.createdBy && String(m.id) === String(g.createdBy));
      if (mIsAdmin) badges.append(el('span', 'grp-role-badge admin', '👑 ' + T('مسؤول')));
      if (String(m.id) === meStr) badges.append(el('span', 'grp-role-badge you', T('أنت')));
      if (badges.childNodes.length) li.append(badges);

      mList.append(li);
    });
  }
  memSec.append(mList);
  membersPane.append(memSec);

  /* Danger zone: Admin Delete OR Regular Member Leave */
  const dangerSec = el('div', 'grp-settings-section grp-danger-zone');
  dangerSec.append(el('h4', '', '⚠️ ' + T('منطقة الخطر')));
  const actionBtn = el('button', 'auth-btn ghost grp-danger-btn', admin ? ('🗑️ ' + T('حذف الغروب')) : ('🚪 ' + T('الخروج من الغروب')));
  actionBtn.type = 'button';

  const confirmBox = el('div', 'grp-confirm-box');
  confirmBox.hidden = true;
  confirmBox.append(el('p', '', admin ? T('هل أنت متأكد من حذف الغروب وجميع رسائله؟') : T('هل أنت متأكد من الخروج من هذا الغروب؟')));
  const cActs = el('div', 'grp-confirm-actions');
  const yesBtn = el('button', 'auth-btn grp-confirm-yes', admin ? T('تأكيد الحذف') : T('تأكيد الخروج'));
  yesBtn.type = 'button';
  const noBtn = el('button', 'auth-btn ghost', T('إلغاء'));
  noBtn.type = 'button';
  cActs.append(yesBtn, noBtn);
  confirmBox.append(cActs);

  actionBtn.addEventListener('click', () => {
    actionBtn.hidden = true;
    confirmBox.hidden = false;
  });
  noBtn.addEventListener('click', () => {
    confirmBox.hidden = true;
    actionBtn.hidden = false;
  });
  yesBtn.addEventListener('click', async () => {
    yesBtn.disabled = true;
    noBtn.disabled = true;
    const key = grpKey(g.id);
    if (admin) {
      if (g.source === 'cloud' && (await detectCloudChats())) {
        try {
          const rpc = await sb().rpc('delete_chat_group', { p_group_id: g.id });
          if (rpc.error) {
            await sb().from('chat_messages').delete().eq('room_key', key);
            const del = await sb().from('chat_groups').delete().eq('id', g.id);
            if (del.error) { yesBtn.disabled = false; noBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
          }
        } catch (err) { yesBtn.disabled = false; noBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
      }
      removeLocalGroup(g.id);
      delete state.messages[key];
      const allMsgs = localStore.getJson(K_MSGS, {});
      delete allMsgs[key];
      localStore.setJson(K_MSGS, allMsgs);
      state.groups = state.groups.filter(x => String(x.id) !== String(g.id));
      state.activeKey = null;
      state.mobileView = 'list';
      if (shell) shell.dataset.view = 'list';
      closeOverlay();
      toast(T('تم حذف الغروب ✓'));
      renderSidebarList();
      renderMainPane();
    } else {
      if (g.source === 'cloud' && (await detectCloudChats())) {
        try {
          const rpc = await sb().rpc('leave_chat_group', { p_group_id: g.id });
          if (rpc.error) {
            const del = await sb().from('chat_group_members').delete().eq('group_id', g.id).eq('user_id', myId());
            if (del.error) { yesBtn.disabled = false; noBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
          }
        } catch (err) { yesBtn.disabled = false; noBtn.disabled = false; toast(T('فشل تنفيذ العملية، حاول مرة أخرى.')); return; }
      }
      removeLocalGroup(g.id);
      state.groups = state.groups.filter(x => String(x.id) !== String(g.id));
      state.activeKey = null;
      state.mobileView = 'list';
      if (shell) shell.dataset.view = 'list';
      closeOverlay();
      toast(T('تم الخروج من الغروب ✓'));
      renderSidebarList();
      renderMainPane();
    }
  });

  dangerSec.append(actionBtn, confirmBox);
  settingsPane.append(dangerSec);

  body.append(settingsPane, membersPane);
  applyTab(activeTab);
  panel.append(head, tabsBar, body);
  overlay.append(panel);
  mainPane.append(overlay);
}

async function openChatsModal() {
  await loadAllData();
  subscribeRealtime();
  buildDialog();
  if (!dlg.open) dlg.showModal();
}

chatsBtn.addEventListener('click', openChatsModal);
if (heroChatsBtn) heroChatsBtn.addEventListener('click', openChatsModal);
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('cancel', e => {
  const cf = mainPane && mainPane.querySelector('.chat-confirm-overlay');
  if (cf) { e.preventDefault(); cf.remove(); return; }
  const ov = mainPane && mainPane.querySelector('.grp-settings-overlay');
  if (ov) { e.preventDefault(); ov.remove(); return; }
  if (emojiPop && !emojiPop.hidden) { e.preventDefault(); emojiPop.hidden = true; return; }
  const openReact = mainPane && mainPane.querySelector('.msg-react-pop:not([hidden])');
  if (openReact) { e.preventDefault(); openReact.hidden = true; return; }
});
document.addEventListener('doey-auth', async () => {
  await loadAllData();
  subscribeRealtime();
  if (dlg.open) { renderSidebarList(); renderMainPane(); }
});
document.addEventListener('langchange', () => {
  syncStaticBtns();
  if (dlg.open) buildDialog();
});

syncStaticBtns();
loadAllData();
})();

/* ============================================================
   Owner Publisher: Publish & Delete Posts and Projects
   ============================================================ */
(function () {
  const OWNER_I18N = {
    'نشر منشور': ['Publish post', 'Publicar entrada'],
    'نشر مشروع': ['Publish project', 'Publicar proyecto'],
    'منشور جديد': ['New post', 'Nueva publicación'],
    'مشروع جديد': ['New project', 'Nuevo proyecto'],
    'نص المنشور': ['Post text', 'Texto de la publicación'],
    'اكتب نص المنشور هنا...': ['Write your post here...', 'Escribe tu publicación aquí...'],
    'المصدر': ['Source', 'Fuente'],
    'الموقع نفسه': ['This website', 'Este sitio web'],
    'فيسبوك': ['Facebook', 'Facebook'],
    'يوتيوب': ['YouTube', 'YouTube'],
    'ديسكورد': ['Discord', 'Discord'],
    'رابط المصدر (اختياري)': ['Source link (optional)', 'Enlace de la fuente (opcional)'],
    'صورة مرفقة (اختياري)': ['Attached image (optional)', 'Imagen adjunta (opcional)'],
    'اسم المشروع': ['Project name', 'Nombre del proyecto'],
    'وصف المشروع': ['Project description', 'Descripción del proyecto'],
    'نوع المشروع': ['Project tag', 'Etiqueta del proyecto'],
    'رابط المشروع (اختياري)': ['Project link (optional)', 'Enlace del proyecto (opcional)'],
    'شعار أو صورة المشروع (اختياري)': ['Project icon/image (optional)', 'Imagen del proyecto (opcional)'],
    'نشر': ['Publish', 'Publicar'],
    'إلغاء': ['Cancel', 'Cancelar'],
    'إزالة الصورة': ['Remove image', 'Quitar imagen'],
    'اختر صورة': ['Choose image', 'Elegir imagen'],
    'تم نشر المنشور ✓': ['Post published ✓', 'Publicación creada ✓'],
    'تم نشر المشروع ✓': ['Project published ✓', 'Proyecto publicado ✓'],
    'تم حذف المنشور ✓': ['Post deleted ✓', 'Publicación eliminada ✓'],
    'تم حذف المشروع ✓': ['Project deleted ✓', 'Proyecto eliminado ✓'],
    'حذف': ['Delete', 'Eliminar'],
    'تأكيد الحذف': ['Confirm delete', 'Confirmar eliminación'],
    'هل أنت متأكد من حذف هذا المنشور؟': ['Are you sure you want to delete this post?', '¿Seguro que quieres eliminar esta publicación?'],
    'هل أنت متأكد من حذف هذا المشروع؟': ['Are you sure you want to delete this project?', '¿Seguro que quieres eliminar este proyecto?'],
    'اكتب نص المنشور أولاً.': ['Write the post text first.', 'Escribe el texto primero.'],
    'أدخل اسم المشروع ووصفه.': ['Enter the project name and description.', 'Introduce el nombre y la descripción del proyecto.'],
    'زيارة المشروع': ['Visit project', 'Visitar proyecto'],
    'إغلاق': ['Close', 'Cerrar'],
    'مرحلة': ['Level', 'Nivel'],
    'لعبة': ['Game', 'Juego'],
    'موقع': ['Website', 'Sitio web'],
    'تطبيق': ['App', 'Aplicación'],
    'أداة': ['Tool', 'Herramienta'],
    'مشروع': ['Project', 'Proyecto']
  };

  const lang = () => document.documentElement.lang || 'ar';
  const OT = s => {
    const l = lang();
    if (l === 'ar') return s;
    const e = OWNER_I18N[s];
    if (!e) return window.T ? window.T(s) : s;
    return l === 'en' ? e[0] : l === 'es' ? e[1] : s;
  };
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  };
  const toast = msg => { if (window.showToast) window.showToast(msg); };
  const api = () => window.DOEY_API || null;
  const sb = () => (api() && api().sb) || null;
  const isOwner = () => !!(api() && api().owner && api().owner());
  const safeUrl = u => {
    if (!u) return '';
    try {
      const p = new URL(u, location.href);
      return (p.protocol === 'https:' || p.protocol === 'http:') ? p.href : '';
    } catch (e) { return ''; }
  };
  const safeImg = u => {
    if (!u) return '';
    if (u.startsWith('data:image/') || u.startsWith('blob:')) return u;
    return safeUrl(u);
  };
  const mkSvg = d => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2.2');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = d;
    return s;
  };
  const SVG_PLUS = '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>';
  const SVG_TRASH = '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>';

  const K_POSTS = 'doey_owner_posts_v1';
  const K_PROJECTS = 'doey_owner_projects_v1';
  const getLoc = k => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  const setLoc = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const postsSec = $('posts');
  const projList = $('projectList');
  if (!postsSec || !projList) return;

  function compressImg(file) {
    return new Promise(resolve => {
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => {
          const max = 960;
          let w = im.width, h = im.height;
          if (w > max || h > max) {
            if (w > h) { h = Math.round((h * max) / w); w = max; }
            else { w = Math.round((w * max) / h); h = max; }
          }
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(im, 0, 0, w, h);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        im.onerror = () => resolve(r.result);
        im.src = r.result;
      };
      r.onerror = () => resolve('');
      r.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    const mime = (parts[0].match(/:(.*?);/) || [])[1] || 'image/jpeg';
    const bin = atob(parts[1] || '');
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  async function uploadOwnerImg(file) {
    if (!file) return { url: '', err: '' };
    let dataUrl = '';
    try { dataUrl = await compressImg(file); } catch (e) {}
    if (sb() && api().user && api().user()) {
      try {
        const blob = dataUrl && dataUrl.startsWith('data:image/') ? dataUrlToBlob(dataUrl) : file;
        const mime = blob.type || file.type || 'image/jpeg';
        const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
        const path = `${api().user().id}/owner-${Date.now()}-${Math.random().toString(36).slice(2,6)}.${ext}`;
        const up = await sb().storage.from('chat-media').upload(path, blob, { upsert: false, contentType: mime });
        if (!up.error) {
          const pub = sb().storage.from('chat-media').getPublicUrl(path);
          if (pub && pub.data && pub.data.publicUrl) return { url: pub.data.publicUrl, err: '' };
        } else {
          return { url: dataUrl || '', err: up.error.message || 'upload failed' };
        }
      } catch (e) {
        return { url: dataUrl || '', err: (e && e.message) || 'upload error' };
      }
    }
    return { url: dataUrl || '', err: '' };
  }

  function showConfirm(message, onYes) {
    const d = el('dialog', 'owner-pub-dlg');
    const head = el('div', 'd-head');
    head.append(el('h2', '', '⚠️ ' + OT('تأكيد الحذف')));
    const closeBtn = el('button', 'auth-btn ghost', '×'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', OT('إغلاق'));
    closeBtn.addEventListener('click', () => { d.close(); d.remove(); });
    head.append(closeBtn);
    const p = el('p', 'muted', message);
    const row = el('div', 'chat-confirm-btns');
    const yes = el('button', 'auth-btn grp-confirm-yes', OT('تأكيد الحذف')); yes.type = 'button';
    const no = el('button', 'auth-btn ghost', OT('إلغاء')); no.type = 'button';
    no.addEventListener('click', () => { d.close(); d.remove(); });
    yes.addEventListener('click', async () => { yes.disabled = true; await onYes(); d.close(); d.remove(); });
    row.append(yes, no);
    d.append(head, p, row);
    d.addEventListener('click', e => { if (e.target === d) { d.close(); d.remove(); } });
    document.body.append(d);
    d.showModal();
  }

  /* Add Owner-Only Publish buttons in section headers */
  const postHead = postsSec.querySelector('.section-head');
  const projHead = $('projects') && $('projects').querySelector('.section-head');

  const pubPostBtn = el('button', 'owner-pub-btn');
  pubPostBtn.type = 'button'; pubPostBtn.hidden = true;
  pubPostBtn.id = 'ownerPubPostBtn';
  pubPostBtn.append(mkSvg(SVG_PLUS), el('span', '', OT('نشر منشور')));
  if (postHead) postHead.append(pubPostBtn);

  const pubProjBtn = el('button', 'owner-pub-btn');
  pubProjBtn.type = 'button'; pubProjBtn.hidden = true;
  pubProjBtn.id = 'ownerPubProjBtn';
  pubProjBtn.append(mkSvg(SVG_PLUS), el('span', '', OT('نشر مشروع')));
  if (projHead) projHead.append(pubProjBtn);

  function syncOwnerBtns() {
    const show = isOwner();
    pubPostBtn.hidden = !show;
    pubProjBtn.hidden = !show;
    pubPostBtn.querySelector('span').textContent = OT('نشر منشور');
    pubProjBtn.querySelector('span').textContent = OT('نشر مشروع');
    document.querySelectorAll('.owner-item-del').forEach(b => { b.hidden = !show; });
  }

  let ownerPosts = [];
  let ownerProjects = [];

  async function loadOwnerContent() {
    const locPosts = getLoc(K_POSTS);
    const locProjs = getLoc(K_PROJECTS);
    let cloudPosts = [], cloudProjs = [];
    if (sb()) {
      try {
        const pr = await sb().from('site_posts').select('id,body,source_label,source_url,image_url,created_at').order('created_at', { ascending: false }).limit(50);
        if (!pr.error && Array.isArray(pr.data)) cloudPosts = pr.data.map(x => ({ ...x, source: 'cloud' }));
      } catch (e) {}
      try {
        const jr = await sb().from('site_projects').select('id,title,description,tag,link_url,image_url,created_at').order('created_at', { ascending: false }).limit(50);
        if (!jr.error && Array.isArray(jr.data)) cloudProjs = jr.data.map(x => ({ ...x, source: 'cloud' }));
      } catch (e) {}
    }
    const pIds = new Set(cloudPosts.map(x => String(x.id)));
    ownerPosts = [...cloudPosts, ...locPosts.filter(x => !pIds.has(String(x.id)))];
    const jIds = new Set(cloudProjs.map(x => String(x.id)));
    ownerProjects = [...cloudProjs, ...locProjs.filter(x => !jIds.has(String(x.id)))];
    renderOwnerPosts();
    renderOwnerProjects();
  }

  function renderOwnerPosts() {
    postsSec.querySelectorAll('article.owner-pub-post').forEach(n => {
      if (api() && api().detachPost && n.dataset.post) api().detachPost(n.dataset.post);
      n.remove();
    });
    const anchor = postsSec.querySelector('.section-head');
    if (!anchor) return;
    const frag = document.createDocumentFragment();
    ownerPosts.forEach(p => {
      const art = el('article', 'post owner-pub-post');
      art.id = 'owner-post-' + p.id;
      const bodyP = el('p', 'post-text', p.body);
      art.append(bodyP);
      const imUrl = safeImg(p.image_url);
      if (imUrl) {
        const img = el('img', 'owner-post-img');
        img.src = imUrl; img.alt = '';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          img.style.display = 'none';
          const warn = el('p', 'muted small', '⚠️ تعذّر تحميل الصورة المرفقة.');
          warn.style.marginTop = '8px';
          art.insertBefore(warn, img.nextSibling);
        });
        img.addEventListener('click', () => {
          const lb = $('lightbox'), lbImg = $('lbImg'), lbCap = $('lbCap');
          if (lb && lbImg) { lbImg.src = imUrl; if (lbCap) lbCap.textContent = p.body.slice(0, 120); lb.showModal(); }
        });
        art.append(img);
      }
      const foot = el('div', 'owner-post-foot');
      const src = el('div', 'post-source');
      const srcUrl = safeUrl(p.source_url);
      const dateStr = p.created_at ? new Intl.DateTimeFormat(lang(), { dateStyle: 'medium' }).format(new Date(p.created_at)) : '';
      src.append(el('span', '', OT('منشور من') + ' '));
      if (srcUrl) {
        const a = el('a', '', OT(p.source_label || 'الموقع نفسه'));
        a.href = srcUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
        src.append(a);
      } else {
        src.append(el('b', '', OT(p.source_label || 'الموقع نفسه')));
      }
      if (dateStr) {
        const tm = el('time', '', dateStr);
        tm.style.marginInlineStart = '8px';
        tm.style.opacity = '.8';
        src.append(tm);
      }
      if (isOwner()) {
        const badge = el('span', 'pill', p.source === 'cloud' ? '☁️ للجميع' : '📱 محلي فقط');
        badge.style.marginInlineStart = '8px';
        badge.style.fontSize = '.72rem';
        badge.style.padding = '2px 8px';
        badge.style.opacity = '.9';
        src.append(badge);
      }
      const delBtn = el('button', 'owner-item-del');
      delBtn.type = 'button'; delBtn.hidden = !isOwner();
      delBtn.append(mkSvg(SVG_TRASH), el('span', '', OT('حذف')));
      delBtn.addEventListener('click', () => {
        showConfirm(OT('هل أنت متأكد من حذف هذا المنشور؟'), async () => {
          if (p.source === 'cloud' && sb()) {
            try { await sb().from('site_posts').delete().eq('id', p.id); } catch (e) {}
          }
          setLoc(K_POSTS, getLoc(K_POSTS).filter(x => String(x.id) !== String(p.id)));
          if (api() && api().detachPost) api().detachPost(p.id);
          ownerPosts = ownerPosts.filter(x => String(x.id) !== String(p.id));
          renderOwnerPosts();
          toast(OT('تم حذف المنشور ✓'));
        });
      });
      foot.append(src, delBtn);
      art.append(foot);
      frag.append(art);
      if (api() && api().attachPost) {
        try { api().attachPost(art, p.id); } catch (e) {}
      }
    });
    anchor.after(frag);
  }

  function renderOwnerProjects() {
    projList.querySelectorAll('article.owner-pub-proj').forEach(n => n.remove());
    const frag = document.createDocumentFragment();
    ownerProjects.forEach(j => {
      const art = el('article', 'card project-card owner-pub-proj');
      art.dataset.search = (j.title + ' ' + j.description + ' ' + (j.tag || '')).toLowerCase();
      const logo = el('div', 'project-logo');
      const imUrl = safeImg(j.image_url);
      if (imUrl) {
        const im = el('img'); im.src = imUrl; im.alt = ''; im.width = 66; im.height = 66; im.loading = 'lazy';
        im.style.width = '100%'; im.style.height = '100%'; im.style.objectFit = 'cover'; im.style.borderRadius = 'inherit';
        logo.append(im);
      } else {
        logo.textContent = '🚀';
        logo.style.display = 'grid'; logo.style.placeItems = 'center'; logo.style.fontSize = '1.8rem';
      }
      const info = el('div', 'project-info');
      info.append(el('h3', '', j.title), el('p', '', j.description));
      const metaRow = el('div', 'owner-proj-meta');
      metaRow.append(el('span', 'pill', OT(j.tag || 'مشروع')));
      const link = safeUrl(j.link_url);
      if (link) {
        const a = el('a', 'action', OT('زيارة المشروع') + ' ↗');
        a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.style.marginTop = '0'; a.style.padding = '6px 12px'; a.style.fontSize = '.8rem';
        metaRow.append(a);
      }
      const delBtn = el('button', 'owner-item-del');
      delBtn.type = 'button'; delBtn.hidden = !isOwner();
      delBtn.append(mkSvg(SVG_TRASH), el('span', '', OT('حذف')));
      delBtn.addEventListener('click', () => {
        showConfirm(OT('هل أنت متأكد من حذف هذا المشروع؟'), async () => {
          if (j.source === 'cloud' && sb()) {
            try { await sb().from('site_projects').delete().eq('id', j.id); } catch (e) {}
          }
          setLoc(K_PROJECTS, getLoc(K_PROJECTS).filter(x => String(x.id) !== String(j.id)));
          ownerProjects = ownerProjects.filter(x => String(x.id) !== String(j.id));
          renderOwnerProjects();
          toast(OT('تم حذف المشروع ✓'));
        });
      });
      metaRow.append(delBtn);
      info.append(metaRow);
      art.append(logo, info);
      frag.append(art);
    });
    projList.prepend(frag);
  }

  function openPublishPostModal() {
    if (!isOwner()) return;
    const d = el('dialog', 'owner-pub-dlg');
    const head = el('div', 'd-head');
    head.append(el('h2', '', '📝 ' + OT('منشور جديد')));
    const closeBtn = el('button', 'auth-btn ghost', '×'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', OT('إغلاق'));
    closeBtn.addEventListener('click', () => { d.close(); d.remove(); });
    head.append(closeBtn);

    const form = el('form');
    const bodyLbl = el('label', '', OT('نص المنشور'));
    const bodyTa = el('textarea'); bodyTa.maxLength = 2000; bodyTa.required = true; bodyTa.placeholder = OT('اكتب نص المنشور هنا...');
    bodyLbl.append(bodyTa);

    const srcLbl = el('label', '', OT('المصدر'));
    const srcSel = el('select');
    ['الموقع نفسه', 'فيسبوك', 'يوتيوب', 'ديسكورد'].forEach(k => {
      const o = el('option', '', OT(k)); o.value = k; srcSel.append(o);
    });
    srcLbl.append(srcSel);

    const urlLbl = el('label', '', OT('رابط المصدر (اختياري)'));
    const urlIn = el('input'); urlIn.type = 'url'; urlIn.placeholder = 'https://...';
    urlLbl.append(urlIn);

    const imgLbl = el('label', '', OT('صورة مرفقة (اختياري)'));
    const fileIn = el('input'); fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.hidden = true;
    const pickBtn = el('button', 'auth-btn ghost', '📷 ' + OT('اختر صورة')); pickBtn.type = 'button';
    const prev = el('div', 'owner-img-preview'); prev.hidden = true;
    const prevImg = el('img'); prevImg.alt = '';
    const prevName = el('span');
    const remBtn = el('button', 'auth-btn ghost', '×'); remBtn.type = 'button'; remBtn.style.padding = '3px 9px';
    prev.append(prevImg, prevName, remBtn);
    let chosenFile = null;
    pickBtn.addEventListener('click', () => fileIn.click());
    fileIn.addEventListener('change', () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      chosenFile = f;
      prevImg.src = URL.createObjectURL(f);
      prevName.textContent = f.name;
      prev.hidden = false;
    });
    remBtn.addEventListener('click', () => { chosenFile = null; fileIn.value = ''; prev.hidden = true; });
    imgLbl.append(pickBtn, fileIn, prev);

    const row = el('div', 'chat-confirm-btns');
    const submit = el('button', 'auth-btn', OT('نشر')); submit.type = 'submit';
    const cancel = el('button', 'auth-btn ghost', OT('إلغاء')); cancel.type = 'button';
    cancel.addEventListener('click', () => { d.close(); d.remove(); });
    row.append(submit, cancel);

    form.append(bodyLbl, srcLbl, urlLbl, imgLbl, row);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const body = bodyTa.value.trim();
      if (!body) { toast(OT('اكتب نص المنشور أولاً.')); return; }
      submit.disabled = true;
      const upRes = chosenFile ? await uploadOwnerImg(chosenFile) : { url: '', err: '' };
      if (upRes.err) {
        toast('⚠️ خطأ رفع الصورة: ' + upRes.err);
        if (!upRes.url) { submit.disabled = false; return; }
      }
      const image_url = upRes.url || '';
      const payload = {
        body,
        source_label: srcSel.value || 'الموقع نفسه',
        source_url: safeUrl(urlIn.value.trim()) || null,
        image_url: image_url || null,
        created_at: new Date().toISOString()
      };
      let item = { id: 'lp_' + Date.now(), ...payload, source: 'local' };
      let cloudErr = '';
      if (sb()) {
        try {
          const ins = await sb().from('site_posts').insert({
            body: payload.body,
            source_label: payload.source_label,
            source_url: payload.source_url,
            image_url: payload.image_url
          }).select('id,body,source_label,source_url,image_url,created_at').single();
          if (!ins.error && ins.data) item = { ...ins.data, source: 'cloud' };
          else if (ins.error) cloudErr = ins.error.message || 'insert failed';
        } catch (err) { cloudErr = (err && err.message) || 'network error'; }
      }
      if (item.source === 'local') {
        const loc = getLoc(K_POSTS); loc.unshift(item); setLoc(K_POSTS, loc);
      }
      ownerPosts.unshift(item);
      renderOwnerPosts();
      if (cloudErr) toast('⚠️ حُفظ محلياً فقط: ' + cloudErr);
      else toast(OT('تم نشر المنشور ✓'));
      d.close(); d.remove();
    });

    d.append(head, form);
    d.addEventListener('click', e => { if (e.target === d) { d.close(); d.remove(); } });
    document.body.append(d);
    d.showModal();
  }

  function openPublishProjectModal() {
    if (!isOwner()) return;
    const d = el('dialog', 'owner-pub-dlg');
    const head = el('div', 'd-head');
    head.append(el('h2', '', '🚀 ' + OT('مشروع جديد')));
    const closeBtn = el('button', 'auth-btn ghost', '×'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', OT('إغلاق'));
    closeBtn.addEventListener('click', () => { d.close(); d.remove(); });
    head.append(closeBtn);

    const form = el('form');
    const tLbl = el('label', '', OT('اسم المشروع'));
    const tIn = el('input'); tIn.type = 'text'; tIn.maxLength = 60; tIn.required = true;
    tLbl.append(tIn);

    const dLbl = el('label', '', OT('وصف المشروع'));
    const dTa = el('textarea'); dTa.maxLength = 400; dTa.required = true;
    dLbl.append(dTa);

    const tagLbl = el('label', '', OT('نوع المشروع'));
    const tagSel = el('select');
    ['مشروع', 'مرحلة', 'لعبة', 'موقع', 'تطبيق', 'أداة'].forEach(k => {
      const o = el('option', '', OT(k)); o.value = k; tagSel.append(o);
    });
    tagLbl.append(tagSel);

    const uLbl = el('label', '', OT('رابط المشروع (اختياري)'));
    const uIn = el('input'); uIn.type = 'url'; uIn.placeholder = 'https://...';
    uLbl.append(uIn);

    const imgLbl = el('label', '', OT('شعار أو صورة المشروع (اختياري)'));
    const fileIn = el('input'); fileIn.type = 'file'; fileIn.accept = 'image/*'; fileIn.hidden = true;
    const pickBtn = el('button', 'auth-btn ghost', '📷 ' + OT('اختر صورة')); pickBtn.type = 'button';
    const prev = el('div', 'owner-img-preview'); prev.hidden = true;
    const prevImg = el('img'); prevImg.alt = '';
    const prevName = el('span');
    const remBtn = el('button', 'auth-btn ghost', '×'); remBtn.type = 'button'; remBtn.style.padding = '3px 9px';
    prev.append(prevImg, prevName, remBtn);
    let chosenFile = null;
    pickBtn.addEventListener('click', () => fileIn.click());
    fileIn.addEventListener('change', () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      chosenFile = f;
      prevImg.src = URL.createObjectURL(f);
      prevName.textContent = f.name;
      prev.hidden = false;
    });
    remBtn.addEventListener('click', () => { chosenFile = null; fileIn.value = ''; prev.hidden = true; });
    imgLbl.append(pickBtn, fileIn, prev);

    const row = el('div', 'chat-confirm-btns');
    const submit = el('button', 'auth-btn', OT('نشر')); submit.type = 'submit';
    const cancel = el('button', 'auth-btn ghost', OT('إلغاء')); cancel.type = 'button';
    cancel.addEventListener('click', () => { d.close(); d.remove(); });
    row.append(submit, cancel);

    form.append(tLbl, dLbl, tagLbl, uLbl, imgLbl, row);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const title = tIn.value.trim();
      const description = dTa.value.trim();
      if (!title || !description) { toast(OT('أدخل اسم المشروع ووصفه.')); return; }
      submit.disabled = true;
      const upRes = chosenFile ? await uploadOwnerImg(chosenFile) : { url: '', err: '' };
      if (upRes.err) toast('⚠️ خطأ رفع الصورة: ' + upRes.err);
      const image_url = upRes.url || '';
      const payload = {
        title,
        description,
        tag: tagSel.value || 'مشروع',
        link_url: safeUrl(uIn.value.trim()) || null,
        image_url: image_url || null,
        created_at: new Date().toISOString()
      };
      let item = { id: 'lj_' + Date.now(), ...payload, source: 'local' };
      let cloudErr = '';
      if (sb()) {
        try {
          const ins = await sb().from('site_projects').insert({
            title: payload.title,
            description: payload.description,
            tag: payload.tag,
            link_url: payload.link_url,
            image_url: payload.image_url
          }).select('id,title,description,tag,link_url,image_url,created_at').single();
          if (!ins.error && ins.data) item = { ...ins.data, source: 'cloud' };
          else if (ins.error) cloudErr = ins.error.message || 'insert failed';
        } catch (err) { cloudErr = (err && err.message) || 'network error'; }
      }
      if (item.source === 'local') {
        const loc = getLoc(K_PROJECTS); loc.unshift(item); setLoc(K_PROJECTS, loc);
      }
      ownerProjects.unshift(item);
      renderOwnerProjects();
      if (cloudErr) toast('⚠️ حُفظ محلياً فقط: ' + cloudErr);
      else toast(OT('تم نشر المشروع ✓'));
      d.close(); d.remove();
    });

    d.append(head, form);
    d.addEventListener('click', e => { if (e.target === d) { d.close(); d.remove(); } });
    document.body.append(d);
    d.showModal();
  }

  pubPostBtn.addEventListener('click', openPublishPostModal);
  pubProjBtn.addEventListener('click', openPublishProjectModal);
  document.addEventListener('doey-auth', () => { syncOwnerBtns(); loadOwnerContent(); });
  document.addEventListener('langchange', () => { syncOwnerBtns(); renderOwnerPosts(); renderOwnerProjects(); });
  syncOwnerBtns();
  loadOwnerContent();
})();
