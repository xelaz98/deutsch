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
    <button class="gx-card" data-endless="1"><span class="gx-num">♾️</span><span><b>Безкраен тест</b><small>всичко научено досега — думи, граматика, листове, смесено</small></span><span class="gx-arr">→</span></button>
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
  view.onclick = (e) => { if (e.target.closest("[data-endless]")) return startEndless(); const g = e.target.closest("[data-go]"); if (g) return go(g.dataset.go); const l = e.target.closest("[data-lesson]"); if (l) openLesson(+l.dataset.lesson); };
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
    <button class="gx-big gx-endless" data-act="endless"><span class="gx-ic">♾️</span><span><b>Безкраен тест по урока</b><small>думи, граматика и листове — смесено, докато спреш</small></span></button>
    ${gs.length ? `<h2 class="gx-h2" id="lgram">📐 Граматиката от урока</h2>${gs.map((g) => `<details class="gx-g"><summary>${g.icon} ${esc(g.title)} ${gMastery ? gMastery(g.id) : ""}</summary><div class="gbody gx-gbody">${g.html}</div>
      <div class="gx-gex">${(G2EX[g.id] || []).filter((k) => !String(k).startsWith("ws:")).map(exByK).filter(Boolean).slice(0, 4).map((t) => `<button class="btn" data-ex="${t.k}">${t.ic} ${esc(t.t)}</button>`).join("")}${WS.filter((w) => w.topic === g.id).slice(0, 4).map((w) => `<button class="btn" data-ws="${w.id}">📝 ${esc(w.src)} · ${esc(w.title)}</button>`).join("")}</div></details>`).join("")}` : ""}
    <h2 class="gx-h2" id="lws">📝 Упражнения като в учебника</h2>
    ${wsL.length ? `<div class="gx-list">${wsL.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">${esc(w.src)}</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.instr)}${w.gen ? " · всеки път нови изречения" : ""}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}</div>` : `<p class="muted">За този урок няма лист от учебника — виж упражненията отдолу.</p>`}
    ${exs.length ? `<h2 class="gx-h2">🏋️ Още упражнения от урока</h2><div class="gx-chips">${exs.map((t) => `<button class="gx-chip" data-ex="${t.k}">${t.ic} ${esc(t.t)}${badge(pctOf(t.k))}</button>`).join("")}</div>` : ""}
    ${lessonVerbItems(id).length ? `<h2 class="gx-h2">📒 Kleines Wörterbuch der Verben <small class="muted">(глаголите от урока)</small></h2><div class="tbscroll">${verbDictHTML(lessonVerbItems(id))}</div>` : ""}
    <h2 class="gx-h2">📖 Думите от урока (${words.length})</h2>
    <div class="gx-words">${words.slice(0, 40).map((it) => `<button class="gx-w" data-open="${esc(it.id)}">${emojiOf(it) || ""}<span>${deHTML(it)}</span><small>${esc(firstBg(it.bg))}</small></button>`).join("")}</div>
    ${words.length > 40 ? `<button class="btn" id="lall">Покажи всички ${words.length} думи</button>` : ""}
  </div>`;
  $("#lback").onclick = () => { curLesson = null; renderLessons(); window.scrollTo(0, 0); };
  $("#lall") && ($("#lall").onclick = () => { $(".gx-words").innerHTML = words.map((it) => `<button class="gx-w" data-open="${esc(it.id)}">${emojiOf(it) || ""}<span>${deHTML(it)}</span><small>${esc(firstBg(it.bg))}</small></button>`).join(""); $("#lall").remove(); });
  view.onclick = (e) => {
    const a = e.target.closest("[data-act]");
    if (a) { const k = a.dataset.act; if (k === "learn") return runStep(id, "learn"); if (k === "test") return runStep(id, "test"); if (k === "endless") return startEndless(id); const t = document.getElementById(k === "gram" ? "lgram" : "lws"); if (t) { t.scrollIntoView({ behavior: "smooth" }); if (k === "gram") t.nextElementSibling?.setAttribute("open", ""); } return; }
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
    <button class="gx-big gx-endless" data-endless="1"><span class="gx-ic">♾️</span><span><b>Безкраен тест</b><small>смесено от всички научени уроци, докато спреш</small></span></button>
    <div class="gx-seg"><button data-m="topic" class="${pracMode === "topic" ? "on" : ""}">По теми</button><button data-m="lesson" class="${pracMode === "lesson" ? "on" : ""}">По уроци</button><button data-m="exam">Изпити</button></div>
    ${pracMode === "topic" ? blocks.map((b) => `<details class="gx-cat" ${b.name.startsWith("Минало") ? "open" : ""}><summary><span>${b.ic}</span><b>${esc(b.name)}</b><small>${b.ws.length + b.ex.length}</small></summary>
        <div class="gx-list">${b.ws.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">📝</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.src)} · ${esc(w.instr)}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}
        ${b.ex.map((t) => `<button class="gx-row" data-ex="${t.k}"><span class="gx-src">🏋️</span><span class="gx-rt"><b>${esc(t.t)}</b><small>${esc(t.d || "")}</small></span>${badge(pctOf(t.k))}</button>`).join("")}</div></details>`).join("")
      : pracMode === "lesson" ? byLesson.map((l) => { const U = unitOf(l.id), ws = lessonWS(l.id), ex = (U ? U.ex : []).map(exByK).filter((t) => t && !t.wsid);
        return `<details class="gx-cat"><summary><span class="gx-num sm">${l.id}</span><b>${esc(l.title)}</b><small>${ws.length + ex.length}</small></summary><div class="gx-list">${ws.map((w) => `<button class="gx-row" data-ws="${w.id}"><span class="gx-src">📝</span><span class="gx-rt"><b>${esc(w.title)}</b><small>${esc(w.src)}</small></span>${badge(pctOf("ws:" + w.id))}</button>`).join("")}${ex.map((t) => `<button class="gx-row" data-ex="${t.k}"><span class="gx-src">🏋️</span><span class="gx-rt"><b>${esc(t.t)}</b></span>${badge(pctOf(t.k))}</button>`).join("")}</div></details>`; }).join("")
      : `<div class="gx-list">${EXAMS.map((E) => `<button class="gx-row" data-exam="${E.k}"><span class="gx-src">${E.ic}</span><span class="gx-rt"><b>${esc(E.t)}</b><small>${esc(E.d)}</small></span></button>`).join("")}</div>`}
  </div>`;
  view.onclick = (e) => {
    if (e.target.closest("[data-endless]")) return startEndless();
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

// ───────── урок 20 + ГЛАГОЛЕН РЕЧНИК (като D2 „Kleines Wörterbuch der Verben“) + БЕЗКРАЕН ТЕСТ ─────────
NOTES[20] = { s: "Повторихме транспорта и научихме <b>трите форми</b> на всички глаголи от Kapitel 6 (Kleines Wörterbuch der Verben). Плюс държавите с член: <i>in <b>den</b> Iran</i> (накъде), <i><b>im</b> Iran</i> (къде).", rule: "Учи всеки глагол по три: <b>fahren – fuhr – ist gefahren</b>. Ако е движение или промяна → <b>ist</b>, иначе → <b>hat</b>.",
  pain: ["helfen → <b>half</b> (минало), а <b>Hilf!</b> е повелителното.", "scheinen е силен: <b>schien – hat geschienen</b> (не „scheinte“).", "Разделимите в Präteritum: представката е отделно и в края: Der Zug <b>fuhr</b> um 8 Uhr <b>ab</b>.", "Държави с член: <b>der</b> Iran, Irak, Sudan, Libanon · <b>die</b> Schweiz, Türkei, USA."] };
Object.entries({ wollen: ["wollte", "h", "gewollt", "искам"], schneiden: ["schnitt", "h", "geschnitten", "режа"], trainieren: ["trainierte", "h", "trainiert", "тренирам"], zustimmen: ["stimmte zu", "h", "zugestimmt", "съгласявам се"], stehlen: ["stahl", "h", "gestohlen", "крада"], vertrauen: ["vertraute", "h", "vertraut", "доверявам се"], lügen: ["log", "h", "gelogen", "лъжа"], erledigen: ["erledigte", "h", "erledigt", "свършвам"], färben: ["färbte", "h", "gefärbt", "боядисвам"], schaffen: ["schaffte", "h", "geschafft", "успявам"], sparen: ["sparte", "h", "gespart", "пестя"], verreisen: ["verreiste", "s", "verreist", "заминавам"], behaupten: ["behauptete", "h", "behauptet", "твърдя"], erzählen: ["erzählte", "h", "erzählt", "разказвам"], meinen: ["meinte", "h", "gemeint", "смятам"], befürchten: ["befürchtete", "h", "befürchtet", "опасявам се"], annehmen: ["nahm an", "h", "angenommen", "предполагам"], planen: ["plante", "h", "geplant", "планирам"], füllen: ["füllte", "h", "gefüllt", "пълня"], fühlen: ["fühlte", "h", "gefühlt", "чувствам"], ausgehen: ["ging aus", "s", "ausgegangen", "излизам"], erwarten: ["erwartete", "h", "erwartet", "очаквам"], wünschen: ["wünschte", "h", "gewünscht", "желая"], hoffen: ["hoffte", "h", "gehofft", "надявам се"], schälen: ["schälte", "h", "geschält", "беля"], vermengen: ["vermengte", "h", "vermengt", "смесвам"], genießen: ["genoss", "h", "genossen", "наслаждавам се на"], bevorzugen: ["bevorzugte", "h", "bevorzugt", "предпочитам"], erfrischen: ["erfrischte", "h", "erfrischt", "освежавам"], achten: ["achtete", "h", "geachtet", "обръщам внимание"], anprobieren: ["probierte an", "h", "anprobiert", "пробвам"], ausgeben: ["gab aus", "h", "ausgegeben", "харча"],
  beitragen: ["trug bei", "h", "beigetragen", "допринасям"], betragen: ["betrug", "h", "betragen", "възлиза на"], bestätigen: ["bestätigte", "h", "bestätigt", "потвърждавам"], fliegen: ["flog", "s", "geflogen", "летя"], frieren: ["fror", "h", "gefroren", "мръзна"],
  gehören: ["gehörte", "h", "gehört", "принадлежа"], hassen: ["hasste", "h", "gehasst", "мразя"], helfen: ["half", "h", "geholfen", "помагам"], lassen: ["ließ", "h", "gelassen", "оставям"], lieben: ["liebte", "h", "geliebt", "обичам"],
  mitnehmen: ["nahm mit", "h", "mitgenommen", "вземам със себе си"], passen: ["passte", "h", "gepasst", "ставам"], packen: ["packte", "h", "gepackt", "опаковам"], regnen: ["regnete", "h", "geregnet", "вали"], scheinen: ["schien", "h", "geschienen", "грее"],
  schneien: ["schneite", "h", "geschneit", "вали сняг"], umtauschen: ["tauschte um", "h", "umgetauscht", "заменям"], zurückgeben: ["gab zurück", "h", "zurückgegeben", "връщам"], testen: ["testete", "h", "getestet", "тествам"], gefallen: ["gefiel", "h", "gefallen", "харесвам се"], aufnehmen: ["nahm auf", "h", "aufgenommen", "записвам"], ausscheiden: ["schied aus", "s", "ausgeschieden", "отпадам"], berichten: ["berichtete", "h", "berichtet", "съобщавам"], bestehen: ["bestand", "h", "bestanden", "издържам"], drehen: ["drehte", "h", "gedreht", "снимам"], eröffnen: ["eröffnete", "h", "eröffnet", "откривам"], flirten: ["flirtete", "h", "geflirtet", "флиртувам"], fordern: ["forderte", "h", "gefordert", "изисквам"], loben: ["lobte", "h", "gelobt", "хваля"], protestieren: ["protestierte", "h", "protestiert", "протестирам"], überreichen: ["überreichte", "h", "überreicht", "връчвам"], verarbeiten: ["verarbeitete", "h", "verarbeitet", "обработвам"], verlieren: ["verlor", "h", "verloren", "губя"], vorbereiten: ["bereitete vor", "h", "vorbereitet", "подготвям"], stattfinden: ["fand statt", "h", "stattgefunden", "състоявам се"], erwarten: ["erwartete", "h", "erwartet", "очаквам"], treffen: ["traf", "h", "getroffen", "срещам"], abschließen: ["schloss ab", "h", "abgeschlossen", "заключвам"], ausgehen: ["ging aus", "s", "ausgegangen", "излизам"], baden: ["badete", "h", "gebadet", "къпя се"], besichtigen: ["besichtigte", "h", "besichtigt", "разглеждам"], diskutieren: ["diskutierte", "h", "diskutiert", "обсъждам"], einrichten: ["richtete ein", "h", "eingerichtet", "обзавеждам"], feiern: ["feierte", "h", "gefeiert", "празнувам"], grillen: ["grillte", "h", "gegrillt", "пека на скара"], hängen: ["hängte", "h", "gehängt", "закачам"], legen: ["legte", "h", "gelegt", "слагам (легнало)"], reinigen: ["reinigte", "h", "gereinigt", "почиствам"], respektieren: ["respektierte", "h", "respektiert", "уважавам"], stellen: ["stellte", "h", "gestellt", "слагам (изправено)"], stören: ["störte", "h", "gestört", "преча"], üben: ["übte", "h", "geübt", "упражнявам"], warten: ["wartete", "h", "gewartet", "чакам"], zubereiten: ["bereitete zu", "h", "zubereitet", "приготвям"], verdienen: ["verdiente", "h", "verdient", "печеля"], annehmen: ["nahm an", "h", "angenommen", "приемам"], absagen: ["sagte ab", "h", "abgesagt", "отказвам"], erhalten: ["erhielt", "h", "erhalten", "получавам"], heiraten: ["heiratete", "h", "geheiratet", "женя се"], umziehen: ["zog um", "s", "umgezogen", "местя се"], werden: ["wurde", "s", "geworden", "ставам"], schenken: ["schenkte", "h", "geschenkt", "подарявам"], wünschen: ["wünschte", "h", "gewünscht", "пожелавам"], gratulieren: ["gratulierte", "h", "gratuliert", "честитя"] })
  .forEach(([k, v]) => { if (!V3[k]) V3[k] = v; const p = v[2], rule = /^(be|ver|er|ge(?!h|f)|über|zer|ent)/.test(k) && !p.startsWith("ge") ? "ins" : /ieren$/.test(k) ? "ier" : v[0].includes(" ") ? "sep" : /te$/.test(v[0]) ? (/et$/.test(p) ? "wt" : "w") : "s"; if (!PERF[p]) PERF[p] = [k, v[1], rule]; });
const KAP_VERBS = { 26: ["werden", "aufnehmen", "ausscheiden", "berichten", "bestehen", "drehen", "einladen", "einnehmen", "eröffnen", "flirten", "fordern", "gewinnen", "gratulieren", "heiraten", "hoffen", "loben", "protestieren", "schenken", "überreichen", "verarbeiten", "verlieren", "verzeihen", "wünschen", "zeigen", "stattfinden"], 24: ["dürfen", "abschließen", "ausgehen", "baden", "besichtigen", "diskutieren", "einrichten", "feiern", "grillen", "hängen", "legen", "reinigen", "respektieren", "stellen", "üben", "warten", "zubereiten"], 20: ["wollen", "abholen", "achten", "abfahren", "ankommen", "anprobieren", "ausgeben", "beitragen", "betragen", "bestätigen", "danken", "fliegen", "frieren", "gefallen", "gehören", "hassen", "helfen", "lassen", "lieben", "mitnehmen", "passen", "packen", "regnen", "scheinen", "schneien", "testen", "umsteigen", "umtauschen", "zurückgeben"] };
// глаголите на урок: собствените му + тези от тройките „x – y – z“
function lessonVerbItems(id) {
  const names = new Set(KAP_VERBS[id] || []);
  ITEMS.filter((i) => i.lessons.includes(id)).forEach((i) => { if (i.type === "verb") names.add(i.de); const m = i.de.match(/^([a-zäöüß]+) – /); if (m) names.add(m[1]); });
  return [...names].map((n) => ITEMS.find((i) => i.type === "verb" && i.de === n && i.forms)).filter(Boolean);
}
// неправилна форма = различна от правилото → оцветена
function irrMark(it, i) {
  const f = it.forms[i], [v, pre] = f.split(" "), core = it.de.replace(new RegExp(`^${pre || ""}`), ""), st = core.replace(/e?n$/, "");
  const reg = [st + "e", st + (/[td]$/.test(st) ? "est" : /[sßzx]$/.test(st) ? "t" : "st"), st + (/[td]$/.test(st) ? "et" : "t"), core, st + (/[td]$/.test(st) ? "et" : "t"), core][i];
  return (v === reg || (["sein", "haben"].includes(it.de) && false) ? esc(v) : `<b class="m-vow">${esc(v)}</b>`) + (pre ? " " + mk("pre", pre) : "");
}
function verbDictHTML(items, opts = {}) {
  if (!items.length) return "";
  return `<table class="g tbx vdict"><tr><th>глагол</th><th>ich · du · er/sie/es</th><th>wir · ihr · sie/Sie</th>${opts.past !== false ? "<th>минало</th>" : ""}</tr>${items.map((it) => {
    const v3 = V3[it.de], ex = (it.note || "").split("·").map((x) => x.trim()).find((x) => /^[a-zäöüß ]*[A-ZÄÖÜ]?[a-zäöüß ]+ (\w+)$/.test(x) && x.includes(" ") && !/[→=]/.test(x));
    return `<tr><td class="rh"><b>${esc(it.de)}</b><small class="vd-bg">${esc(firstBg(it.bg))}</small></td>
      <td>ich ${irrMark(it, 0)}<br>du ${irrMark(it, 1)}<br>er ${irrMark(it, 2)}</td><td>wir ${irrMark(it, 3)}<br>ihr ${irrMark(it, 4)}<br>sie ${irrMark(it, 5)}</td>
      ${opts.past !== false ? `<td>${v3 ? `${esc(v3[0])}<br>${v3[1] === "s" ? '<b class="bad">ist</b>' : "hat"} ${partHTML(v3[2])}` : `<span class="muted">—</span>`}</td>` : ""}</tr>`; }).join("")}</table>
    <p class="muted" style="font-size:13px">Оцветено <b class="m-vow">жълто</b> = неправилна форма (не по правилото) · <b class="bad">ist</b> = Perfekt със sein. Цъкни ред, за да го чуеш.</p>`;
}
TABLES.push({ cat: "verb", id: "vdict-all", lvl: "A1", t: "Kleines Wörterbuch der Verben — всички глаголи от уроците",
  why: "Всеки глагол: сегашно време по лица и миналото (Präteritum + Perfekt). Жълтите форми са неправилни — тях учи наизуст.",
  get html() { return verbDictHTML(ITEMS.filter((i) => i.type === "verb" && i.forms && !i.de.includes(" ") && V3[i.de]).sort((a, b) => a.de.localeCompare(b.de, "de"))); } });
// лист „трите форми“ за всеки урок
LESSONS.forEach((l) => {
  const vs = () => lessonVerbItems(l.id).filter((i) => V3[i.de]); if (vs().length < 3) return;
  const W = { id: "stamm" + l.id, src: "∞", lesson: l.id, topic: "perfekt", title: `Трите форми на глаголите (${l.id ? "урок " + l.id : "основи"})`, instr: "Напиши Präteritum и Perfekt, разделени със запетая: fuhr ab, ist abgefahren", ex: ["fahren", "fuhr, ist gefahren"],
    gen: () => shuffle(vs()).slice(0, 10).map((it) => { const v = V3[it.de]; return [`${it.de} (${firstBg(it.bg)})`, `${v[0]}, ${v[1] === "s" ? "ist" : "hat"} ${v[2]}`]; }) };
  if (!WS.some((w) => w.id === W.id)) { WS.push(W); EX_TYPES.push({ k: "ws-" + W.id, skill: "Работни листове", ic: "📝", t: W.title, d: W.instr, wsid: W.id, gen: () => { const [p, a] = rnd(W.gen());
    return { kind: "type", mode: "use", exk: "ws:" + W.id, task: esc(W.instr), prompt: `<div class="exs">${esc(p)}</div>`, answer: a, long: true, check: (v) => CK.checkDe(v, a), say: a, explain: typeof wsWhy === "function" ? wsWhy(a) : "" }; } }); }
});
// лист D2: попълни таблицата (ich/du/er …) — всеки път други глаголи и лица
WS.push({ id: "d2k6", src: "D2", lesson: 20, topic: "verbs", title: "Kleines Wörterbuch der Verben (Kapitel 6)", instr: "Напиши формата на глагола за лицето (разделимите — с представката отделно).", ex: ["du ___ (abfahren)", "fährst ab"],
  gen: () => shuffle(KAP_VERBS[20].map((n) => ITEMS.find((i) => i.type === "verb" && i.de === n && i.forms)).filter((it) => it && !["regnen", "schneien", "betragen"].includes(it.de))).slice(0, 12).map((it) => { const [p, i] = rnd(PERS6); return [`${p} ___ (${it.de})`, it.forms[i]]; }) });
WS.push({ id: "d2k7", src: "D2", lesson: 24, topic: "verbs", title: "Kleines Wörterbuch der Verben (Kapitel 7)", instr: "Напиши формата на глагола за лицето (разделимите — с представката отделно).", ex: ["er ___ (abschließen)", "schließt ab"],
  gen: () => shuffle(KAP_VERBS[24].map((n) => ITEMS.find((i) => i.type === "verb" && i.de === n && i.forms)).filter(Boolean)).slice(0, 12).map((it) => { const [p, i] = rnd(PERS6); return [`${p} ___ (${it.de})`, it.forms[i]]; }) });
WS.push({ id: "d2k8", src: "D2", lesson: 26, topic: "verbs", title: "Kleines Wörterbuch der Verben (Kapitel 8)", instr: "Напиши формата на глагола за лицето (разделимите — с представката отделно).", ex: ["du ___ (einladen)", "lädst ein"],
  gen: () => shuffle(KAP_VERBS[26].map((n) => ITEMS.find((i) => i.type === "verb" && i.de === n && i.forms)).filter(Boolean)).slice(0, 12).map((it) => { const [p, i] = rnd(PERS6); return [`${p} ___ (${it.de})`, it.forms[i]]; }) });
UNIT_MAP[20] = { g: ["perfektbildung", "praeteritum", "wohin"], ex: ["ws-d2k6", "ws-stamm20", "stamm", "praet", "praetkonj", "perfhs", "partizip", "wohin"] };
UNITS.forEach((U) => { U.g = ((UNIT_MAP[U.id] || {}).g || []).filter((id) => GRAMMAR.some((x) => x.id === id)); U.ex = ((UNIT_MAP[U.id] || {}).ex || []).filter(exByK); });
WS.forEach((W) => { const k = "ws-" + W.id; if (EX_TYPES.some((t) => t.k === k)) return;
  EX_TYPES.push({ k, skill: "Работни листове", ic: "📝", t: `${W.src} · ${W.title}`, d: W.instr, wsid: W.id, gen: () => { const its = W.gen ? W.gen() : W.items; const [p, a, alts, xw] = rnd(its);
    return { kind: "type", mode: "use", exk: "ws:" + W.id, task: esc(W.instr), prompt: `<div class="exs">${esc(p)}</div>`, answer: a, long: a.split(" ").length > 2, check: (v) => CK.checkDe(v, a, { alts: alts || [], strict: W.strict }), explain: xw || (typeof wsWhy === "function" && wsWhy(a)) || "Сравни своя отговор с правилния." }; } }); });
if (typeof wrapGens === "function") wrapGens();

// ═════ БЕЗКРАЕН ТЕСТ: смесено от всичко научено (или от един урок), докато спреш ═════
function endlessPool(lessonId) {
  const ids = lessonId != null ? [lessonId] : LESSONS.filter((l) => ITEMS.some((i) => i.lessons.includes(l.id) && MEM.get(i.id))).map((l) => l.id);
  const lessons = ids.length ? ids : [Math.max(...LESSONS.map((l) => l.id))];
  const ks = [...new Set(lessons.flatMap((id) => [...((UNIT_MAP[id] || {}).ex || []), ...WS.filter((w) => w.lesson === id).map((w) => "ws-" + w.id)]))].filter(exByK);
  const words = ITEMS.filter((i) => lessons.some((id) => i.lessons.includes(id)) && LEARN_TYPES.includes(i.type) && i.bg && !/\s–\s/.test(i.de));
  return () => {
    const out = [];
    for (let n = 0; n < 10; n++) {
      try {
        const r = Math.random(); let q;
        if (r < 0.35 && words.length) { const it = rnd(words); q = Math.random() < 0.5 ? qRecall(it) : qCloze(it) || qRecall(it); }
        else if (r < 0.42 && words.length) q = qDeBg(rnd(words));
        else q = exByK(rnd(ks)).gen();
        if (q && q.kind !== "intro") out.push(q);
      } catch (e) {}
    }
    return out;
  };
}
function startEndless(lessonId) {
  const more = endlessPool(lessonId), L = lessonId != null ? LESSONS.find((l) => l.id === lessonId) : null;
  startEx("custom", { qs: more(), endless: more, title: L ? `♾️ Безкраен тест: урок ${L.id}` : "♾️ Безкраен тест: всичко научено", tab: L ? "lessons" : "practice", back: () => (L ? openLesson(L.id) : go("practice")) });
}
// урок 21 (листовете са в ws7.js)
NOTES[21] = { s: "Жилището: как се описва апартамент от обява (Lage, Miete, Etage, Fahrstuhl), стаите и мебелите, видове къщи (Reihenhaus, Bauernhaus, Stadtvilla) и къде живееш (am Stadtrand, auf dem Land). Голямата граматика: <b>wo? или wohin?</b>", rule: "<b>Wo?</b> (няма движение) → <b>Dativ</b>: Das Buch liegt auf <b>dem</b> Tisch. <b>Wohin?</b> (движение) → <b>Akkusativ</b>: Ich lege das Buch auf <b>den</b> Tisch.",
  pain: ["stellen/legen/setzen = <b>действието</b> (Akkusativ), stehen/liegen/sitzen = <b>резултатът</b> (Dativ).", "Ich <b>setze mich</b> auf das Sofa (сядам) ≠ Ich <b>sitze</b> auf dem Sofa (седя).", "die Möbel, die Kosten, die Verwandten — само мн.ч.", "Dativ мн.ч. → +n: zwischen den Büchern."] };
UNIT_MAP[21] = { g: ["wohnen7", "komparativ", "modal"], ex: ["ws-k7c4", "ws-k7c2", "ws-k7vp", "ws-k7c5", "ws-k7c14", "praep", "dativart", "duerfen"] };
G2EX.wohnen7 = ["ws-k7c4", "ws-k7c2", "ws-k7vp", "ws-k7c5", "ws-k7c1"];
NOTES[22] = { s: "Предлозите с два падежа (<b>Wechselpräpositionen</b>): in, an, auf, über, unter, vor, hinter, neben, zwischen. Предметите в дома и как да питаш за път (geradeaus, an der Kreuzung links, die zweite Querstraße).", rule: "Питай се: <b>движи ли се нещо?</b> Не (steht, liegt, hängt) → <b>Dativ</b>: auf <b>dem</b> Tisch. Да (stellen, legen, hängen) → <b>Akkusativ</b>: auf <b>den</b> Tisch.",
  pain: ["В Akkusativ се променя <b>само мъжкият</b> род: der → den. Женският и средният остават: die → die, das → das.", "В Dativ: der/das → <b>dem</b>, die → <b>der</b>, мн.ч. → <b>den</b> + n.", "hängen е и двете: <i>Das Bild hängt</i> (виси, Dativ) · <i>Ich hänge das Bild</i> (закачам, Akkusativ).", "in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>."] };
UNIT_MAP[22] = { g: ["wohnen7", "praep"], ex: ["ws-k7marie", "ws-ww22", "ws-ww22s", "ws-weg22", "ws-k7c2", "ws-k7c4", "ws-k7vp"] };
G2EX.wohnen7 = ["ws-ort", "ws-ww22", "ws-ww22s", "ws-k7marie", "ws-k7c4", "ws-k7c2", "ws-k7vp", "ws-k7c5"];
NOTES[23] = { s: "Как живеят германците (Teil B): много хора живеят сами (Einpersonenhaushalte), повечето — под наем (Mietwohnung), не в собствено жилище (Eigentum). И нова граматика: <b>въпроси с предлог</b> — Womit? Wonach? Worauf? / Mit wem? Auf wen?", rule: "За <b>нещо</b> → <b>wo(r) + предлог</b>: Womit fährst du? Worauf wartest du? За <b>човек</b> → <b>предлог + wen/wem</b>: Mit wem fährst du? Auf wen wartest du?",
  pain: ["r се слага само пред гласна: wo<b>r</b>auf, wo<b>r</b>an, wo<b>r</b>über — но womit, wonach, wofür.", "<b>also</b> = значи, следователно — НЕ „също“ (това е auch).", "Ich stelle mich <b>ans</b> Fenster (wohin? → Akk, an das = ans).", "im Durchschnitt = in der Regel; der Eigentümer = der Besitzer."] };
UNIT_MAP[23] = { g: ["wofragen", "wohnen7", "modal"], ex: ["ws-ort", "ws-wofrage", "ws-k7a21", "ws-k7a9", "ws-k7a11", "ws-k7a14", "ws-k7a31", "ws-k7b4", "ws-ww22"] };
G2EX.wofragen = ["ws-wofrage"];
NOTES[24] = { s: "Kapitel 7 приключва (D2 — глаголите: abschließen, ausgehen, reinigen, zubereiten …) и почва Kapitel 8 <b>Feste und Feiern</b>: рождени дни, сватби, подаръци. Учим <b>werden</b> (ставам; Oma wird 80), честитки <b>zum/zur</b> и глаголи с двама: <b>schenken wem? was?</b>", rule: "<b>werden</b>: ich werde, du <b>wirst</b>, er <b>wird</b>. <b>zu + Dativ</b>: der/das → <b>zum</b>, die → <b>zur</b>. <b>schenken</b>: на кого (Dativ: ihm, ihr, ihnen) + какво (Akkusativ: einen, eine, ein).",
  pain: ["du <b>wirst</b>, er <b>wird</b> — не „du werdest“, не „er werdet“.", "Er wird Arzt — <b>без</b> член пред професията.", "Herzlichen Glückwunsch <b>zum</b> Geburtstag (der) · <b>zur</b> Hochzeit (die).", "Ich schenke <b>ihm</b> (на него) <b>einen</b> Korb — първо на кого, после какво.", "Schampagner → правилно <b>Champagner</b>; schloß → днес <b>schloss</b>."] };
UNIT_MAP[24] = { g: ["werden", "datakk"], ex: ["ws-irr127all", "ws-irr127p", "ws-irr127pp", "ws-k8a2", "ws-werden24", "ws-k8a3", "ws-zumzur24", "ws-k8a5", "ws-schenk24", "ws-k8a7", "ws-k8a4", "ws-d2k7"] };
G2EX.werden = ["ws-werden24", "ws-k8a2", "ws-zumzur24", "ws-k8a3"]; G2EX.datakk = ["ws-schenk24", "ws-k8a5", "ws-k8a7", "ws-k8a4"];
NOTES[25] = { s: "Kapitel 8 — <b>Die Gesundheit</b>: частите на тялото, болести (Kopfschmerzen, Husten, Fieber, Grippe), съвети при лекар и как се записва час. Граматика: <b>wehtun + Dativ</b> (Mir tut der Kopf weh), <b>Präteritum на модалните</b> (konnte, musste, durfte) и <b>редът</b> ihm/ihr + Akkusativ.", rule: "<b>Mir tut … weh</b> (Dativ!) · минало на модалните: können → <b>konnte</b>, müssen → <b>musste</b>, dürfen → <b>durfte</b> (без умлаут, ich = er). Ред: Ich kaufe <b>ihm</b> eine Uhr · <b>sie</b> meinem Sohn · <b>sie ihm</b>.",
  pain: ["Не „Ich tue Kopf weh“, а <b>Mir tut der Kopf weh</b>. Мн.ч.: Mir <b>tun</b> die Füße weh.", "kon<b>n</b>te / mu<b>ss</b>te — <b>без</b> умлаут; ich konnte = er konnte (без -t).", "wir konnte<b>n</b>, ihr muss<b>tet</b> (в бележките: „wir konnte“, „ihr musset“ → правилно konnten, musstet).", "Schupfen → правилно <b>Schnupfen</b>.", "einen Kater haben = махмурлия съм (не котарак 😄).", "Две местоимения: Akkusativ първо — Ich gebe <b>es ihm</b>."] };
UNIT_MAP[25] = { g: ["gesund", "modpraet", "datakk"], ex: ["ws-k8a11", "ws-k8a12", "ws-k8a12c", "ws-modpr25", "ws-k8c6", "ws-k8a18", "ws-k8a19", "ws-order25", "ws-k8c5", "ws-k8a10", "ws-k8a14", "ws-k8a16", "ws-k8c3", "ws-k8c1"] };
G2EX.gesund = ["ws-k8a11", "ws-k8a12", "ws-k8a12c", "ws-k8a14"]; G2EX.modpraet = ["ws-modpr25", "ws-k8c6", "ws-k8a18", "ws-k8a19", "ws-k8c5"]; G2EX.datakk = (G2EX.datakk || []).concat(["ws-order25", "ws-k8c3"]);
NOTES[26] = { s: "Kapitel 8 до края: <b>кратки новини</b> (изложение, протест на лекари, министри, пеещи мишки, футбол), почивните дни в ЕС и коледното парти в службата. Граматика: <b>Präteritum</b> — в новините и писмените текстове миналото е в Präteritum, в разговор — в Perfekt.", rule: "Правилни: основа + <b>-te</b> (hörte, spielte). Неправилни: <b>нова гласна</b>, без -te (flog, traf, sang). Смесени: нова гласна <b>+ -te</b> (brachte, nannte). ich = er. Окончания: du -st, wir/sie -(e)n, ihr -t.",
  pain: ["ich flog / er flog — <b>без</b> -t при ich и er.", "Основа на -t/-d → <b>-ete</b>: berichtete, eröffnete, erwartete.", "Разделимите: Sie <b>nahmen</b> die Töne <b>auf</b> (представката накрая).", "sein: ihr <b>wart</b> (без e).", "ausscheiden и passieren → <b>ist</b> ausgeschieden / <b>ist</b> passiert.", "gehen/kommen/sehen/hören + инфинитив <b>без zu</b>: Ich gehe essen.", "Поправки: Bundepräsident → Bund<b>es</b>präsident, Haupdarstellerin → Haupt…, das Pokal → <b>der</b> Pokal, die Halbfinale → <b>das</b> Halbfinale, Werkstätte → Werkstätt<b>en</b>, velieren → verlieren."] };
UNIT_MAP[26] = { g: ["praet26", "perfektbildung", "praep"], ex: ["ws-praet26", "ws-k8a25", "ws-k8a23", "ws-k8a26", "ws-k8c8", "ws-k8c7", "ws-k8c9", "ws-k8c10", "ws-k8zu", "ws-k8a22", "ws-k8a21", "ws-k8b1", "ws-k8b7", "ws-d2k8", "ws-irr127p"] };
G2EX.praet26 = ["ws-praet26", "ws-k8a25", "ws-k8a23", "ws-k8a26", "ws-k8c8", "ws-k8c7", "ws-k8zu"];
NOTES[27] = { s: "Краят на Kapitel 8: коледното парти в службата (текст B5) и учтив имейл, че ще закъснееш. Повторение на <b>глагол + предлог + падеж</b>. И началото на Kapitel 9: <b>закуска</b> — храни, напитки, nehmen/essen и <b>altes Brot</b> (прилагателно без член).", rule: "Прилагателно: след der/die/das → <b>-e</b>; след ein и без член → покажи рода: der → <b>-er</b>, das → <b>-es</b>, die → <b>-e</b>. nehmen + Akk: Ich nehme <b>einen</b> Kaffee.",
  pain: ["Имейл: <i>Liebe Frau Keller,</i> → следващият ред с <b>малка</b> буква; подписваш се с име, без „Frau“.", "<i>Danke im Voraus</i> — само ако молиш за нещо (с главно V).", "„Ich möchte Sie benachrichtigen“ е твърде официално → <b>Ich möchte Ihnen mitteilen, dass …</b>", "du <b>nimmst</b>, er <b>nimmt</b> · du <b>isst</b>, er <b>isst</b>.", "beantworten <b>die</b> E-Mail (без предлог) = antworten <b>auf</b> die E-Mail.", "Поправки: der Vorsicht → <b>die</b> Vorsicht · Gefahr, e → Gefahr<b>en</b> · Jahresabschussfeier → Jahresabschl<b>u</b>ssfeier · der Korn → <b>das</b> Korn (der Korn = ракия)."] };
UNIT_MAP[27] = { g: ["adj27", "adjend"], ex: ["ws-adj27", "ws-frueh27", "ws-nehmess27", "ws-prep27", "ws-k8b3", "ws-k8b5", "ws-k8b6", "ws-k8c10"] };
G2EX.adj27 = ["ws-adj27", "ws-frueh27", "ws-nehmess27", "ws-prep27"];
NOTES[28] = { s: "Кухнята: <b>рецепта</b> за плодова салата (erstens, zweitens, am Ende) и <b>повелителното наклонение</b> за ти, вие и Вие. После какво ядат германците — в стола, вечер, като напитка — и как казваш дали ти харесва: <b>Er ist lecker. Ich esse ihn.</b>", rule: "Imperativ: du gibst → <b>Gib!</b> (без du и -st) · ihr gebt → <b>Gebt!</b> (без ihr) · <b>Geben Sie!</b> Храната: der → er / <b>ihn</b>, die → sie / sie, das → es / es, мн.ч. → sie / sie.",
  pain: ["e → i остава (<b>Gib! Iss! Nimm!</b>), но a → ä изчезва (<b>Wasch! Fahr!</b>).", "<b>Bleib stehen!</b> — променя се bleiben, stehen стои накрая.", "<b>am Ende</b> = накрая (последната стъпка), <b>endlich</b> = най-сетне (чакал си).", "der Sch<b>l</b>üssel, die Schlüssel (ключ) ≠ die Schüssel, die Schüssel<b>n</b> (купа).", "mittags, abends — с малка буква и -s = jeden Mittag, jeden Abend.", "Спагетите са мн.ч.: Die Spaghetti <b>sind</b> lecker.", "Поправки: das Würfel → <b>der</b> Würfel · in Würfeln schneiden → in <b>Würfel</b> · die Kraut, die Sauerkraut → <b>das</b> · Schitzel → Sch<b>n</b>itzel · miitags → mittags · Ich bringe mein Brot von zu Hause <b>mit</b>."] };
UNIT_MAP[28] = { g: ["imperativ", "essen28", "wieoft"], ex: ["ws-impf28", "ws-imps28", "ws-rez28", "ws-ord28", "ws-er28", "ws-ihn28", "ws-erihn28", "ws-tisch28", "ws-ess28", "ws-freq28", "ws-best28", "ws-comp28"] };
// строги листове: една буква = грешка (множествено число във всички уроци + Äpfel/Äpfeln, Schlüssel/Schüssel)
WS.forEach((w) => { if (/^pl\d+$/.test(w.id) || ["k4c3", "k4c4", "impf28", "ord28", "best28", "tisch28"].includes(w.id)) w.strict = true; });
G2EX.essen28 = ["ws-er28", "ws-ihn28", "ws-erihn28", "ws-tisch28", "ws-best28"];
G2EX.imperativ = [...(G2EX.imperativ || []), "ws-impf28", "ws-imps28", "ws-rez28"];
NOTES[29] = { s: "Започва <b>A2</b>! Учебник „Deutsch ABER HALLO“, Lektion 1–3 (стр. 2–12). Най-важното: казваш <b>защо</b> (weil, da, denn), казваш <b>чие</b> е нещо (Genitiv), думите с <b>-(e)n</b> (den Jungen) и <b>че</b> (dass). Листовете повтарят и прилагателните, сравнението, модалните в минало и sich.", rule: "След <b>weil, da, dass</b> глаголът отива <b>в края</b>. След <b>denn</b> — нормален ред. Чий? → <b>des</b> …(e)s (м., ср.) / <b>der</b> (ж., мн.ч.).",
  pain: ["Разделимият глагол в края се събира: weil ich ihm nicht <b>zustimme</b>.", "Weil/Da отпред → след запетаята веднага глагол: Da …, <b>spielt</b> sie gut Tennis.", "des Gast<b>es</b>, но <b>der</b> Frau — женският род не се променя.", "n-Deklination няма -s в Genitiv: des Junge<b>n</b>. Но: des Herz<b>ens</b>.", "der Herr: den Herr<b>n</b>, мн.ч. die Herr<b>en</b>.", "die Bank: <b>Bänke</b> = пейки, <b>Banken</b> = банки.", "<b>füllen</b> (пълня) ≠ <b>fühlen</b> (чувствам) · <b>das</b> ≠ <b>dass</b>.", "hoffen и befürchten са без sich.", "Поправки: der Elephant → Ele<b>f</b>ant · des Herzen → des Herzen<b>s</b> · der Bären (Gen) → <b>des</b> Bären · dass in diesem Winter … kalt wird → dass <b>es</b> in diesem Winter … kalt wird."] };
UNIT_MAP[29] = { g: ["kausal29", "genitiv29", "ndekl29", "dass29", "adjdekl29", "refl29", "datakk", "modpraet", "compare"], ex: ["h11a", "h11b", "kaus29", "h21a", "h21b", "h21c", "gen29", "h22a", "h22b", "ndekl29", "h31a", "h31b", "h31c", "dass29", "h12a", "h12b", "h12c", "dapron29", "h13a", "h13b", "h13c", "h23a", "h23b", "h23c", "h23d", "h23e", "h23f", "adj29", "h32a", "h32b", "h32c", "h32d", "h32e", "komp29", "h33a", "h33b", "h33c", "ref29"].map((x) => "ws-" + x) };
G2EX.kausal29 = ["ws-kaus29", "ws-h11a", "ws-h11b"]; G2EX.genitiv29 = ["ws-gen29", "ws-h21a", "ws-h21b", "ws-h21c"]; G2EX.ndekl29 = ["ws-ndekl29", "ws-h22a", "ws-h22b"]; G2EX.dass29 = ["ws-dass29", "ws-h31a", "ws-h31b", "ws-h31c"];
G2EX.adjdekl29 = ["ws-adj29", "ws-h23b", "ws-h23c", "ws-h23d", "ws-h23e", "ws-h23f"]; G2EX.refl29 = ["ws-ref29", "ws-h33a", "ws-h33b", "ws-h33c"];
WS.forEach((w) => { if (/^(h2[123][a-f]|h32[a-e]|gen29|ndekl29|adj29|komp29)$/.test(w.id)) w.strict = true; });
V3.schaffen = ["schaffte", "h", "geschafft", "успявам"]; PERF.geschafft = ["schaffen", "h", "w"]; // schuf – geschaffen = създавам (само в списъка на неправилните)
NOTES[30] = { s: "Три неща: <b>сравнение</b> (по-, най-), глаголите със <b>sich</b> и <b>wenn / falls</b> (ако). Учебник „Deutsch ABER HALLO“, стр. 10–13. Упражненията от стр. 10–12 са тези от урок 29 — сложени са и тук за преговор, а стр. 13 е нова.", rule: "По-: <b>-er als</b>. Еднакво: <b>ebenso … wie</b>. Най-: <b>am …-sten</b>, но пред съществително <b>der/die/das …-ste</b>. След <b>wenn</b> глаголът е в края.",
  pain: ["Късите с a, o, u вземат умлаут: kr<b>ä</b>nker, l<b>ä</b>nger, gr<b>ö</b>ßer, kl<b>ü</b>ger.", "als <b>deins</b>, не „als dein“: der → deiner, die → deine, das → deins.", "Ich wasche <b>mich</b>, но Ich wasche <b>mir</b> das Gesicht. Ich bestelle <b>mir</b> eine Suppe.", "Wenn du Zeit <b>hast, können</b> wir … — глагол, запетая, глагол.", "<b>sauer</b> = кисел, но и ядосан: Ich bin sauer.", "vertrauen + Dativ: Ich vertraue <b>dir</b>.", "Поправки: dich → di<b>ck</b> · gefährligsten → gefähr<b>lichsten</b> · moderrner → mode<b>rner</b> · krank – ranker – kranksten → krank – <b>kränker</b> – am <b>kränksten</b> · als dein / wie dein → <b>deins</b> · Arfelkuchen → A<b>pf</b>elkuchen · ist Pirin-Gebirge → ist <b>das</b> Pirin-Gebirge."] };
UNIT_MAP[30] = { g: ["steig30", "refl29", "wenn30", "compare"], ex: ["kl30", "als30", "sup30", "komp29", "h32a", "h32b", "h32c", "h32d", "h32e", "ref29", "refp30", "h33a", "h33b", "h33c", "h41a", "h41b", "h41c", "wenn30"].map((x) => "ws-" + x) };
G2EX.steig30 = ["ws-kl30", "ws-als30", "ws-sup30", "ws-h32c"]; G2EX.wenn30 = ["ws-wenn30", "ws-h41a", "ws-h41b", "ws-h41c"]; G2EX.refl29.push("ws-refp30");
// накрая: всички листове вече са упражнения → обнови пътя
UNITS.forEach((U) => { U.g = ((UNIT_MAP[U.id] || {}).g || []).filter((id) => GRAMMAR.some((x) => x.id === id)); U.ex = ((UNIT_MAP[U.id] || {}).ex || []).filter(exByK); });
