// ───────── ПРОСТОТО ПРИЛОЖЕНИЕ: Начало · Уроци · Упражнения · Помощ ─────────
// Всеки урок има страница „Учителят обяснява“: какво научихме простичко, капаните, граматиката, листове като в учебника, думите и тест.
const NOTES = {
  0: { s: "Първите думи: поздрави, учтиви фрази, дни, месеци, цветове. Целта е да можеш да кажеш „здравей“, „благодаря“ и „извинете“ без да мислиш.", rule: "Немските съществителни се пишат винаги с <b>главна</b> буква: der Tag, die Woche.", pain: ["<b>Sie</b> (с главна) = Вие учтиво; <b>sie</b> = тя/те.", "Дните и месеците са от мъжки род: <i>der Montag, der Mai</i>."] },
  1: { s: "Как да се представиш: име, откъде си, какво работиш. Научихме звуците на немския и първите глаголи: <i>ich heiße, ich komme aus, ich bin</i>.", rule: "Глаголът се променя според човека: ich komm<b>e</b>, du komm<b>st</b>, er komm<b>t</b>.", pain: ["<b>ei</b> се чете „ай“ (mein), <b>ie</b> се чете „и“ (Sie).", "<b>Sie</b> (учтиво) има същата форма като „те“: Sie komm<b>en</b>."] },
  2: { s: "Числа, езици и глаголът <b>haben</b> (имам). Започнахме да питаме и отговаряме с „колко струва?“, „какъв език говориш?“.", rule: "В съобщително изречение <b>глаголът е винаги на 2-ро място</b>.", pain: ["21 = einundzwanzig — първо единиците, после десетиците.", "du <b>hast</b>, er <b>hat</b> (не „habt“)."] },
  3: { s: "Семейство и хобита. Как казваш „моят баща“, „нейната сестра“ (mein, dein, sein, ihr) и как сравняваш: <i>gern – lieber – am liebsten</i>.", rule: "<b>sein</b> = неговият, <b>ihr</b> = нейният/техният — зависи от <b>притежателя</b>.", pain: ["ihr = „нейният“, но и „вие“ — гледай контекста."] },
  4: { s: "Офисът: предмети с <b>der/die/das</b>, „това не е …“ с <b>kein</b>, и модалните глаголи (können, müssen, möchten).", rule: "Модален глагол на 2-ро място, другият глагол — <b>в края</b>: Ich <b>kann</b> gut <b>schwimmen</b>.", pain: ["kein = „никакъв“ — пред съществително с ein. nicht — за всичко друго.", "ich kann = er kann (без -t)."] },
  5: { s: "Свободното време: хобита, дни, „обичам да …“ (gern). Свързваме изречения с <b>und, aber, denn</b> и <b>weil</b>.", rule: "След <b>weil</b> глаголът отива <b>в края</b>; след <b>denn</b> — не.", pain: ["Ich spiele <b>gern</b> Tennis = обичам да играя (gern е след глагола)."] },
  6: { s: "Голямата стъпка: <b>Akkusativ</b> — кого/какво? Само мъжкият род се променя: der → <b>den</b>, ein → <b>einen</b>. Плюс предлози за място.", rule: "Ich sehe <b>den</b> Mann (кого?). Die Frau и das Kind не се променят.", pain: ["„Es gibt“ винаги иска Akkusativ: Es gibt <b>einen</b> Park."] },
  7: { s: "В хотела: стаята, формулярът, оплакване (Die Dusche ist kaputt!). Упражнихме Akkusativ в таблица и окончанията на прилагателните.", rule: "Das Zimmer hat <b>einen</b> Fernseher (der → einen).", pain: ["Прилагателно след глагола — без окончание: Das Zimmer ist <b>groß</b>."] },
  8: { s: "Градът и часовете. <b>Разделимите глаголи</b>: представката отива в края — Ich <b>stehe</b> um 7 Uhr <b>auf</b>.", rule: "auf|stehen → Ich stehe … <b>auf</b>. С модален глагол — цял в края: Ich muss früh <b>aufstehen</b>.", pain: ["ver-, be-, er- не се отделят: Ich <b>verstehe</b> dich."] },
  9: { s: "Силни глаголи, които сменят гласната (du <b>sprichst</b>, er <b>fährt</b>), Akkusativ с местоимения (mich, dich, ihn) и цветове.", rule: "Смяната е само при <b>du</b> и <b>er/sie/es</b>: ich fahre, du f<b>ä</b>hrst, er f<b>ä</b>hrt.", pain: ["Ich sehe <b>ihn</b> (него) — не „er“."] },
  10: { s: "Музеят и писмото: части на деня, посоки (im Norden), „най-известният“, kein + Akkusativ (Ich brauche <b>keinen</b> …).", rule: "am Morgen / am Abend, но <b>in der Nacht</b>.", pain: ["morgens = всяка сутрин (с малка буква)."] },
  11: { s: "Закуска: храни, <b>mögen</b> (харесвам), <b>ich hätte gern</b> (бих искал), кога: <b>um</b> 8 Uhr, <b>am</b> Montag, <b>im</b> Mai.", rule: "um + час · am + ден · im + месец.", pain: ["„Ich hätte gern …“ е най-учтивият начин да поръчаш."] },
  12: { s: "Кухнята и пазарът: опаковки (eine Flasche, eine Dose), колко често (oft, manchmal), рецепта и <b>повелителното наклонение</b>.", rule: "Imperativ: <b>Komm!</b> (du) · <b>Kommt!</b> (ihr) · <b>Kommen Sie!</b>", pain: ["du sprichst → <b>Sprich!</b> (смяната на гласната остава), но du fährst → <b>Fahr!</b> (умлаутът изчезва)."] },
  13: { s: "Ресторантът и <b>Dativ</b> — „на кого?“. Плюс минало на sein и haben: <b>war</b> и <b>hatte</b>.", rule: "Dativ: der/das → <b>dem</b>, die → <b>der</b>, мн.ч. → <b>den …-n</b>. Местоимения: mir, dir, ihm, ihr.", pain: ["Das schmeckt <b>mir</b> — „на мен ми“ = Dativ.", "За минало на sein/haben в разговор: <b>war</b>, <b>hatte</b> (не „ist gewesen“)."] },
  14: { s: "Денят ми: часът (<b>halb drei</b> = 2:30!), разделими глаголи и <b>Perfekt</b> — как разказваш какво си правил: <i>Ich habe gefrühstückt. Ich bin gefahren.</i>", rule: "Perfekt = <b>haben/sein</b> (2-ро място) + <b>Partizip II</b> (в края). sein = движение или промяна, иначе haben.", pain: ["halb drei = половината <b>към</b> три = 2:30.", "Ich <b>bin</b> gefahren (движение), но Ich <b>habe</b> gegessen.", "anrufen + Akk: Ich rufe <b>dich</b> an (не dir)."] },
  15: { s: "Трите времена: Präsens (сега), Präteritum (писмено минало: ging, kaufte) и Perfekt (говоримо минало). Плюс компютърът и „лошият ден“.", rule: "В разговор: sein/haben → <b>war/hatte</b>, всичко друго → <b>Perfekt</b>.", pain: ["ich ging = er ging (ich и er са еднакви в Präteritum)."] },
  16: { s: "Ремонт и уговорка по телефона, противоположности (aufmachen ≠ zumachen), <b>dürfen</b> (позволено) и смесените глаголи (bringen – brachte – gebracht).", rule: "Darf ich …? = учтива молба. nicht dürfen = забранено.", pain: ["Смесените глаголи сменят корена, но имат -te/-t като слабите: denken → dachte → gedacht."] },
  17: { s: "Времето и сезоните (<b>es</b> regnet, <b>es</b> ist kalt), denn, накъде пътуваш (nach / in die / an die / auf), багажът, lassen и Dativ-глаголите.", rule: "Времето винаги с <b>es</b>. Накъде: <b>nach</b> Italien, <b>in die</b> Schweiz, <b>an die</b> Nordsee, <b>auf</b> eine Insel.", pain: ["Heute <b>regnet es</b> — es минава след глагола.", "Die Hose gefällt <b>mir</b> — подлогът е дрехата!"] },
  18: { s: "Как си? (Wie geht es <b>dir/Ihnen</b>?), в магазина (<b>dieser</b>, размер, цветове), транспортът и разказ за пътуване: <i>Ich bin <b>mit dem</b> Zug gefahren.</i>", rule: "<b>mit</b> винаги + Dativ: mit <b>dem</b> Zug, mit <b>der</b> Bahn. dieser има окончанията на der.", pain: ["Пеша = <b>zu Fuß</b> (без mit).", "Ich hätte gern <b>diese</b> Bluse."] },
  19: { s: "Пари и пътуване (Geld ausgeben, es lohnt sich), качване и слизане (<b>ein</b>steigen <b>in</b> + Akk, <b>aus</b>steigen <b>aus</b> + Dat), <b>сравнение</b> (teurer als) и <b>sondern</b>.", rule: "teurer <b>als</b> (различно) · so teuer <b>wie</b> (еднакво) · <b>am</b> teuersten.", pain: ["„по-скъп <b>от</b>“ = teurer <b>als</b> (не „von“).", "<b>sondern</b> само след nicht/kein: nicht X, sondern Y.", "teuer → teu<b>rer</b> (e изпада)."] },
};
// към кой урок са старите листове
Object.assign({}, ...[["c6a", 14], ["c6b", 14], ["c7", 14], ["c8", 14], ["c9", 14], ["a19", 14], ["c12", 15], ["c13", 14], ["a23", 15], ["c10", 15], ["genperf", 15], ["genpraet", 15], ["genpraes", 15], ["gentrans", 15], ["wetter17", 17], ["wohin17", 17], ["dativ17", 17], ["denn17", 17]]
  .map(([id, l]) => { const w = WS.find((x) => x.id === id); if (w && !w.lesson) w.lesson = l; return {}; }));
const lessonWS = (id) => WS.filter((w) => w.lesson === id);
const pctOf = (k) => { const v = exstat()[k]; return v && v[1] ? Math.round((v[0] / v[1]) * 100) : null; };
const badge = (p) => (p == null ? "" : `<em class="gx-p ${p >= 80 ? "ok" : p >= 60 ? "mid" : "bad"}">${p}%</em>`);

// ═════ НАЧАЛО ═════
function renderStart() {
  const last = [...LESSONS].reverse().find((l) => ITEMS.some((i) => inLesson(i, l.id))), P = typeof dailyPlan === "function" ? dailyPlan() : { due: [], unsure: [], learned: 0 };
  const n = P.due.length + P.unsure.length;
  view.innerHTML = `<div class="gx">
    <h1 class="gx-h1">Здравей! 👋</h1>
    <p class="gx-sub">Какво ще правим днес?</p>
    <button class="gx-big" id="sgo"><span class="gx-ic">▶</span><span><b>${P.learned ? "Продължи да учиш" : "Започни от първия урок"}</b><small>${P.learned ? `${n ? n + " думи чакат повторение · " : ""}приложението само избира какво ти трябва` : "думи, после малко граматика и упражнения"}</small></span></button>
    ${last ? `<button class="gx-card gx-last" data-lesson="${last.id}"><span class="gx-num">${last.id}</span><span><small>Последният урок · ${esc(last.date || "")}</small><b>${esc(last.title)}</b><span class="gx-note">${NOTES[last.id] ? NOTES[last.id].s.replace(/<[^>]+>/g, "").slice(0, 140) + "…" : ""}</span></span><span class="gx-arr">→</span></button>` : ""}
    <div class="gx-tiles">
      <button class="gx-tile" data-go="lessons"><span>📚</span><b>Уроци</b><small>какво сме учили и обяснено просто</small></button>
      <button class="gx-tile" data-go="practice"><span>✍️</span><b>Упражнения</b><small>листове като в учебника</small></button>
      <button class="gx-tile" data-go="help"><span>📖</span><b>Помощ</b><small>речник, таблици, правила</small></button>
    </div>
    ${typeof hwHTML === "function" ? hwHTML() : ""}
    <p class="gx-foot">🔥 ${streak()} ${streak() === 1 ? "ден" : "дни"} поред · <button class="link" data-go="fort">моят напредък</button></p>
  </div>`;
  if (typeof bindHW === "function") bindHW();
  $("#sgo").onclick = () => (P.learned ? startDaily() : openLesson(1));
  view.onclick = (e) => { const g = e.target.closest("[data-go]"); if (g) return go(g.dataset.go); const l = e.target.closest("[data-lesson]"); if (l) openLesson(+l.dataset.lesson); };
  keyHandler = (e) => { if (e.key === "Enter") { e.preventDefault(); $("#sgo").click(); } };
}

// ═════ УРОЦИ ═════
function renderLessons() {
  if (curLesson != null) return renderLesson(curLesson);
  const rows = [...LESSONS].reverse().filter((l) => ITEMS.some((i) => inLesson(i, l.id)));
  view.innerHTML = `<div class="gx"><h1 class="gx-h1">Уроци</h1><p class="gx-sub">Всеки урок: какво научихме, обяснено просто, упражнения и думите.</p>
    <div class="gx-list">${rows.map((l) => { const w = ITEMS.filter((i) => inLesson(i, l.id)), seen = w.filter((i) => MEM.get(i.id)).length, p = w.length ? Math.round((seen / w.length) * 100) : 0;
      return `<button class="gx-row" data-lesson="${l.id}"><span class="gx-num">${l.id === 0 ? "★" : l.id}</span><span class="gx-rt"><b>${esc(l.id === 0 ? "Основи" : l.title.split(/[:·,(]/)[0])}</b><small>${esc(l.date || "")}${l.date ? " · " : ""}${esc(l.title)}</small></span><span class="gx-ring" style="--p:${p}" title="${p}% от думите видени"><i>${p}%</i></span></button>`; }).join("")}</div></div>`;
  view.onclick = (e) => { const l = e.target.closest("[data-lesson]"); if (l) openLesson(+l.dataset.lesson); };
}
let curLesson = null;
function openLesson(id) { curLesson = id; if (S.tab !== "lessons") { S.tab = "lessons"; store.set("tab", "lessons"); renderNav(); } renderLesson(id); window.scrollTo(0, 0); }
function renderLesson(id) {
  const L = LESSONS.find((l) => l.id === id), U = unitOf(id), N = NOTES[id] || {}, words = ITEMS.filter((i) => inLesson(i, id));
  const gs = (U ? U.g : []).map((g) => GRAMMAR.find((x) => x.id === g)).filter(Boolean), wsL = lessonWS(id);
  const exs = (U ? U.ex : []).map(exByK).filter(Boolean).filter((t) => !t.wsid);
  const known = words.filter((i) => MEM.get(i.id)).length;
  view.innerHTML = `<div class="gx gx-lesson">
    <button class="link gx-back" id="lback">← Всички уроци</button>
    <div class="gx-lh"><span class="gx-num big">${id === 0 ? "★" : id}</span><div><small>${esc(L.date || "Основи")}</small><h1 class="gx-h1">${esc(L.title)}</h1></div></div>
    <section class="gx-teacher"><div class="gx-tavatar">👩‍🏫</div><div><b>Учителката обяснява</b>
      <p>${N.s || "В този урок научихме думите и изразите по темата. Разгледай граматиката отдолу и попълни листовете."}</p>
      ${N.rule ? `<p class="gx-rule">🔑 <b>Най-важното:</b> ${N.rule}</p>` : ""}
      ${N.pain && N.pain.length ? `<div class="gx-pain"><b>⚠️ Тук всички грешат:</b><ul>${N.pain.map((p) => `<li>${p}</li>`).join("")}</ul></div>` : ""}</div></section>
    <div class="gx-steps">
      <button class="gx-step" data-act="learn"><span>1</span><b>Научи думите</b><small>${known} от ${words.length} видени</small></button>
      <button class="gx-step" data-act="gram"><span>2</span><b>Разбери граматиката</b><small>${gs.length} ${gs.length === 1 ? "тема" : "теми"}</small></button>
      <button class="gx-step" data-act="ws"><span>3</span><b>Попълни листовете</b><small>${wsL.length} като в учебника</small></button>
      <button class="gx-step" data-act="test"><span>4</span><b>Провери се</b><small>тест на урока</small></button>
    </div>
    ${gs.length ? `<h2 class="gx-h2" id="lgram">📐 Граматиката от урока</h2>${gs.map((g) => `<details class="gx-g"><summary>${g.icon} ${esc(g.title)} ${gMastery ? gMastery(g.id) : ""}</summary><div class="gbody gx-gbody">${g.html}</div>
      <div class="gx-gex">${(G2EX[g.id] || []).filter((k) => !String(k).startsWith("ws:")).map(exByK).filter(Boolean).slice(0, 4).map((t) => `<button class="btn" data-ex="${t.k}">${t.ic} ${esc(t.t)}</button>`).join("")}${WS.filter((w) => w.topic === g.id).slice(0, 4).map((w) => `<button class="btn" data-ws="${w.id}">📝 ${esc(w.src)} · ${esc(w.title)}</button>`).join("")}</div></details>`).join("")}` : ""}
    <h2 class="gx-h2" id="lws">📝 Упражнения като в учебника</h2>
    ${wsL.length ? `<div class="gx-list">${wsL.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">${esc(w.src)}</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.instr)}${w.gen ? " · всеки път нови изречения" : ""}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}</div>` : `<p class="muted">За този урок няма лист от учебника — виж упражненията отдолу.</p>`}
    ${exs.length ? `<h2 class="gx-h2">🏋️ Още упражнения от урока</h2><div class="gx-chips">${exs.map((t) => `<button class="gx-chip" data-ex="${t.k}">${t.ic} ${esc(t.t)}${badge(pctOf(t.k))}</button>`).join("")}</div>` : ""}
    <h2 class="gx-h2">📖 Думите от урока (${words.length})</h2>
    <div class="gx-words">${words.slice(0, 40).map((it) => `<button class="gx-w" data-open="${esc(it.id)}">${emojiOf(it) || ""}<span>${deHTML(it)}</span><small>${esc(firstBg(it.bg))}</small></button>`).join("")}</div>
    ${words.length > 40 ? `<button class="btn" id="lall">Покажи всички ${words.length} думи</button>` : ""}
  </div>`;
  $("#lback").onclick = () => { curLesson = null; renderLessons(); window.scrollTo(0, 0); };
  $("#lall") && ($("#lall").onclick = () => { $(".gx-words").innerHTML = words.map((it) => `<button class="gx-w" data-open="${esc(it.id)}">${emojiOf(it) || ""}<span>${deHTML(it)}</span><small>${esc(firstBg(it.bg))}</small></button>`).join(""); $("#lall").remove(); });
  view.onclick = (e) => {
    const a = e.target.closest("[data-act]");
    if (a) { const k = a.dataset.act; if (k === "learn") return runStep(id, "learn"); if (k === "test") return runStep(id, "test"); const t = document.getElementById(k === "gram" ? "lgram" : "lws"); if (t) { t.scrollIntoView({ behavior: "smooth" }); if (k === "gram") t.nextElementSibling?.setAttribute("open", ""); } return; }
    const w = e.target.closest("[data-ws]"); if (w) return startWS(w.dataset.ws, { back: () => openLesson(id) });
    const x = e.target.closest("[data-ex]"); if (x) return startEx(x.dataset.ex, { tab: "lessons", back: () => openLesson(id) });
    const sp = e.target.closest(".gx-gbody .spk"); if (sp) speak(sp.textContent.replace(/\(.*?\)/g, "").replace(/[Ѐ-ӿ]+/g, "").replace(/[→=+−]/g, ","));
  };
  view.querySelectorAll(".gx-gbody table.g td, .gx-gbody i").forEach((el) => { if (/[a-zäöüß]{2}/i.test(el.textContent.replace(/[Ѐ-ӿ]+/g, ""))) el.classList.add("spk"); });
  keyHandler = (e) => { if (e.key === "Escape") $("#lback").click(); };
}

// ═════ УПРАЖНЕНИЯ ═════
const PCAT = [
  ["⏮️", "Минало време (Perfekt, Präteritum)", ["perfekt", "perfektbildung", "zeiten", "praeteritum", "warhatte"]],
  ["🎁", "Падежи: Akkusativ и Dativ", ["akk", "akkpron", "dativ", "michmir", "faelle", "dieser", "possakk"]],
  ["🧳", "Предлози и места (накъде? къде? кога?)", ["wohin", "praep", "praepakk", "where", "wann", "uhrzeit"]],
  ["⚙️", "Глаголи: спрежение, модални, повелително", ["verbs", "stark", "modal", "imperativ", "lassen", "trennbar", "praefix"]],
  ["🔗", "Свързване на изречения и словоред", ["konnektoren", "denn", "conj", "sentence", "neg", "umzu"]],
  ["📊", "Членове, мн.ч., сравнение", ["articles", "kein", "komposita", "komparativ", "compare", "adjend", "farben"]],
  ["🌦️", "Думи по теми (времето, компютър, ден)", ["wetter", "computer", "alltag", "tageszeit", "einkauf", "hotel"]],
];
let pracMode = "topic";
function renderPractice() {
  const seenWS = new Set(), seenEx = new Set();
  const blocks = PCAT.map(([ic, name, topics]) => {
    const ws = WS.filter((w) => topics.includes(w.topic) && !seenWS.has(w.id)); ws.forEach((w) => seenWS.add(w.id));
    const ex = [...new Set(topics.flatMap((t) => G2EX[t] || []))].map(exByK).filter((t) => t && !t.wsid && !seenEx.has(t.k)); ex.forEach((t) => seenEx.add(t.k));
    return { ic, name, ws, ex };
  }).filter((b) => b.ws.length || b.ex.length);
  const byLesson = [...LESSONS].reverse().filter((l) => lessonWS(l.id).length || (unitOf(l.id) && unitOf(l.id).ex.length));
  view.innerHTML = `<div class="gx"><h1 class="gx-h1">Упражнения</h1><p class="gx-sub">Избери тема. 📝 = лист като в учебника (пишеш всички отговори, после „Провери“). 🏋️ = бързи задачи една по една.</p>
    <div class="gx-seg"><button data-m="topic" class="${pracMode === "topic" ? "on" : ""}">По теми</button><button data-m="lesson" class="${pracMode === "lesson" ? "on" : ""}">По уроци</button><button data-m="exam">Изпити</button></div>
    ${pracMode === "topic" ? blocks.map((b) => `<details class="gx-cat" ${b.name.startsWith("Минало") ? "open" : ""}><summary><span>${b.ic}</span><b>${esc(b.name)}</b><small>${b.ws.length + b.ex.length}</small></summary>
        <div class="gx-list">${b.ws.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">📝</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.src)} · ${esc(w.instr)}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}
        ${b.ex.map((t) => `<button class="gx-row" data-ex="${t.k}"><span class="gx-src">🏋️</span><span class="gx-rt"><b>${esc(t.t)}</b><small>${esc(t.d || "")}</small></span>${badge(pctOf(t.k))}</button>`).join("")}</div></details>`).join("")
      : pracMode === "lesson" ? byLesson.map((l) => { const U = unitOf(l.id), ws = lessonWS(l.id), ex = (U ? U.ex : []).map(exByK).filter((t) => t && !t.wsid);
        return `<details class="gx-cat"><summary><span class="gx-num sm">${l.id}</span><b>${esc(l.title)}</b><small>${ws.length + ex.length}</small></summary><div class="gx-list">${ws.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">📝</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.src)}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}${ex.map((t) => `<button class="gx-row" data-ex="${t.k}"><span class="gx-src">🏋️</span><span class="gx-rt"><b>${esc(t.t)}</b></span>${badge(pctOf(t.k))}</button>`).join("")}</div></details>`; }).join("")
      : `<div class="gx-list">${EXAMS.map((E) => `<button class="gx-row" data-exam="${E.k}"><span class="gx-src">${E.ic}</span><span class="gx-rt"><b>${esc(E.t)}</b><small>${esc(E.d)}</small></span></button>`).join("")}</div>`}
  </div>`;
  view.onclick = (e) => {
    const m = e.target.closest("[data-m]"); if (m) { pracMode = m.dataset.m; return renderPractice(); }
    const w = e.target.closest("[data-ws]"); if (w) return startWS(w.dataset.ws, { back: () => go("practice") });
    const x = e.target.closest("[data-ex]"); if (x) return startEx(x.dataset.ex, { tab: "practice", back: () => go("practice") });
    const ex = e.target.closest("[data-exam]"); if (ex) return startExam(ex.dataset.exam);
  };
}

// ═════ ПОМОЩ ═════
function renderHelp() {
  view.innerHTML = `<div class="gx"><h1 class="gx-h1">Помощ</h1><p class="gx-sub">Тук намираш всичко, когато не си сигурен.</p>
    <button class="gx-big gx-search" id="hsearch"><span class="gx-ic">⌕</span><span><b>Търси</b><small>дума, правило или упражнение — напр. „Dativ“, „halb“, „Tisch“</small></span></button>
    <div class="gx-tiles">
      <button class="gx-tile" data-go="dict"><span>📖</span><b>Речник</b><small>всички думи с картинки и звук</small></button>
      <button class="gx-tile" data-go="tabellen"><span>▦</span><b>Таблици</b><small>членове, падежи, глаголи — А1 и А2</small></button>
      <button class="gx-tile" data-go="grammar"><span>§</span><b>Правила</b><small>всички граматични теми</small></button>
    </div>
    <h2 class="gx-h2">Още</h2>
    <div class="gx-list">
      <button class="gx-row" data-go="fort"><span class="gx-src">↗</span><span class="gx-rt"><b>Моят напредък</b><small>колко думи знам, къде греша</small></span></button>
      <button class="gx-row" data-go="games"><span class="gx-src">🎮</span><span class="gx-rt"><b>Игри</b><small>мемори, светкавица, der/die/das, бесеница</small></span></button>
      <button class="gx-row" data-go="cards"><span class="gx-src">🃏</span><span class="gx-rt"><b>Карти</b><small>бързо прелистване на думи</small></span></button>
      <button class="gx-row" data-go="basics"><span class="gx-src">🔤</span><span class="gx-rt"><b>Основи</b><small>азбука, звуци, числа</small></span></button>
      <button class="gx-row" data-more><span class="gx-src">⚙</span><span class="gx-rt"><b>Настройки</b><small>тема, транскрипция, звук</small></span></button>
    </div></div>`;
  $("#hsearch").onclick = () => openSearch();
  view.onclick = (e) => { const g = e.target.closest("[data-go]"); if (g) return go(g.dataset.go); if (e.target.closest("[data-more]")) openMore(); };
}
UNIT_MAP[19] = { g: ["komparativ", "konnektoren", "wohin"], ex: ["ws-k6komp", "ws-k6konn", "ws-k6c2", "ws-k6part1", "wohin", "womit"] };
G2EX.komparativ = ["ws-k6komp", "ws-k6part1"]; G2EX.konnektoren = ["ws-k6konn", "ws-k6c2", "denn"];
UNITS.forEach((U) => { U.g = ((UNIT_MAP[U.id] || {}).g || []).filter((id) => GRAMMAR.some((x) => x.id === id)); U.ex = ((UNIT_MAP[U.id] || {}).ex || []).filter(exByK); });
// звук за отговорите от листовете (статичните изцяло, генерираните — голяма извадка)
function exWSTexts() { const out = new Set(); WS.forEach((W) => { const runs = W.gen ? 25 : 1; for (let r = 0; r < runs; r++) (W.gen ? W.gen() : W.items).forEach(([, a]) => { if (a.split(" ").length > 2) out.add(a); }); }); return [...out]; }
