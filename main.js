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
})();
(function () {
const D = {"الموقع الرسمي لـ Doey — تابع حساباتي واكتشف مشاريعي.": ["Doey's official website — follow my accounts and discover my projects.", "Sitio oficial de Doey: sigue mis cuentas y descubre mis proyectos."], "Doey | الموقع الرسمي": ["Doey | Official website", "Doey | Sitio oficial"], "تخطَّ إلى المحتوى": ["Skip to content", "Saltar al contenido"], "التنقل": ["Navigation", "Navegación"], "الرئيسية": ["Home", "Inicio"], "حساباتي": ["My accounts", "Mis cuentas"], "منشورات": ["Posts", "Publicaciones"], "معرض رسوماتي": ["My art gallery", "Mi galería de arte"], "مشاريعي": ["My projects", "Mis proyectos"], "الألعاب": ["Games", "Juegos"], "روابط الألعاب": ["Game links", "Enlaces de juegos"], "اللغة": ["Language", "Idioma"], "أهلاً بك في موقعي الرسمي": ["Welcome to my official website", "Bienvenido a mi sitio oficial"], "أنا": ["I'm", "Soy"], "مرحباً بك! يسعدني وجودك هنا. يمكنك متابعة حساباتي على منصات التواصل الاجتماعي، واكتشاف مشاريعي وأعمالي في مكان واحد. 💙": ["Hi there! I'm glad you're here. You can follow my social accounts and discover my projects and work in one place. 💙", "¡Hola! Me alegra que estés aquí. Puedes seguir mis redes sociales y descubrir mis proyectos y trabajos en un solo lugar. 💙"], "تواصل معي": ["Contact me", "Contáctame"], "حساباتي الرسمية": ["My official accounts", "Mis cuentas oficiales"], "تابعني على منصات التواصل الاجتماعي.": ["Follow me on social media.", "Sígueme en las redes sociales."], "تابع صفحتي للاطلاع على آخر المنشورات والتحديثات.": ["Follow my page for the latest posts and updates.", "Sigue mi página para ver las últimas publicaciones y novedades."], "زيارة الصفحة": ["Visit page", "Visitar página"], "(يفتح في نافذة جديدة)": ["(opens in a new window)", "(se abre en una ventana nueva)"], "شاهد الفيديوهات والمحتوى الذي أقدمه على قناتي.": ["Watch the videos and content I make on my channel.", "Mira los videos y el contenido que hago en mi canal."], "زيارة القناة": ["Visit channel", "Visitar canal"], "يمكنك العثور عليّ باستخدام اسم المستخدم الخاص بي.": ["You can find me using my username.", "Puedes encontrarme con mi nombre de usuario."], "نسخ اسم المستخدم": ["Copy username", "Copiar usuario"], "آخر الأخبار": ["Latest news", "Últimas novedades"], "منشوراتي المهمة من صفحاتي.": ["My important posts from my pages.", "Mis publicaciones importantes de mis páginas."], "📌 منشور مثبث جديد لتعريف عن نفسي 📌 انا دوي ✨ ( شخصية من عالم بوبي بلايتايم ) ✨ رسام موهوب (في طور التطور ) ✨ موقعي الخاص فيه جميع صفحاتي على مواقع التواصل الإجتماعي ( سيتحدث كل يوم 👀) ✨💙 اهلا بالجميع في صفحتي 👀✨💙 18/12/2026 📌✨": ["📌 New pinned post to introduce myself 📌\nI'm Doey ✨ (a character from the Poppy Playtime world) ✨\nA talented artist (still growing) ✨\nMy own website has all my social media pages (updated every day 👀) ✨💙\nWelcome everyone to my page 👀✨💙\n18/12/2026 📌✨", "📌 Nueva publicación fijada para presentarme 📌\nSoy Doey ✨ (un personaje del mundo de Poppy Playtime) ✨\nArtista con talento (en desarrollo) ✨\nMi sitio web tiene todas mis páginas de redes sociales (¡se actualiza cada día! 👀) ✨💙\nBienvenidos todos a mi página 👀✨💙\n18/12/2026 📌✨"], "منشور من": ["Post from", "Publicación de"], "فيسبوك": ["Facebook", "Facebook"], "إعجاب": ["Like", "Me gusta"], "↗ مشاركة": ["↗ Share", "↗ Compartir"], "0 تعليق": ["0 comments", "0 comentarios"], "اكتب تعليقاً": ["Write a comment", "Escribe un comentario"], "اسمك": ["Your name", "Tu nombre"], "اسمك (يظهر مع تعليقك)": ["Your name (shown with your comment)", "Tu nombre (se muestra con tu comentario)"], "اكتب تعليقاً...": ["Write a comment...", "Escribe un comentario..."], "نشر التعليق": ["Post comment", "Publicar comentario"], "الإعجابات والتعليقات ستعمل بعد ربط الموقع بالخدمة (راجع SETUP-AR.txt).": ["Likes and comments will work once the site is connected to the service (see SETUP-AR.txt).", "Los me gusta y los comentarios funcionarán cuando el sitio esté conectado al servicio (ver SETUP-AR.txt)."], "رسوماتي": ["My art", "Mi arte"], "أعمالي الفنية. اضغط على أي رسمة لتكبيرها.": ["My artwork. Tap any drawing to enlarge it.", "Mis obras. Toca cualquier dibujo para ampliarlo."], "سيتم نشر رسوماتي هنا قريباً 🎨": ["My drawings will be posted here soon 🎨", "Mis dibujos se publicarán aquí pronto 🎨"], "أعمالي وإبداعي": ["My work and creativity", "Mi trabajo y creatividad"], "اكتشف المشاريع التي أعمل عليها.": ["Discover the projects I'm working on.", "Descubre los proyectos en los que trabajo."], "بحث": ["Search", "Buscar"], "ابحث عن مشروع...": ["Search for a project...", "Buscar un proyecto..."], "ابحث عن مشروع": ["Search for a project", "Buscar un proyecto"], "مسح البحث": ["Clear search", "Borrar búsqueda"], "مرحلة من تصميمي في لعبة Geometry Dash.": ["A level I designed in Geometry Dash.", "Un nivel diseñado por mí en Geometry Dash."], "مرحلة": ["Level", "Nivel"], "لم يتم العثور على مشروع يطابق بحثك.": ["No project matches your search.", "Ningún proyecto coincide con tu búsqueda."], "معلومات الألعاب": ["Game info", "Información de juegos"], "تعريف الألعاب": ["About the games", "Sobre los juegos"], "نبذة مختصرة عن الألعاب التي أهتم بها وأعمل على مشاريع مرتبطة بها.": ["A short overview of the games I care about and make projects for.", "Un breve resumen de los juegos que me interesan y para los que hago proyectos."], "ابحث عن لعبة...": ["Search for a game...", "Buscar un juego..."], "ابحث عن لعبة": ["Search for a game", "Buscar un juego"], "أيقونة لعبة Geometry Dash": ["Geometry Dash game icon", "Icono del juego Geometry Dash"], "لعبة منصات وإيقاع": ["Platformer and rhythm game", "Juego de plataformas y ritmo"], "Geometry Dash لعبة منصات تعتمد على الإيقاع، أنشأها المطوّر السويدي Robert Topala المعروف باسم RobTop، وتنشرها شركته RobTop Games. صدرت في 13 أغسطس 2013 على iOS وAndroid، ثم وصلت إلى Steam على الحاسوب في 22 ديسمبر 2014. تتحكم في مكعب (أيقونة) ينطلق تلقائياً عبر المرحلة، ودورك الوحيد هو التوقيت: تضغط أو تنقر لتقفز أو تطير فوق العوائق مع نغمات الموسيقى.": ["Geometry Dash is a rhythm-based platformer created by Swedish developer Robert Topala, known as RobTop, and published by his company RobTop Games. It launched on 13 August 2013 on iOS and Android, then reached Steam on PC on 22 December 2014. You control a cube (icon) that moves automatically through the level, and all you do is time it: tap or click to jump or fly over obstacles to the beat of the music.", "Geometry Dash es un juego de plataformas basado en el ritmo, creado por el desarrollador sueco Robert Topala, conocido como RobTop, y publicado por su empresa RobTop Games. Salió el 13 de agosto de 2013 en iOS y Android, y llegó a Steam en PC el 22 de diciembre de 2014. Controlas un cubo (icono) que avanza solo por el nivel, y lo único que haces es medir el momento: tocas o haces clic para saltar o volar sobre los obstáculos al ritmo de la música."], "التفاصيل الكاملة": ["Full details", "Detalles completos"], "لا تتوقف الأيقونة أبداً، وأي اصطدام بشوكة أو جدار يعيدك إلى بداية المرحلة، لذلك تعتمد اللعبة على الحفظ والتكرار والدقة. في وضع التمرين (Practice) تضع نقاط حفظ وتتدرّب على الأجزاء الصعبة، لكن إنهاء المرحلة بهذا الوضع لا يمنحك مكافآتها. وتتزامن العوائق والمؤثرات البصرية مع موسيقى كل مرحلة.": ["The icon never stops, and any collision with a spike or wall sends you back to the start of the level, so the game relies on memorization, repetition and precision. In Practice mode you place checkpoints and train on the hard parts, but finishing a level that way doesn't give you its rewards. Obstacles and visual effects are synced to each level's music.", "El icono nunca se detiene, y cualquier choque con un pincho o una pared te devuelve al inicio del nivel, por eso el juego se basa en memorizar, repetir y ser preciso. En el modo Práctica colocas puntos de control y entrenas las partes difíciles, pero terminar el nivel así no te da sus recompensas. Los obstáculos y los efectos visuales están sincronizados con la música de cada nivel."], "أوضاع اللعب (تتغير داخل المرحلة الواحدة عبر البوابات):": ["Game modes (they change within a single level through portals):", "Modos de juego (cambian dentro de un mismo nivel mediante portales):"], "المكعب الأساسي، تقفز به فوق العوائق": ["The basic cube; you jump over obstacles with it", "El cubo básico; saltas los obstáculos con él"], "سفينة تطير بالضغط المستمر وتهبط بتركه": ["A ship that flies while you hold and falls when you let go", "Una nave que vuela mientras mantienes pulsado y cae al soltar"], "كرة تقلب اتجاه الجاذبية بالضغط": ["A ball that flips the direction of gravity when you tap", "Una bola que invierte la gravedad al tocar"], "طبق طائر يقفز في الهواء عدة مرات بالنقر المتكرر": ["A flying saucer that jumps in mid-air several times with repeated taps", "Un platillo volador que salta varias veces en el aire con toques repetidos"], "موجة تتحرك بزاوية حادة صعوداً وهبوطاً": ["A wave that moves at sharp angles up and down", "Una onda que se mueve en ángulos agudos hacia arriba y abajo"], "روبوت تتحكم بارتفاع قفزته بمدة الضغط": ["A robot whose jump height depends on how long you press", "Un robot cuya altura de salto depende de cuánto tiempo pulses"], "عنكبوت ينتقل فوراً بين الأرض والسقف": ["A spider that teleports instantly between floor and ceiling", "Una araña que se teletransporta al instante entre el suelo y el techo"], "طائرة تقلب اتجاهها مع كل نقرة، وأُضيفت في التحديث 2.2": ["A copter that flips direction with every tap, added in update 2.2", "Un helicóptero que cambia de dirección con cada toque, añadido en la actualización 2.2"], "وتتنوع العناصر داخل المراحل: منصات وكرات قفز بألوان مختلفة لكل منها تأثير، وبوابات تغيّر الجاذبية والسرعة والحجم (Mini)، ووضع الشخصيتين معاً (Dual)، وبوابات الانتقال الفوري، وأجسام متحركة. وتُصنَّف المراحل بحسب الصعوبة من Easy وNormal وHard وHarder وInsane وصولاً إلى Demon، وهي الأصعب وتنقسم بدورها إلى مستويات.": ["Levels also have varied elements: pads and jump orbs of different colors, each with its own effect, portals that change gravity, speed and size (Mini), a two-characters-at-once mode (Dual), teleport portals, and moving objects. Levels are rated by difficulty from Easy, Normal, Hard, Harder and Insane up to Demon, the hardest, which is itself divided into levels.", "Los niveles también tienen elementos variados: plataformas y orbes de salto de distintos colores, cada uno con su efecto, portales que cambian la gravedad, la velocidad y el tamaño (Mini), un modo de dos personajes a la vez (Dual), portales de teletransporte y objetos en movimiento. Los niveles se clasifican por dificultad: Easy, Normal, Hard, Harder, Insane y hasta Demon, el más difícil, que a su vez se divide en niveles."], "تضم اللعبة أكثر من 20 مرحلة رسمية تبدأ بـ Stereo Madness، وتمنحك النجوم والأوربس والماس والعملات السرية. تفتح بها أيقونات وألواناً وأثراً لشخصيتك، كما تفتح إنجازات ومحتوى إضافياً. ومنذ التحديث 2.2 صارت هناك مراحل يومية وأسبوعية ومهام وغيرها من الأحداث.": ["The game has more than 20 official levels, starting with Stereo Madness, and gives you stars, orbs, diamonds and secret coins. You use them to unlock icons, colors and trails for your character, as well as achievements and extra content. Since update 2.2 there are also daily and weekly levels, quests and other events.", "El juego tiene más de 20 niveles oficiales, empezando por Stereo Madness, y te da estrellas, orbes, diamantes y monedas secretas. Con ellos desbloqueas iconos, colores y estelas para tu personaje, además de logros y contenido extra. Desde la actualización 2.2 también hay niveles diarios y semanales, misiones y otros eventos."], "أهم ما يميّزها محرّر المراحل. يمكنك بناء مرحلتك بنفسك من الأساس مع إضافة الموسيقى والتأثيرات والمشغّلات (Triggers)، ثم ترفعها للإنترنت ليلعبها الآخرون ويقيّموها. وقد يختار RobTop بعض المراحل المميزة ويمنحها نجوماً. ولهذا تضم اللعبة ملايين المراحل التي صنعها لاعبون من حول العالم.": ["Its best feature is the level editor. You can build your own level from scratch, adding music, effects and Triggers, then upload it online for others to play and rate. RobTop may pick some standout levels and award them stars. That's why the game has millions of levels made by players around the world.", "Su mejor característica es el editor de niveles. Puedes construir tu propio nivel desde cero, añadiendo música, efectos y Triggers, y subirlo a internet para que otros lo jueguen y lo valoren. RobTop puede elegir algunos niveles destacados y otorgarles estrellas. Por eso el juego tiene millones de niveles creados por jugadores de todo el mundo."], "التحديثات:": ["Updates:", "Actualizaciones:"], "أضاف التحديث 2.0 (أغسطس 2015) وضع الروبوت وعملات المستخدمين والملفات الشخصية، وأضاف 2.1 (يناير 2017) وضع العنكبوت. أما التحديث 2.2 (ديسمبر 2023) فهو الأكبر منذ سنوات، وجلب وضع المنصات (Platformer) الذي تتحرك فيه يميناً ويساراً بحرية، ومرحلة Dash الجديدة، وعشرات المشغّلات الجديدة للمحرر، ثم تتابعت عليه تحديثات فرعية مثل 2.205 و2.207.": ["Update 2.0 (August 2015) added the Robot mode, user coins and profiles, and 2.1 (January 2017) added the Spider mode. Update 2.2 (December 2023) is the biggest in years: it brought the Platformer mode, where you move freely left and right, the new level Dash, and dozens of new editor Triggers, followed by minor updates such as 2.205 and 2.207.", "La actualización 2.0 (agosto de 2015) añadió el modo Robot, las monedas de usuario y los perfiles, y la 2.1 (enero de 2017) añadió el modo Araña. La actualización 2.2 (diciembre de 2023) es la mayor en años: trajo el modo Platformer, donde te mueves libremente a izquierda y derecha, el nivel nuevo Dash y decenas de Triggers nuevos para el editor, seguida de actualizaciones menores como la 2.205 y la 2.207."], "تتوفر اللعبة على Steam وiOS وAndroid بسعر مدفوع، وتوجد نسخة Geometry Dash Lite مجانية بإعلانات ومحتوى أقل. وصدرت منها أيضاً أجزاء جانبية: Meltdown وWorld وSubZero. تختلف الأسعار بين المتاجر، فراجع المتجر قبل الشراء.": ["The game is available on Steam, iOS and Android as a paid game, and there is a free Geometry Dash Lite with ads and less content. Spin-offs have also been released: Meltdown, World and SubZero. Prices vary between stores, so check the store before buying.", "El juego está disponible en Steam, iOS y Android como juego de pago, y existe una versión gratuita, Geometry Dash Lite, con anuncios y menos contenido. También han salido juegos derivados: Meltdown, World y SubZero. Los precios varían entre tiendas, así que revisa la tienda antes de comprar."], "موسيقى وإيقاع": ["Music and rhythm", "Música y ritmo"], "محرر مراحل": ["Level editor", "Editor de niveles"], "8 أوضاع لعب": ["8 game modes", "8 modos de juego"], "وضع المنصات 2.2": ["Platformer mode 2.2", "Modo Platformer 2.2"], "أيقونة لعبة Poppy Playtime": ["Poppy Playtime game icon", "Icono del juego Poppy Playtime"], "لعبة رعب وألغاز بمنظور الشخص الأول": ["First-person horror and puzzle game", "Juego de terror y puzles en primera persona"], "Poppy Playtime لعبة رعب ومغامرات تطوّرها وتنشرها شركة Mob Entertainment، وتُلعب بمنظور الشخص الأول. تدور القصة داخل مصنع ألعاب مهجور تابع لشركة Playtime Co.، اختفى موظفوه قبل سنوات، وتعود إليه بصفتك موظفاً سابقاً بعد أن تصلك رسالة غامضة تدعوك لاكتشاف ما حدث. هناك تتحول الألعاب التي كانت رمزاً للمرح إلى مخلوقات مرعبة تطاردك في ممرات المصنع.": ["Poppy Playtime is a horror and adventure game developed and published by Mob Entertainment, played in first person. The story takes place inside an abandoned toy factory belonging to Playtime Co., whose employees vanished years ago, and you return as a former employee after receiving a mysterious letter inviting you to find out what happened. There, the toys that once symbolized fun turn into terrifying creatures that chase you through the factory halls.", "Poppy Playtime es un juego de terror y aventuras desarrollado y publicado por Mob Entertainment, que se juega en primera persona. La historia transcurre en una fábrica de juguetes abandonada de Playtime Co., cuyos empleados desaparecieron hace años, y vuelves como exempleado tras recibir una carta misteriosa que te invita a descubrir qué pasó. Allí, los juguetes que antes simbolizaban la diversión se convierten en criaturas aterradoras que te persiguen por los pasillos de la fábrica."], "أسلوب اللعب يقوم على الاستكشاف وحلّ الألغاز والهروب من المطاردات، وليس على القتال. أداتك الأساسية هي GrabPack، حقيبة ظهر بيدين قابلتين للمدّ تسحب بها الأشياء البعيدة وتوصّل الكهرباء وتفتح الأبواب، ويُضاف إليها في الفصول التالية أنواع جديدة من الأيدي وقدرات إضافية. وتُروى القصة عبر الأشرطة المسجّلة والملاحظات المتناثرة في المصنع. ومن أشهر شخصياتها بوبي، وهاغي واغي، وماما ليغ ليغز، وكات ناب، وكيسي ميسي، والبروتوتايب.": ["Gameplay is about exploring, solving puzzles and escaping chases, not combat. Your main tool is the GrabPack, a backpack with two extendable hands that grab distant objects, conduct electricity and open doors, with new hand types and abilities added in later chapters. The story is told through recorded tapes and notes scattered around the factory. Its best-known characters include Poppy, Huggy Wuggy, Mommy Long Legs, CatNap, Kissy Missy and the Prototype.", "El juego consiste en explorar, resolver puzles y escapar de persecuciones, no en combatir. Tu herramienta principal es la GrabPack, una mochila con dos manos extensibles que agarran objetos lejanos, conducen electricidad y abren puertas, y en los capítulos siguientes se añaden nuevos tipos de manos y habilidades. La historia se cuenta mediante cintas grabadas y notas repartidas por la fábrica. Entre sus personajes más conocidos están Poppy, Huggy Wuggy, Mommy Long Legs, CatNap, Kissy Missy y el Prototype."], "الفصول حتى الآن:": ["Chapters so far:", "Capítulos hasta ahora:"], "A Tight Squeeze — فصل البداية ويُعرّفك بهاغي واغي، وهو مجاني على المنصات الرئيسية": ["A Tight Squeeze — the opening chapter, introduces Huggy Wuggy, and is free on the main platforms", "A Tight Squeeze — el capítulo inicial, presenta a Huggy Wuggy y es gratis en las plataformas principales"], "Fly in a Web — يقدّم ماما ليغ ليغز ومنطقة Game Station": ["Fly in a Web — introduces Mommy Long Legs and the Game Station area", "Fly in a Web — presenta a Mommy Long Legs y la zona Game Station"], "Deep Sleep — يقدّم كات ناب والـ Smiling Critters": ["Deep Sleep — introduces CatNap and the Smiling Critters", "Deep Sleep — presenta a CatNap y a los Smiling Critters"], "يناير 2024": ["January 2024", "Enero de 2024"], "Safe Haven — يتعمّق أكثر في أسرار المصنع": ["Safe Haven — digs deeper into the factory's secrets", "Safe Haven — profundiza en los secretos de la fábrica"], "يناير 2025": ["January 2025", "Enero de 2025"], "Broken Things — تواجه فيه البروتوتايب، العقل المدبّر وراء الأحداث": ["Broken Things — you face the Prototype, the mastermind behind the events", "Broken Things — te enfrentas al Prototype, la mente maestra detrás de los sucesos"], "فبراير 2026": ["February 2026", "Febrero de 2026"], "تتوفر اللعبة على الحاسوب عبر Steam وEpic Games Store، وعلى PlayStation وXbox وNintendo Switch والجوال. وصل الفصل الخامس إلى الحاسوب في 18 فبراير 2026، ثم إلى المنصات الأخرى في 27 مايو 2026. تختلف الفصول في السعر والمنصة، فراجع المتجر قبل الشراء.": ["The game is available on PC via Steam and the Epic Games Store, and on PlayStation, Xbox, Nintendo Switch and mobile. Chapter 5 reached PC on 18 February 2026, then other platforms on 27 May 2026. Price and platform vary by chapter, so check the store before buying.", "El juego está disponible en PC a través de Steam y la Epic Games Store, y en PlayStation, Xbox, Nintendo Switch y móvil. El capítulo 5 llegó a PC el 18 de febrero de 2026 y a las demás plataformas el 27 de mayo de 2026. El precio y la plataforma varían según el capítulo, así que revisa la tienda antes de comprar."], "رعب": ["Horror", "Terror"], "ألغاز": ["Puzzles", "Puzles"], "منظور الشخص الأول": ["First person", "Primera persona"], "5 فصول": ["5 chapters", "5 capítulos"], "لم يتم العثور على لعبة تطابق بحثك.": ["No game matches your search.", "Ningún juego coincide con tu búsqueda."], "شكراً لزيارتك!": ["Thanks for visiting!", "¡Gracias por tu visita!"], "ترقّب المزيد من المشاريع والتحديثات قريباً.": ["Look out for more projects and updates soon.", "Pronto habrá más proyectos y novedades."], "تحميل": ["Download", "Descargar"], "روابط رسمية من متجر Google Play، مرتبة لكل لعبة.": ["Official Google Play links, ordered for each game.", "Enlaces oficiales de Google Play, ordenados para cada juego."], "اللعبة": ["The game", "El juego"], "النسخة الكاملة": ["Full version", "Versión completa"], "— Geometry Dash (يفتح في نافذة جديدة)": ["— Geometry Dash (opens in a new window)", "— Geometry Dash (se abre en una ventana nueva)"], "الفصول الخمسة بالترتيب": ["The five chapters in order", "Los cinco capítulos en orden"], "— الفصل 1 (يفتح في نافذة جديدة)": ["— Chapter 1 (opens in a new window)", "— Capítulo 1 (se abre en una ventana nueva)"], "— الفصل 2 (يفتح في نافذة جديدة)": ["— Chapter 2 (opens in a new window)", "— Capítulo 2 (se abre en una ventana nueva)"], "— الفصل 3 (يفتح في نافذة جديدة)": ["— Chapter 3 (opens in a new window)", "— Capítulo 3 (se abre en una ventana nueva)"], "— الفصل 4 (يفتح في نافذة جديدة)": ["— Chapter 4 (opens in a new window)", "— Capítulo 4 (se abre en una ventana nueva)"], "— الفصل 5 (يفتح في نافذة جديدة)": ["— Chapter 5 (opens in a new window)", "— Capítulo 5 (se abre en una ventana nueva)"], "نصيحة أمان: حمّل الألعاب من المتاجر الرسمية فقط، فالملفات المعدّلة أو المنسوخة من مواقع غير رسمية قد تحتوي على برمجيات ضارة وتخالف حقوق أصحاب اللعبة. قد تختلف الأسعار وتوفّر كل فصل حسب جهازك وبلدك.": ["Safety tip: download games only from official stores. Modified or pirated files from unofficial sites may contain malware and violate the rights of the game's owners. Prices and availability of each chapter may vary by device and country.", "Consejo de seguridad: descarga los juegos solo de tiendas oficiales. Los archivos modificados o copiados de sitios no oficiales pueden contener malware y violar los derechos de los dueños del juego. Los precios y la disponibilidad de cada capítulo pueden variar según tu dispositivo y país."], "— جميع الحقوق محفوظة للمحتوى الأصلي.": ["— All rights reserved for the original content.", "— Todos los derechos reservados para el contenido original."], "إشعار حقوق الطبع والنشر وإخلاء المسؤولية": ["Copyright notice and disclaimer", "Aviso de derechos de autor y descargo de responsabilidad"], "المحتوى الأصلي:": ["Original content:", "Contenido original:"], "النصوص والتصميم والرسومات التي أنشأها Doey في هذا الموقع محفوظة لصاحبها. يُمنع نسخها أو إعادة نشرها أو تعديلها أو استخدامها تجارياً دون إذن مكتوب مسبق، مع مراعاة الاستثناءات التي يجيزها القانون كالاقتباس المحدود مع ذكر المصدر.": ["The text, design and artwork created by Doey on this site are reserved to their author. Copying, republishing, modifying or using them commercially without prior written permission is prohibited, subject to exceptions allowed by law, such as limited quotation with attribution.", "Los textos, el diseño y las ilustraciones creados por Doey en este sitio están reservados a su autor. Se prohíbe copiarlos, republicarlos, modificarlos o usarlos comercialmente sin permiso previo por escrito, salvo las excepciones que permita la ley, como la cita limitada con indicación de la fuente."], "أعمال الغير:": ["Third-party works:", "Obras de terceros:"], "أسماء الألعاب وشعاراتها وصورها وشخصياتها (ومنها Geometry Dash © RobTop Games AB، وPoppy Playtime © Mob Entertainment) هي ملك لأصحابها الأصليين، وتُعرض هنا لأغراض التعريف والتعليق فقط. تبقى كل الحقوق لهم.": ["Game names, logos, images and characters (including Geometry Dash © RobTop Games AB and Poppy Playtime © Mob Entertainment) belong to their original owners and are shown here for identification and commentary only. All rights remain with them.", "Los nombres, logotipos, imágenes y personajes de los juegos (incluidos Geometry Dash © RobTop Games AB y Poppy Playtime © Mob Entertainment) pertenecen a sus propietarios originales y se muestran aquí solo con fines de identificación y comentario. Todos los derechos quedan reservados para ellos."], "عدم الانتماء:": ["No affiliation:", "Sin afiliación:"], "هذا موقع شخصي غير ربحي، وليس رسمياً ولا تابعاً ولا مدعوماً من أي من الشركات المذكورة.": ["This is a personal, non-profit site. It is not official, affiliated with, or endorsed by any of the companies mentioned.", "Este es un sitio personal sin ánimo de lucro. No es oficial ni está afiliado ni respaldado por ninguna de las empresas mencionadas."], "وصف الألعاب:": ["Game descriptions:", "Descripciones de los juegos:"], "كُتب الوصف بصياغتي الخاصة اعتماداً على معلومات عامة، وقد تتغير تفاصيل الألعاب ومواعيدها ومنصاتها، فراجع المتاجر الرسمية للتأكد.": ["The descriptions are written in my own words from public information. Game details, dates and platforms may change, so check the official stores to be sure.", "Las descripciones están escritas con mis propias palabras a partir de información pública. Los detalles, fechas y plataformas de los juegos pueden cambiar, así que consulta las tiendas oficiales para confirmarlos."], "تعليقات الزوار:": ["Visitor comments:", "Comentarios de los visitantes:"], "كل تعليق يعبّر عن صاحبه وهو المسؤول عنه. أحتفظ بحق حذف أي تعليق مسيء أو مخالف أو منتهك لحقوق الغير دون إشعار.": ["Each comment expresses its author's views and they are responsible for it. I reserve the right to delete any offensive, infringing or rights-violating comment without notice.", "Cada comentario expresa la opinión de su autor, que es responsable de él. Me reservo el derecho de eliminar sin aviso cualquier comentario ofensivo, infractor o que vulnere derechos de terceros."], "طلبات الإزالة:": ["Removal requests:", "Solicitudes de retirada:"], "إن كنت صاحب حق وترى أن محتوى هنا يخالف حقوقك، راسلني عبر صفحتي على فيسبوك أو على ديسكورد (doey55_42625) وسأراجع الطلب وأتعامل معه سريعاً.": ["If you are a rights holder and believe content here infringes your rights, message me on my Facebook page or on Discord (doey55_42625) and I will review the request and handle it quickly.", "Si eres titular de derechos y crees que algún contenido de aquí infringe tus derechos, escríbeme en mi página de Facebook o en Discord (doey55_42625) y revisaré la solicitud y actuaré con rapidez."], "الروابط الخارجية:": ["External links:", "Enlaces externos:"], "لست مسؤولاً عن محتوى المواقع التي أرتبط بها أو سياساتها.": ["I am not responsible for the content or policies of the sites I link to.", "No soy responsable del contenido ni de las políticas de los sitios a los que enlazo."], "دخول المالك": ["Owner login", "Acceso del propietario"], "إغلاق": ["Close", "Cerrar"], "البريد الإلكتروني": ["Email", "Correo electrónico"], "كلمة المرور": ["Password", "Contraseña"], "دخول": ["Log in", "Entrar"], "عرض الرسمة": ["View drawing", "Ver dibujo"], "العودة للأعلى": ["Back to top", "Volver arriba"], "تعليق": ["comments", "comentarios"], "خروج المالك": ["Owner log out", "Cerrar sesión de propietario"], "حذف": ["Delete", "Eliminar"], "حذف تعليق": ["Delete comment by", "Eliminar comentario de"], "تعذّر تحميل التعليقات": ["Could not load comments", "No se pudieron cargar los comentarios"], "تعذّر النشر. جرّب اسماً آخر أو انتظر قليلاً (الحد 3 تعليقات في الدقيقة).": ["Could not post. Try another name or wait a moment (limit: 3 comments per minute).", "No se pudo publicar. Prueba otro nombre o espera un momento (límite: 3 comentarios por minuto)."], "بيانات الدخول غير صحيحة.": ["Incorrect login details.", "Datos de acceso incorrectos."], "تم نسخ اسم المستخدم ✓": ["Username copied ✓", "Usuario copiado ✓"], "تعذّر النسخ، اسم المستخدم:": ["Copy failed, username:", "No se pudo copiar, usuario:"], "تم نسخ رابط المنشور ✓": ["Post link copied ✓", "Enlace de la publicación copiado ✓"], "ما الجديد؟": ["What's new?", "¿Qué hay de nuevo?"], "تصويت التحديثات": ["Update poll", "Votación"], "التحديثات": ["Updates", "Actualizaciones"], "ما أُضيف وما تحسّن وما تغيّر في الموقع مع كل تحديث.": ["What was added, improved and changed on the site with every update.", "Lo que se añadió, mejoró y cambió en el sitio con cada actualización."], "شاركني القرار": ["Have your say", "Da tu opinión"], "تصويت للتحديثات القادمة للموقع": ["Vote for upcoming site updates", "Vota las próximas actualizaciones del sitio"], "اختر حتى 3 أفكار تريد أن أضيفها لاحقاً. الأكثر تصويتاً يُنفَّذ أولاً.": ["Pick up to 3 ideas you want me to add later. The most voted get built first.", "Elige hasta 3 ideas que quieras que añada después. Las más votadas se harán primero."], "سيعمل التصويت بعد ربط الموقع بالخدمة.": ["Voting will work once the site is connected to the service.", "La votación funcionará cuando el sitio esté conectado al servicio."], "أصواتك:": ["Your votes:", "Tus votos:"], "تم التصويت ✓": ["Voted ✓", "Votado ✓"], "صوّت": ["Vote", "Votar"], "أصوات": ["votes", "votos"], "وصلت للحد الأقصى (3 أصوات). ألغِ صوتاً لتختار غيره.": ["You reached the limit (3 votes). Remove a vote to choose another.", "Alcanzaste el límite (3 votos). Quita un voto para elegir otro."], "تعذّر تسجيل صوتك. حاول مرة أخرى.": ["Could not record your vote. Please try again.", "No se pudo registrar tu voto. Inténtalo de nuevo."], "القائمة": ["Menu", "Menú"]};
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
window.DOEY_CHANGELOG = [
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
