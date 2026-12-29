// ───────── УПРАЖНЕНИЯ ─────────
// Генератори, вдъхновени от Begegnungen A1 (Kapitel 2): сглобяват нови изречения от речника → безкрайно много примери.
// Всеки въпрос: { kind: "mc"|"type"|"order", task, prompt, options?, answer, accept?, toks?, full?, bg?, explain, item?, say? }

const rnd = (a) => a[(Math.random() * a.length) | 0];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const BLANK = `<span class="blank">_____</span>`;
const noun = (de) => ITEMS.find((i) => i.type === "noun" && i.de === de && ["der", "die", "das"].includes(i.art));
const verb = (de) => ITEMS.find((i) => i.type === "verb" && i.de === de);
const artTag = (a) => `<span class="art ${a}">${a}</span>`;
const GENDER_BG = { der: "мъжки род", die: "женски род", das: "среден род" };
const FORMS = {
  der: { def: "der", acc: "den", ind: "ein", indAcc: "einen", neg: "kein", negAcc: "keinen", poss: "mein", possAcc: "meinen" },
  die: { def: "die", acc: "die", ind: "eine", indAcc: "eine", neg: "keine", negAcc: "keine", poss: "meine", possAcc: "meine" },
  das: { def: "das", acc: "das", ind: "ein", indAcc: "ein", neg: "kein", negAcc: "kein", poss: "mein", possAcc: "mein" },
};
// подлози: [немски, индекс на формата, български]
const SUBJ = [["ich", 0, "аз"], ["du", 1, "ти"], ["er", 2, "той"], ["sie", 2, "тя"], ["wir", 3, "ние"], ["ihr", 4, "вие"], ["Sie", 5, "Вие"]];
const PEOPLE = [["Anna", 2], ["Peter", 2], ["Herr Meier", 2], ["Frau Herzberg", 2], ["mein Bruder", 2], ["meine Eltern", 5], ["die Studenten", 5], ["wir", 3], ["ich", 0], ["du", 1]];
const exPool = (pred) => { const p = pool().filter(pred); return p.length >= 6 ? p : ITEMS.filter(pred); };
const countable = (i) => i.type === "noun" && ["der", "die", "das"].includes(i.art) && i.pl && !/\s/.test(i.de);
const conjugate = (v, idx) => v.forms[idx];
// конкретни предмети — за изречения с „Im Büro ist …“, прилагателни, er/sie/es
const OFFICE = ["Computer", "Drucker", "Telefon", "Lampe", "Schreibtisch", "Stuhl", "Regal", "Schrank", "Bildschirm", "Laptop", "Kaffeemaschine", "Kugelschreiber", "Bleistift",
  "Wörterbuch", "Kalender", "Terminkalender", "Faxgerät", "Kopiergerät", "Scanner", "Papierkorb", "Bürostuhl", "Bürolampe", "Computertisch", "Bücherregal", "Maus"];
const THINGS = [...OFFICE, "Buch", "Brille", "Uhr", "Tisch", "Auto", "Fahrrad", "Motorrad", "Radio", "Glas", "Teller", "Bild", "Foto", "Zimmer", "Büro", "Wohnung", "Haus", "Garten"];
const objPool = (names) => names.map(noun).filter((i) => i && i.pl);

// ── 1. Членове
function genArt() {
  const it = rnd(exPool(countable));
  const gh = genderHint(it);
  return { kind: "mc", task: "Кой е членът?", prompt: `<div class="exw">${BLANK} ${esc(it.de)}</div><div class="meta">${esc(it.bg)}</div>`,
    options: ["der", "die", "das"], answer: it.art, item: it, say: deFull(it), keys: true,
    explain: `<b>${it.art} ${esc(it.de)}</b> — ${GENDER_BG[it.art]}. ${gh || "Няма сигурно правило за тази дума — учи я винаги с члена и с цвета."} Мн.ч.: die ${esc(it.pl)}.` };
}

// ── 2. ein / eine / kein / keine (A5)
function genEinKein() {
  const it = rnd(objPool(Math.random() < 0.7 ? OFFICE : THINGS)), f = FORMS[it.art];
  const t = rnd([
    () => ({ s: `Im Büro ist ${BLANK} ${it.de}.`, full: `Im Büro ist ${f.ind} ${it.de}.`, ans: f.ind, why: "има → ein/eine" }),
    () => ({ s: `Im Büro ist ${BLANK} ${it.de}. <span class="muted">(няма)</span>`, full: `Im Büro ist ${f.neg} ${it.de}.`, ans: f.neg, why: "няма → kein/keine" }),
    () => ({ s: `Das ist ${BLANK} ${it.de}.`, full: `Das ist ${f.ind} ${it.de}.`, ans: f.ind, why: "Това е … → ein/eine" }),
    () => ({ s: `Das ist ${BLANK} ${it.de}. <span class="muted">(не е)</span>`, full: `Das ist ${f.neg} ${it.de}.`, ans: f.neg, why: "Това не е … → kein/keine" }),
    () => ({ s: `Das sind ${BLANK} ${it.pl}. <span class="muted">(не са)</span>`, full: `Das sind keine ${it.pl}.`, ans: "keine", why: "мн.ч. + отрицание → винаги keine", pl: true }),
  ])();
  return { kind: "mc", task: "ein, eine, kein или keine?", prompt: `<div class="exs">${t.s}</div><div class="meta">${esc(it.bg)}</div>`,
    options: ["ein", "eine", "kein", "keine"], answer: t.ans, item: it, say: t.full, full: t.full, keys: true,
    explain: t.pl ? `За много (мн.ч.) няма „ein“. Отрицанието е <b>keine</b>: <i>Das sind keine ${esc(it.pl)}.</i>`
      : `${artTag(it.art)} ${esc(it.de)} е ${GENDER_BG[it.art]} → ${it.art === "die" ? "<b>eine / keine</b> (с -e)" : "<b>ein / kein</b> (без -e)"}. Тук: ${t.why}.` };
}

// ── 3. Akkusativ (+ Nominativ за контраст)
const AKK_FRAMES = [
  ["trinken", ["Kaffee", "Kakao", "Milch", "Bier"]],
  ["lesen", ["Roman", "Zeitung", "Buch", "Krimi", "Brief", "Gedicht", "Dialog"]],
  ["suchen", ["Brille", "Kugelschreiber", "Bleistift", "Wörterbuch", "Terminkalender", "Lampe", "Drucker"]],
  ["brauchen", ["Computer", "Drucker", "Laptop", "Tisch", "Schreibtisch", "Lampe", "Regal", "Wörterbuch", "Briefmarke", "Stuhl"]],
  ["haben", ["Bruder", "Schwester", "Sohn", "Tochter", "Auto", "Fahrrad", "Garten", "Computer", "Problem"]],
  ["bezahlen", ["Rechnung", "Sprachkurs", "Kaffee"]],
  ["besuchen", ["Sprachkurs", "Freund", "Bibliothek"]],
  ["sehen", ["Bild", "Garten", "Drucker", "Lampe"]],
  ["schreiben", ["Brief", "Gedicht", "Programm", "Satz"]],
];
function genAkk() {
  if (Math.random() < 0.3) { // Nominativ — контраст
    const it = rnd(objPool(THINGS)), f = FORMS[it.art];
    const adj = rnd(["neu", "alt", "schön", "teuer", "kaputt", "praktisch"]);
    const kind = rnd(["def", "ind"]);
    const s = kind === "def" ? `${BLANK} ${it.de} ist ${adj}.` : `Das ist ${BLANK} ${it.de}.`;
    const ans = kind === "def" ? cap(f.def) : f.ind, full = kind === "def" ? `${cap(f.def)} ${it.de} ist ${adj}.` : `Das ist ${f.ind} ${it.de}.`;
    const opts = kind === "def" ? ["Der", "Den", "Die", "Das"] : ["ein", "einen", "eine"];
    return { kind: "mc", task: "Nominativ или Akkusativ? Избери формата.", prompt: `<div class="exs">${s}</div><div class="meta">${esc(it.bg)}</div>`,
      options: opts, answer: ans, item: it, say: full, full, keys: true,
      explain: kind === "def" ? `<b>${esc(it.de)}</b> е подлогът (Какво е ${adj}? → ${it.de}) → <b>Nominativ</b> → ${f.def}. Никаква промяна.`
        : `След <b>Das ist / sein</b> винаги е <b>Nominativ</b> → ${f.ind} ${esc(it.de)}. (Никога „einen“ след sein!)` };
  }
  const [vde, nouns] = rnd(AKK_FRAMES), v = verb(vde), it = noun(rnd(nouns)), f = FORMS[it.art];
  const [sp, si] = rnd(SUBJ), vf = conjugate(v, si);
  const kind = rnd(["def", "ind", "neg", "def", "ind"]);
  const ansMap = { def: f.acc, ind: f.indAcc, neg: f.negAcc }, ans = ansMap[kind];
  const opts = { def: ["der", "den", "die", "das"], ind: ["ein", "einen", "eine"], neg: ["kein", "keinen", "keine"] }[kind];
  const full = `${cap(sp)} ${vf} ${ans} ${it.de}.`;
  const masc = it.art === "der";
  return { kind: "mc", task: "Akkusativ: избери правилната форма.", prompt: `<div class="exs">${cap(sp)} ${esc(vf)} ${BLANK} ${esc(it.de)}.${kind === "neg" ? ` <span class="muted">(не)</span>` : ""}</div><div class="meta">${esc(v.de)} = ${esc(v.bg)} · ${artTag(it.art)} ${esc(it.de)} = ${esc(it.bg)}</div>`,
    options: opts, answer: ans, item: it, say: full, full, keys: true,
    explain: `<b>${esc(v.de)}</b> пита „какво?“ → <b>Akkusativ</b>. ${artTag(it.art)} ${esc(it.de)} е ${GENDER_BG[it.art]}. ` +
      (masc ? `Мъжкият род в Akkusativ получава <b>-n</b>: der→den, ein→einen, kein→keinen → <b>${ans}</b>.` : `${cap(GENDER_BG[it.art])} <b>не се променя</b> в Akkusativ → <b>${ans}</b>. (Само der-думите се сменят!)`) };
}

// ── 4. Притежателни (C4/C5)
const POSS = [["ich", "mein", "моя"], ["du", "dein", "твоя"], ["er", "sein", "негов"], ["sie", "ihr", "неин"], ["es", "sein", "негов (на детето)"], ["wir", "unser", "наш"], ["ihr", "euer", "ваш (на вас, приятели)"], ["Sie", "Ihr", "Ваш (учтиво)"]];
const possForm = (root, art) => art === "die" || art === "pl" ? (root === "euer" ? "eure" : root + "e") : root;
function genPoss() {
  const it = rnd(exPool(countable));
  const [pr, root, bg] = rnd(POSS);
  const usePl = Math.random() < 0.25, art = usePl ? "pl" : it.art, nounDe = usePl ? it.pl : it.de;
  const ans = possForm(root, art);
  const frame = rnd(usePl ? [["Sind das", "?"], ["Das sind", "."]] : [["Ist das", "?"], ["Das ist", "."], ["Wo ist", "?"]]);
  const others = [...new Set([possForm(root, art === "der" || art === "das" ? "die" : "der"), ...shuffle(POSS.filter((p) => p[1] !== root)).slice(0, 3).map((p) => possForm(p[1], art))])];
  const opts = shuffle([ans, ...others.filter((o) => o !== ans)].slice(0, 4));
  const full = `${frame[0]} ${ans} ${nounDe}${frame[1]}`;
  return { kind: "mc", task: `Притежание: <b>${pr}</b> → ?`, prompt: `<div class="exs"><span class="muted">${esc(pr)}:</span> ${frame[0]} ${BLANK} ${esc(nounDe)}${frame[1]}</div><div class="meta">${esc(it.bg)}${usePl ? " (мн.ч.)" : ""}</div>`,
    options: opts, answer: ans, item: it, say: full, full, keys: true,
    explain: `<b>${esc(pr)} → ${root}</b> (${bg}). ${usePl ? "Мн.ч." : artTag(it.art) + " " + esc(it.de)} → ${art === "die" || art === "pl" ? `с <b>-e</b>: ${ans}` : `без окончание: ${ans}`}.${root === "euer" && ans === "eure" ? " (euer губи e: eure)" : ""}` };
}

// ── 5. er / sie / es (C6)
function genErSieEs() {
  const it = rnd(objPool(THINGS));
  const pl = Math.random() < 0.2;
  const pron = pl ? "sie" : { der: "er", die: "sie", das: "es" }[it.art];
  const t = pl
    ? { q: `Sind die ${it.pl} neu?`, a: `Nein, ${BLANK} sind alt.`, full: `Nein, sie sind alt.` }
    : rnd([
      { q: `Ist das ${possForm("dein", it.art)} ${it.de}?`, a: `Ja, aber ${BLANK} ist kaputt.`, full: `Ja, aber ${pron} ist kaputt.` },
      { q: `Ist ${FORMS[it.art].def} ${it.de} neu?`, a: `Nein, ${BLANK} ist alt.`, full: `Nein, ${pron} ist alt.` },
      { q: `Wo ist ${FORMS[it.art].def} ${it.de}?`, a: `${BLANK} ist im Büro.`, full: `${cap(pron)} ist im Büro.` },
      { q: `Wie findest du ${FORMS[it.art].acc} ${it.de}?`, a: `${BLANK} ist sehr schön!`, full: `${cap(pron)} ist sehr schön!` },
    ]);
  const ans = /^<span/.test(t.a) ? cap(pron) : pron;
  return { kind: "mc", task: "er, sie или es?", prompt: `<div class="exs">${esc(t.q)}<br>– ${t.a}</div><div class="meta">${esc(it.bg)}</div>`,
    options: /^<span/.test(t.a) ? ["Er", "Sie", "Es"] : ["er", "sie", "es"], answer: ans, item: it, say: t.full, full: t.full, keys: true,
    explain: pl ? "Мн.ч. (die …) → <b>sie</b> (те)." : `${artTag(it.art)} ${esc(it.de)} → <b>${pron}</b>. Правило: der → er, die → sie, das → es — по рода на думата, не по това дали е човек.` };
}

// ── 6. Спрежение (C9/C10)
function genConj() {
  const verbs = exPool((i) => i.type === "verb");
  const v = rnd(verbs);
  const [sp, si] = rnd(SUBJ);
  const ans = v.forms[si];
  const opts = shuffle([...new Set(v.forms)]).filter((f) => f !== ans).slice(0, 3);
  const full = `${cap(sp)} ${ans}`;
  return { kind: "mc", task: `Спрегни: <b>${esc(v.de)}</b> (${esc(v.bg)})`, prompt: `<div class="exw">${cap(esc(sp))} ${BLANK}</div>`,
    options: shuffle([ans, ...opts]), answer: ans, item: v, say: full, full, keys: true,
    explain: `${sp} → <b>${esc(ans)}</b>. ${verbKind(v)}<div class="exconj">${conjTable(v)}</div>` };
}

// ── 7. Словоред с модален глагол (A16) — подреждане
const PLACES = [["In der Bibliothek", "Bücher lesen", "четем книги"], ["In der Cafeteria", "Kaffee trinken", "пием кафе"], ["In der Sporthalle", "Volleyball spielen", "играем волейбол"],
  ["Im Sekretariat", "Informationen bekommen", "получаваме информация"], ["In der Verwaltung", "Rechnungen bezahlen", "плащаме сметки"], ["Im Sprachenzentrum", "Sprachkurse besuchen", "ходим на езикови курсове"],
  ["In der Mensa", "etwas essen", "ядем нещо"], ["Hier", "gut arbeiten", "работим добре"]];
const ACTS = [["gut Salsa", "tanzen", "танцувам салса"], ["Klavier", "spielen", "свиря на пиано"], ["sehr gut Fußball", "spielen", "играя футбол"], ["Auto", "fahren", "карам кола"], ["Ski", "fahren", "карам ски"],
  ["gut Deutsch", "sprechen", "говоря немски"], ["leider nicht", "singen", "пея"], ["heute nicht", "kommen", "идвам"], ["am Wochenende", "wandern", "ходя на поход"], ["Gedichte", "schreiben", "пиша стихотворения"],
  ["Yoga", "machen", "правя йога"], ["schöne Landschaften", "fotografieren", "снимам пейзажи"], ["Briefmarken", "sammeln", "колекционирам марки"], ["heute zu Hause", "bleiben", "оставам вкъщи"]];
const MODALS_BG = { können: "мога", möchten: "бих искал", müssen: "трябва", wollen: "искам", dürfen: "може ли/имам право" };
function genModalOrder() {
  let toks, bg, mod, inf;
  if (Math.random() < 0.4) {
    const [pl, act, actBg] = rnd(PLACES), who = rnd([["man", 2, "се"], ["wir", 3, "ние"], ["die Studenten", 5, "студентите"]]);
    mod = "können"; inf = act.split(" ").pop();
    const mf = verb("können").forms[who[1]];
    toks = [pl, mf, who[0], ...act.split(" ").slice(0, -1), inf + "."];
    bg = `Смисъл: ${esc(pl)} + können + ${esc(who[0])} + ${esc(act)} — „${actBg}“`;
  } else {
    const [obj, inf0, actBg] = rnd(ACTS), m = rnd(["können", "möchten", "müssen", "wollen"]);
    const [sp, si] = rnd(SUBJ.filter((x) => x[0] !== "Sie")), mf = verb(m).forms[si];
    mod = m; inf = inf0;
    const front = Math.random() < 0.35 ? rnd(["Heute", "Am Montag", "Am Wochenende", "Morgen"]) : null;
    toks = front ? [front, mf, sp, ...obj.split(" "), inf + "."] : [cap(sp), mf, ...obj.split(" "), inf + "."];
    bg = `Смисъл: ${front ? esc(front) + " + " : ""}${esc(sp)} + ${m} (${MODALS_BG[m]}) + ${esc(obj)} ${esc(inf)} (${actBg})`;
  }
  const sentence = toks.join(" ");
  let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  return { kind: "order", task: "Подреди изречението (модален глагол).", prompt: `<div class="meta" style="font-size:15px">${bg}</div>`, toks, sh, answer: sentence,
    item: verb(mod), say: sentence, full: sentence,
    explain: `Модалният глагол (<b>${esc(toks[1])}</b>) стои на <b>2-ро място</b>, а вторият глагол (<b>${esc(inf)}</b>) отива <b>най-накрая</b> — като скоба около изречението.` };
}

// ── 8. Глаголът на 2-ро място (A28)
const POS2_ACTS = [["fahren", "Motorrad"], ["lesen", "Zeitung"], ["fotografieren", "schöne Landschaften"], ["sammeln", "Briefmarken"], ["spielen", "Karten"], ["hören", "Musik"], ["lernen", "Russisch"],
  ["kochen", "gern"], ["tanzen", "Tango"], ["besuchen", "Freunde"], ["schreiben", "Gedichte"], ["machen", "Yoga"], ["spielen", "Golf"], ["wandern", "im Gebirge"], ["trinken", "Kaffee"]];
function genPos2() {
  const [vde, rest] = rnd(POS2_ACTS), v = verb(vde);
  const [who, idx] = rnd(PEOPLE.filter((p) => !["ich", "du", "wir"].includes(p[0]) || true));
  const vf = v.forms[idx];
  const time = rnd(["Am Montag", "Am Dienstag", "Am Mittwoch", "Am Donnerstag", "Am Freitag", "Am Wochenende", "Heute", "Morgen", "Deshalb", "Am Sonntag"]);
  const right = `${time} ${vf} ${who} ${rest}.`;
  const wrong1 = `${time} ${who} ${vf} ${rest}.`;
  const wrong2 = `${time} ${who} ${rest} ${vf}.`;
  return { kind: "mc", task: "Кое изречение е правилно?", prompt: `<div class="meta">${esc(v.de)} = ${esc(v.bg)}</div>`,
    options: shuffle([right, wrong1, wrong2]), answer: right, item: v, say: right, full: right, keys: true,
    explain: `Глаголът е <b>винаги на 2-ро място</b>. „${esc(time)}“ заема 1-во място → глаголът (<b>${esc(vf)}</b>) идва веднага след него, а подлогът (${esc(who)}) минава <b>след</b> глагола.` };
}

// ── 9. nicht или kein (C13)
function genNichtKein() {
  const t = rnd(["nounNom", "nounAkk", "verb", "adj", "verbModal"]);
  if (t === "nounNom" || t === "nounAkk") {
    const it = rnd(objPool(OFFICE)), f = FORMS[it.art];
    const akk = t === "nounAkk", ans = akk ? f.negAcc : f.neg;
    const s = akk ? `Ich habe ${BLANK} ${it.de}.` : `Hier ist ${BLANK} ${it.de}.`, full = s.replace(BLANK, ans);
    return { kind: "mc", task: "nicht, kein, keine или keinen?", prompt: `<div class="exs">${s}</div><div class="meta">${esc(it.bg)}</div>`, options: ["nicht", "kein", "keine", "keinen"], answer: ans, item: it, say: full, full, keys: true,
      explain: `Пред съществително (без der/die/das) → <b>kein</b>. ${artTag(it.art)} ${esc(it.de)}${akk ? " + haben → Akkusativ" : ""} → <b>${ans}</b>.${akk && it.art === "der" ? " Мъжки род в Akkusativ: keinen." : ""}` };
  }
  if (t === "adj") {
    const it = rnd(objPool(THINGS)), adj = rnd(["warm", "teuer", "neu", "modern", "bequem", "praktisch", "schön", "groß"]);
    const s = `${cap(FORMS[it.art].def)} ${it.de} ist ${BLANK} ${adj}.`, full = s.replace(BLANK, "nicht");
    return { kind: "mc", task: "nicht, kein, keine или keinen?", prompt: `<div class="exs">${s}</div>`, options: ["nicht", "kein", "keine", "keinen"], answer: "nicht", item: it, say: full, full, keys: true,
      explain: `Отрицание на <b>прилагателно</b> (${adj}) → винаги <b>nicht</b>. kein е само пред съществително.` };
  }
  const [obj, inf] = rnd(ACTS.filter((a) => !/nicht/.test(a[0])));
  const s = t === "verbModal" ? `Ich kann ${BLANK} ${inf}.` : `Wir ${verb(inf) ? verb(inf).forms[3] : inf} ${BLANK}.`;
  const full = s.replace(BLANK, "nicht");
  return { kind: "mc", task: "nicht, kein, keine или keinen?", prompt: `<div class="exs">${s}</div>`, options: ["nicht", "kein", "keine", "keinen"], answer: "nicht", item: verb(inf), say: full, full, keys: true,
    explain: `Отрицание на <b>глагол</b> → <b>nicht</b>. ${t === "verbModal" ? "С модален глагол: nicht стои преди инфинитива в края." : "nicht обикновено е в края."}` };
}

// ── 10. Предлози: aus, in, nach, bei, an (C14)
const CITIES = ["Marburg", "München", "Berlin", "Wien", "Sofia", "Hamburg", "Köln", "Paris", "Rom", "London"];
const COUNTRIES = ["Italien", "Frankreich", "Bulgarien", "Österreich", "Polen", "Spanien", "England"];
const FIRMS = ["Siemens", "BASF", "Bosch", "BMW", "Lufthansa"];
function genPraep() {
  const p = rnd(["Peter", "Sarah", "Hans", "Susanne", "Herr Meier", "Frau Kalt"]);
  const place = () => (Math.random() < 0.5 ? rnd(CITIES) : rnd(COUNTRIES));
  const t = rnd([
    () => { const x = place(); return { s: `${p} kommt ${BLANK} ${x}.`, a: "aus", why: "Woher? → <b>aus</b> (откъде)" }; },
    () => { const x = place(); return { s: `${p} wohnt ${BLANK} ${x}.`, a: "in", why: "Wo? → <b>in</b> (къде)" }; },
    () => { const x = place(); return { s: `Am Wochenende fährt ${p} ${BLANK} ${x}.`, a: "nach", why: "Wohin? (град/държава) → <b>nach</b>" }; },
    () => { const x = rnd(FIRMS); return { s: `${p} arbeitet ${BLANK} ${x}.`, a: "bei", why: "работя във фирма → <b>bei</b> + фирма" }; },
    () => ({ s: `${p} studiert ${BLANK} der Universität.`, a: "an", why: "университет → <b>an</b> der Universität" }),
    () => { const x = rnd(CITIES); return { s: `${p} studiert an der Universität ${BLANK} ${x}.`, a: "in", why: "в град → <b>in</b>" }; },
    () => { const x = rnd(COUNTRIES); return { s: `${BLANK} ${x} wohnen viele Menschen.`, a: "In", why: "Wo? → <b>in</b>" }; },
  ])();
  const full = t.s.replace(BLANK, t.a);
  const opts = t.a === "In" ? ["Aus", "In", "Nach", "Bei"] : ["aus", "in", "nach", "bei", "an"];
  return { kind: "mc", task: "Кой предлог?", prompt: `<div class="exs">${t.s}</div>`, options: opts, answer: t.a, say: full, full, keys: true,
    explain: `${t.why}. Запомни реда: <b>aus</b> (откъде) → <b>in</b> (къде) → <b>nach</b> (накъде); фирма → <b>bei</b>; университет → <b>an</b>.` };
}

// ── 11. Въпросителни думи (C15)
function genFrage() {
  const c = rnd(CITIES), n = rnd(["Anna", "Peter", "Maria", "Paul"]);
  const t = rnd([
    ["Wie", `heißen Sie? – Ich heiße ${n}.`, "как (се казвате)"], ["Woher", `kommst du? – Aus ${rnd(COUNTRIES)}.`, "откъде"],
    ["Wo", `wohnt er? – In ${c}.`, "къде"], ["Wohin", `fährst du? – Nach ${c}.`, "накъде"], ["Welche", "Sprachen sprichst du? – Deutsch und Englisch.", "кои/какви"],
    ["Was", "sind Sie von Beruf? – Ich bin Lehrerin.", "какво"], ["Wer", `trinkt Kaffee? – ${n}.`, "кой"], ["Wen", "besuchst du? – Meinen Bruder.", "кого (Akkusativ)"],
    ["Wie", "ist Ihre Telefonnummer? – 44 22.", "как (какъв е)"], ["Wie", "alt bist du? – Ich bin dreißig.", "на колко години"], ["Was", "kostet der Stuhl? – Dreißig Euro.", "колко (струва)"],
    ["Was", "machst du am Wochenende? – Ich wandere.", "какво"], ["Wo", "kann man Kaffee trinken? – In der Cafeteria.", "къде"], ["Welches", "Instrument spielen Sie? – Klavier.", "кое (das Instrument)"],
    ["Wie", "finden Sie Marburg? – Schön!", "как (намирате)"], ["Wann", "beginnt der Kurs? – Um neun Uhr.", "кога"],
  ]);
  const opts = shuffle([t[0], ...shuffle(["Wie", "Was", "Wo", "Woher", "Wohin", "Wer", "Wen", "Welche", "Wann"].filter((x) => x !== t[0])).slice(0, 3)]);
  const full = `${t[0]} ${t[1]}`;
  return { kind: "mc", task: "Коя въпросителна дума?", prompt: `<div class="exs">${BLANK} ${esc(t[1])}</div>`, options: opts, answer: t[0], say: full.split(" – ")[0], full, keys: true,
    explain: `<b>${t[0]}</b> = ${t[2]}. Виж отговора — той подсказва въпроса.` };
}

// ── 12. Was passt? глагол + съществително (A17 / C12)
const COLLOC = {
  spielen: ["Fußball", "Klavier", "Schach", "Karten", "Tennis", "Gitarre", "Volleyball", "Golf"],
  lesen: ["Bücher", "Zeitung", "Romane", "Krimis", "Gedichte"],
  bezahlen: ["Rechnungen", "die Rechnung", "einen Sprachkurs"],
  lernen: ["Sprachen", "Englisch", "Deutsch", "Mathematik", "Latein"],
  bekommen: ["Informationen", "einen Brief"],
  besuchen: ["Freunde", "einen Sprachkurs", "die Eltern"],
  trinken: ["Kaffee", "Bier", "Milch", "Kakao"],
  sammeln: ["Briefmarken", "Münzen", "Steine", "Muscheln", "Gartenzwerge"],
  schreiben: ["Computerprogramme", "Briefe", "Gedichte"],
  fahren: ["Auto", "Fahrrad", "Ski", "Motorrad"],
  tanzen: ["Salsa", "Tango", "Walzer"],
  hören: ["Musik", "Jazz", "Rockmusik", "klassische Musik"],
  machen: ["Yoga", "Gymnastik", "Sport", "eine Pause"],
};
function genColloc() {
  const verbs = Object.keys(COLLOC);
  if (Math.random() < 0.6) {
    const v = rnd(verbs), n = rnd(COLLOC[v]);
    const opts = shuffle([v, ...shuffle(verbs.filter((x) => x !== v && !COLLOC[x].includes(n))).slice(0, 3)]);
    return { kind: "mc", task: "Кой глагол пасва?", prompt: `<div class="exw">${esc(n)} ${BLANK}</div>`, options: opts, answer: v, item: verb(v), say: `${n} ${v}`, full: `${n} ${v}`, keys: true,
      explain: `<b>${esc(n)} ${v}</b> (${esc(verb(v)?.bg || "")}). Други с ${v}: ${COLLOC[v].filter((x) => x !== n).slice(0, 4).map(esc).join(", ")}.` };
  }
  const v = rnd(verbs), good = shuffle(COLLOC[v]).slice(0, 3);
  const otherV = rnd(verbs.filter((x) => x !== v)), bad = rnd(COLLOC[otherV].filter((x) => !COLLOC[v].includes(x)));
  const opts = shuffle([...good, bad]);
  return { kind: "mc", task: `Кое <b>не</b> може да се ${esc(verb(v)?.bg || v)}?`, prompt: `<div class="exw">Was kann man nicht ${v}?</div>`, options: opts, answer: bad, item: verb(v),
    say: `${bad} kann man nicht ${v}.`, full: `${bad} kann man nicht ${v}.`, keys: true,
    explain: `<b>${esc(bad)}</b> не се ${v}, а се <b>${otherV}</b>: ${esc(bad)} ${otherV}. Останалите пасват: ${good.map((g) => esc(g) + " " + v).join(", ")}.` };
}

// ── 13. Антоними (A12 / A13)
const ANTO = [["neu", "alt"], ["schön", "hässlich"], ["modern", "unmodern"], ["bequem", "unbequem"], ["klein", "groß"], ["teuer", "billig"], ["praktisch", "unpraktisch"], ["interessant", "langweilig"], ["hell", "dunkel"], ["zufrieden", "unzufrieden"], ["laut", "leise"], ["warm", "kalt"], ["gut", "schlecht"], ["schwer", "leicht"]];
function genAnto() {
  const [a, b] = rnd(ANTO.filter((p) => p[0] !== "zufrieden")), flip = Math.random() < 0.5, x = flip ? b : a, y = flip ? a : b;
  const it = rnd(objPool(THINGS)), pron = { der: "er", die: "sie", das: "es" }[it.art];
  const opts = shuffle([y, ...shuffle(ANTO.flat().filter((w) => w !== x && w !== y)).slice(0, 3)]);
  const full = `${cap(FORMS[it.art].def)} ${it.de} ist nicht ${x}. ${cap(pron)} ist ${y}.`;
  return { kind: "mc", task: "Обратното (антоним)", prompt: `<div class="exs">${cap(FORMS[it.art].def)} ${esc(it.de)} ist nicht ${esc(x)}. ${cap(pron)} ist ${BLANK}.</div>`, options: opts, answer: y, say: full, full, keys: true,
    explain: `<b>${x}</b> ↔ <b>${y}</b>. 💡 <b>un-</b> = не-: bequem → unbequem, praktisch → unpraktisch.` };
}

// ── 14. du / ihr / Sie (A24)
const FORMAL_Q = [["spielen", "Welches Instrument {v} {p}?"], ["finden", "Wie {v} {p} Marburg?"], ["fahren", "{V} {p} nach München?"], ["können", "{V} {p} gut singen?"], ["sprechen", "Welche Sprache {v} {p} zu Hause?"],
  ["lernen", "{V} {p} auch Deutsch?"], ["wohnen", "Wo {v} {p}?"], ["rauchen", "{V} {p}?"], ["machen", "Was {v} {p} am Wochenende?"], ["lesen", "Was {v} {p} gern?"], ["tanzen", "{V} {p} gern Tango?"],
  ["haben", "{V} {p} Geschwister?"], ["trinken", "Was {v} {p}?"], ["kommen", "Woher {v} {p}?"], ["essen", "Was {v} {p} gern?"], ["arbeiten", "Wo {v} {p}?"], ["sammeln", "{V} {p} Briefmarken?"]];
function genFormell() {
  const [vde, tpl] = rnd(FORMAL_Q), v = verb(vde);
  const target = rnd([["du", 1, "един приятел (Sg.)"], ["ihr", 4, "няколко приятели (Pl.)"]]);
  const fill = (vf, p) => tpl.replace("{v}", vf).replace("{V}", cap(vf)).replace("{p}", p);
  const formal = fill(v.forms[5], "Sie"), ans = v.forms[target[1]];
  const fullT = fill(ans, target[0]);
  const shown = tpl.replace("{v}", "§").replace("{V}", "§").replace("{p}", target[0]);
  const opts = shuffle([...new Set([ans, ...shuffle(v.forms.filter((f) => f !== ans))])].slice(0, 4));
  return { kind: "mc", task: `Кажи го на <b>${target[0]}</b> — ${target[2]}`, prompt: `<div class="meta">учтиво: <i>${esc(formal)}</i></div><div class="exs">${esc(shown).replace("§", BLANK)}</div>`,
    options: opts, answer: ans, item: v, say: fullT, full: fullT, keys: true,
    explain: `Sie → <b>-en</b> (${esc(v.forms[5])}); du → <b>-st</b> (${esc(v.forms[1])}); ihr → <b>-t</b> (${esc(v.forms[4])}). ${verbKind(v).includes("Сменя") ? "Внимание: " + verbKind(v) : ""}` };
}

// ── 15. gern / lieber (A20 / A21)
const GERN = [["fahren", "Auto"], ["spielen", "Fußball"], ["lernen", "Fremdsprachen"], ["sammeln", "Briefmarken"], ["lesen", "Romane"], ["hören", "Musik"], ["surfen", "im Internet"], ["trinken", "Bier"], ["tanzen", "Salsa"], ["kochen", ""], ["wandern", "im Gebirge"], ["fotografieren", "Landschaften"], ["machen", "Yoga"]];
function genGern() {
  const [a, b] = shuffle(GERN).slice(0, 2), va = verb(a[0]), vb = verb(b[0]);
  const q = `${cap(va.forms[1])} du gern ${a[1]}?`.replace("  ", " ").replace(" ?", "?");
  const ans = vb.forms[0];
  const full = `Nein, ich ${ans} lieber ${b[1]}.`.replace("  ", " ").replace(" .", ".");
  const opts = shuffle([...new Set([ans, vb.forms[1], vb.forms[2], vb.de])]);
  return { kind: "mc", task: `Отговори: предпочиташ <i>${esc(b[1] + " " + b[0])}</i>`, prompt: `<div class="exs">${esc(q)}<br>– Nein, ich ${BLANK} lieber ${esc(b[1])}.</div>`,
    options: opts, answer: ans, item: vb, say: full, full, keys: true,
    explain: `ich → <b>${esc(ans)}</b>. <b>gern</b> = обичам да; <b>lieber</b> = предпочитам; <b>am liebsten</b> = най-много обичам. Те стоят след глагола: ich ${esc(ans)} lieber …` };
}

// ── 16. Hier kann man … (A15)
const HIER = [["die Bibliothek", "Bücher lesen"], ["die Cafeteria", "Kaffee trinken"], ["die Sporthalle", "Volleyball spielen"], ["das Sekretariat", "Informationen bekommen"],
  ["die Verwaltung", "Rechnungen bezahlen"], ["das Sprachenzentrum", "Sprachkurse besuchen"], ["die Mensa", "etwas essen"], ["die Kantine", "etwas essen"]];
function genHier() {
  const [place, act] = rnd(HIER);
  const opts = shuffle([act, ...shuffle([...new Set(HIER.map((h) => h[1]))].filter((x) => x !== act)).slice(0, 3)]);
  const full = `Das ist ${place}. Hier kann man ${act}.`;
  const pIt = noun(place.split(" ")[1]);
  return { kind: "mc", task: "Какво може да се прави тук?", prompt: `<div class="exs">Das ist ${esc(place)}. Hier kann man ${BLANK}.</div><div class="meta">${esc(pIt?.bg || "")}</div>`,
    options: opts, answer: act, item: pIt, say: full, full, keys: true,
    explain: `<b>${esc(place)}</b> → ${esc(act)}. Шаблон: <i>Hier <b>kann</b> man … <b>инфинитив</b>.</i> (kann на 2-ро място, глаголът накрая)` };
}

// ── 17. Съюзи: denn / weil / aber / sondern (урок 5)
const CONJ = [
  ["Ich bleibe zu Hause", "ich bin müde", "ich müde bin", "оставам вкъщи / уморен съм"],
  ["Ich lerne Deutsch", "ich arbeite in Berlin", "ich in Berlin arbeite", "уча немски / работя в Берлин"],
  ["Er trinkt keinen Kaffee", "er mag Tee", "er Tee mag", "не пие кафе / харесва чай"],
  ["Wir kommen heute nicht", "wir haben keine Zeit", "wir keine Zeit haben", "не идваме / нямаме време"],
  ["Ich kann nicht drucken", "der Drucker ist kaputt", "der Drucker kaputt ist", "не мога да печатам / принтерът е развален"],
  ["Sie spielt Klavier", "sie liebt Musik", "sie Musik liebt", "свири на пиано / обича музика"],
  ["Ich fahre nach München", "ich spiele dort im Orchester", "ich dort im Orchester spiele", "пътувам за Мюнхен / свиря там в оркестър"],
  ["Er sammelt Münzen", "es ist interessant", "es interessant ist", "събира монети / интересно е"],
];
function genConjunctions() {
  const [a, normal, end, bg] = rnd(CONJ);
  const c = rnd(["denn", "weil"]);
  const right = `${a}, ${c} ${c === "denn" ? normal : end}.`, wrong = `${a}, ${c} ${c === "denn" ? end : normal}.`;
  if (Math.random() < 0.25) {
    const pairs = [["Ich trinke nicht Kaffee", "Tee"], ["Er spielt nicht Tennis", "Golf"], ["Das ist kein Auto", "ein Motorrad"], ["Ich lerne nicht Deutsch", "Englisch"]];
    const [x, y] = rnd(pairs), full = `${x}, sondern ${y}.`;
    return { kind: "mc", task: "aber или sondern?", prompt: `<div class="exs">${esc(x)}, ${BLANK} ${esc(y)}.</div>`, options: ["aber", "sondern", "denn", "und"], answer: "sondern", say: full, full, keys: true,
      explain: `След <b>nicht/kein</b> и замяна („не …, а …“) → <b>sondern</b>. aber = „но“ без замяна.` };
  }
  return { kind: "mc", task: `Кое е правилно с <b>${c}</b>?`, prompt: `<div class="meta">${esc(bg)}</div>`, options: shuffle([right, wrong]), answer: right, say: right, full: right, keys: true,
    explain: c === "denn" ? "<b>denn</b> не пипа словореда: подлог → глагол (… denn ich <b>bin</b> müde)." : "<b>weil</b> изпраща глагола <b>най-накрая</b> (… weil ich müde <b>bin</b>)." };
}

// ── 18. Цени на слух (A6)
function genPreis() {
  const PRICES = { Bürostuhl: [30, 149, 299], Drucker: [99, 149, 269], Computer: [599, 691, 1299], Bildschirm: [149, 299, 189], Lampe: [19, 34, 49], Laptop: [599, 899, 1299],
    Schreibtisch: [75, 149, 299], Regal: [49, 75, 99], Kaffeemaschine: [29, 49, 99], Papierkorb: [2, 5, 9], Scanner: [99, 140], Stuhl: [30, 49, 75], Bürolampe: [34, 29], Computertisch: [29, 59], Kugelschreiber: [1, 2, 4] };
  const name = rnd(Object.keys(PRICES)), it = noun(name), eur = rnd(PRICES[name]), ct = rnd([0, 0, 95, 99, 98, 85, 59, 50, 90]);
  const spoken = `${num2de(eur)} Euro${ct ? " " + num2de(ct) : ""}`, shown = `${eur},${String(ct).padStart(2, "0")} €`;
  const full = `${cap(FORMS[it.art].def)} ${it.de} kostet ${spoken}.`;
  return { kind: "type", task: "Чуй цената и я напиши (напр. 49,98)", prompt: `<button class="bigplay" data-say="${esc(full)}">${SPK}<span>чуй пак</span></button><div class="meta">Was kostet ${FORMS[it.art].def} ${esc(it.de)}?</div>`,
    answer: shown, accept: (v) => { const m = v.replace(/[€\s]/g, "").replace(".", ","); const [e, c = "00"] = m.split(","); return +e === eur && +(c.padEnd(2, "0")) === ct; },
    autoSay: full, item: it, say: full, full, hint: "напр. 49,98",
    explain: `<b>${shown}</b> = ${esc(spoken)}. Казва се: <i>евро</i> + <i>центове</i> без „und“ между тях. Числата 21–99: единици + und + десетици (neun<b>und</b>vierzig).` };
}

// ── 19. Ударение (A18)
const STRESS = [["A|bend", 0], ["Bü|cher", 0], ["Lam|pe", 0], ["Na|me", 0], ["Dru|cker", 0], ["Zim|mer", 0], ["Zei|tung", 0], ["se|hen", 0], ["ar|bei|ten", 0], ["fah|ren", 0], ["schrei|ben", 0],
  ["Fuß|ball", 0], ["Brief|mar|ken", 0], ["Fax|ge|rät", 0], ["Wör|ter|buch", 0], ["Schreib|tisch", 0], ["Ku|gel|schrei|ber", 0], ["Blei|stift", 0],
  ["Kaf|fee", 1], ["Bü|ro", 1], ["Stu|dent", 1], ["Do|ku|ment", 2], ["Ter|min", 1], ["U|ni|ver|si|tät", 4], ["Bib|li|o|thek", 3], ["Kaf|fee|ma|schi|ne", 1], ["Bü|ro|stuhl", 1], ["Ter|min|ka|len|der", 1],
  ["stu|die|ren", 1], ["te|le|fo|nie|ren", 3], ["fo|to|gra|fie|ren", 3], ["be|su|chen", 1], ["be|kom|men", 1], ["be|zah|len", 1], ["ver|ste|hen", 1], ["Mu|sik", 1], ["Po|li|zei", 2], ["Fa|mi|lie", 1], ["Ge|schich|te", 1], ["Ma|the|ma|tik", 3]];
function genAkzent() {
  const [w, i] = rnd(STRESS), syl = w.split("|"), word = syl.join("");
  const opts = syl.map((x, k) => syl.map((y, j) => (j === k ? y.toUpperCase() : y.toLowerCase())).join("·"));
  const ans = opts[i];
  const rule = i === 0 ? (word.length > 9 || /ball|buch|tisch|stift|marken|gerät/.test(word) ? "сложна дума → ударението е отляво" : "основно правило → ударението е на първата сричка")
    : /ieren$/.test(word) ? "глаголите на -ieren → ударение на -IE-" : /^(be|ge|ver|er|ent)/.test(word.toLowerCase()) ? "представките be-/ver- не се ударяват" : "чужда дума → ударението е отдясно";
  return { kind: "mc", task: "Къде е ударението? (чуй след отговора)", prompt: `<div class="exw">${esc(word)}</div>`, options: opts, answer: ans, say: word, full: word, keys: true,
    explain: `<b>${esc(ans)}</b> — ${rule}.` };
}

// ── 20. Четене: диалози (вдъхновени от учебника) + вярно/невярно
const DIALOGS = [
  { title: "Първи ден в офиса", lines: [
    ["Frau Berger", "Guten Morgen! Suchen Sie etwas?"], ["Herr Koch", "Ja, mein Büro. Ich bin neu hier. Mein Name ist Koch."], ["Frau Berger", "Herzlich willkommen, Herr Koch! Ich bin Sabine Berger, die Sekretärin."],
    ["Frau Berger", "Kommen Sie, hier ist Ihr Zimmer. Da sind der Schreibtisch, der Computer und das Telefon."], ["Herr Koch", "Das Zimmer ist hell und schön. Aber es gibt keinen Drucker."],
    ["Frau Berger", "Der Drucker steht im Sekretariat. Vielleicht trinken wir später zusammen Kaffee?"], ["Herr Koch", "Gerne! Bis später."]],
    qs: [["Herr Koch ist neu im Büro.", true, 1], ["Frau Berger ist Lehrerin.", false, 2], ["Im Zimmer gibt es einen Computer.", true, 3], ["Das Zimmer ist dunkel.", false, 4], ["Im Zimmer steht ein Drucker.", false, 4], ["Sie trinken später Kaffee.", true, 5]] },
  { title: "Проблем с принтера", lines: [
    ["Frau Lang", "Hallo, Herr Wolf, wie geht es?"], ["Herr Wolf", "Danke, gut. Aber ich habe ein Problem. Mein Drucker geht nicht."], ["Frau Lang", "Was? Das ist doch ein neuer Drucker! Und der Computer?"],
    ["Herr Wolf", "Der Computer funktioniert. Das Telefon auch. Nur der Drucker ist kaputt."], ["Frau Lang", "Und die Lampe? Sie ist sehr alt."], ["Herr Wolf", "Die Lampe funktioniert gut."], ["Frau Lang", "Gut, ich frage gleich den Techniker."]],
    qs: [["Herr Wolf hat ein Problem.", true, 1], ["Der Drucker ist alt.", false, 2], ["Der Computer funktioniert nicht.", false, 3], ["Das Telefon funktioniert.", true, 3], ["Die Lampe ist neu.", false, 4], ["Frau Lang fragt den Techniker.", true, 6]] },
  { title: "В кафетерията", lines: [
    ["Frau Lang", "Was trinken Sie, Herr Wolf?"], ["Herr Wolf", "Einen Tee, bitte. Ich trinke keinen Kaffee."], ["Frau Lang", "Was machen Sie am Wochenende?"],
    ["Herr Wolf", "Ich fahre nach Hamburg. Dort spiele ich Gitarre in einer Band."], ["Frau Lang", "Toll! Ich spiele kein Instrument, aber ich singe gern."], ["Herr Wolf", "Spielen Sie auch Fußball?"],
    ["Frau Lang", "Nein, ich spiele lieber Tennis. Und ich rauche nicht."], ["Herr Wolf", "Ich auch nicht. Ich bin Nichtraucher."]],
    qs: [["Herr Wolf trinkt Kaffee.", false, 1], ["Am Wochenende fährt Herr Wolf nach Hamburg.", true, 3], ["Herr Wolf spielt Klavier.", false, 3], ["Frau Lang singt gern.", true, 4], ["Frau Lang spielt lieber Tennis.", true, 6], ["Herr Wolf raucht.", false, 7]] },
];
let dialogIdx = 0;
function genDialogQ(dlg, k) {
  const [st, ok, line] = dlg.qs[k];
  const html = dlg.lines.map(([who, t], i) => `<div class="dl"><b>${esc(who)}:</b> ${sentHTML(t, "", null).replace('<div class="sbg" title="Посочи или цъкни, за да видиш превода"></div>', "")}</div>`).join("");
  return { kind: "mc", task: `Прочети/чуй диалога: „${esc(dlg.title)}“. Вярно или невярно?`, prompt: `<details class="dlg" open><summary>Диалог (посочи дума за превод · 🔊 за звук)</summary>${html}<button class="btn" data-play-dlg="1" style="margin-top:6px">▶ Пусни целия диалог</button></details><div class="exs" style="margin-top:12px">${esc(st)}</div>`,
    options: ["richtig ✓", "falsch ✗"], answer: ok ? "richtig ✓" : "falsch ✗", say: st, keys: true, dlg,
    explain: `В диалога: <i>„${esc(dlg.lines[line][1])}“</i> → ${ok ? "вярно" : "невярно"}.` };
}

// ── Тренирай думата: поредица задачи за една дума
function genWordTraining(it) {
  const qs = [], exs = examplesFor(it).filter((e) => e[0] !== it.de);
  const sameType = ITEMS.filter((o) => o.type === it.type && o !== it && o.bg !== it.bg);
  // 1. чуй → превод
  qs.push({ kind: "mc", task: "Чуй думата. Какво значи?", prompt: `<button class="bigplay" data-say="${esc(deFull(it))}">${SPK}<span>чуй пак</span></button>`, autoSay: deFull(it),
    options: shuffle([it.bg, ...shuffle(sameType).slice(0, 3).map((o) => o.bg)]), answer: it.bg, item: it, say: deFull(it), keys: true,
    explain: `${deHTML(it)} = <b>${esc(it.bg)}</b>` });
  if (it.type === "noun" && ["der", "die", "das"].includes(it.art)) {
    qs.push({ kind: "mc", task: "Кой е членът?", prompt: `<div class="exw">${BLANK} ${esc(it.de)}</div>`, options: ["der", "die", "das"], answer: it.art, item: it, say: deFull(it), keys: true,
      explain: `${artTag(it.art)} ${esc(it.de)} — ${GENDER_BG[it.art]}. ${genderHint(it)}` });
    if (it.pl && it.pl !== it.de) {
      const fakes = [...new Set([it.de + "e", it.de + "en", it.de + "s", it.de + "er", deUml(it.pl) !== it.pl ? deUml(it.pl) : it.de + "n"])].filter((f) => f !== it.pl);
      qs.push({ kind: "mc", task: "Кое е множественото число?", prompt: `<div class="exw">${deHTML(it)} → die ${BLANK}</div>`, options: shuffle([it.pl, ...shuffle(fakes).slice(0, 3)]), answer: it.pl, item: it, say: "die " + it.pl, keys: true,
        explain: `die <b>${esc(it.pl)}</b> — ${pluralRule(it.de, it.pl)}.` });
    }
    if (it.pl) {
      const f = FORMS[it.art];
      qs.push({ kind: "mc", task: "Избери правилната форма (Akkusativ).", prompt: `<div class="exs">Ich brauche ${BLANK} ${esc(weakN(it))}.</div>`, options: [...new Set([f.indAcc, "ein", "eine", "einen"])], answer: f.indAcc, item: it,
        say: `Ich brauche ${f.indAcc} ${weakN(it)}.`, full: `Ich brauche ${f.indAcc} ${weakN(it)}.`, keys: true,
        explain: `brauchen → Akkusativ. ${artTag(it.art)} → <b>${f.indAcc}</b>${it.art === "der" ? " (мъжки род: ein → einen)" : " (не се променя)"}.` });
    }
  }
  if (it.type === "verb") {
    shuffle([1, 2, 3, 4, 0, 5]).slice(0, 4).forEach((si) => {
      const sp = ["ich", "du", "er", "wir", "ihr", "sie"][si], ans = it.forms[si];
      qs.push({ kind: "type", task: `Спрегни <b>${esc(it.de)}</b>`, prompt: `<div class="exw">${cap(sp)} ${BLANK}</div><div class="meta">${esc(it.bg)}</div>`, answer: ans, accept: (v) => sameDe(v, ans) || sameDe(v, sp + " " + ans),
        item: it, say: `${sp} ${ans}`, full: `${cap(sp)} ${ans}`, explain: `${sp} → <b>${esc(ans)}</b>. ${verbKind(it)}<div class="exconj">${conjTable(it)}</div>` });
    });
  }
  if (it.type === "adj" && OPPOSITE[it.de]) {
    const opp = OPPOSITE[it.de];
    qs.push({ kind: "mc", task: "Кое е обратното?", prompt: `<div class="exw">${esc(it.de)} ↔ ${BLANK}</div>`, options: shuffle([opp, ...shuffle(ANTO.flat().filter((w) => w !== opp && w !== it.de)).slice(0, 3)]), answer: opp, item: it, say: `${it.de}, ${opp}`, keys: true,
      explain: `<b>${esc(it.de)}</b> ↔ <b>${esc(opp)}</b>` });
  }
  // попълни празното от всеки пример
  const f = itemForms(it);
  exs.forEach(([de, bg]) => {
    const target = (de.match(WORD_RE) || []).find((t) => f.has(t.toLowerCase()));
    if (!target) return;
    const distract = shuffle([...f].filter((x) => x !== target.toLowerCase())).slice(0, 2);
    const others = shuffle(ITEMS.filter((o) => o.type === it.type && o !== it)).slice(0, 4).map((o) => (o.type === "verb" ? o.forms[2] : o.de));
    const opts = shuffle([...new Set([target, ...distract.map((d) => (target[0] === target[0].toUpperCase() ? cap(d) : d)), ...others])].slice(0, 4));
    if (!opts.includes(target)) opts[0] = target;
    const blank = esc(de).replace(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${target}(?![A-Za-zÄÖÜäöüß])`), `$1${BLANK}`);
    qs.push({ kind: "mc", task: "Попълни изречението", prompt: `<div class="exs">${blank}</div><div class="meta">${esc(bg)}</div>`, options: shuffle(opts), answer: target, item: it, say: de, full: de, bg, keys: true,
      explain: `Правилната форма е <b>${esc(target)}</b>.${it.type === "verb" ? " " + verbKind(it) : ""}` });
  });
  // подреди един пример
  const ord = exs.find(([de]) => de.split(" ").length >= 3 && de.split(" ").length <= 9);
  if (ord) {
    const toks = ord[0].split(/\s+/); let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === ord[0]; n++) sh = shuffle(toks);
    qs.push({ kind: "order", task: "Подреди изречението", prompt: `<div class="meta" style="font-size:16px">${esc(ord[1])}</div>`, toks, sh, answer: ord[0], item: it, say: ord[0], full: ord[0], bg: ord[1],
      explain: "Глаголът е на 2-ро място (във въпрос „да/не“ — на 1-во); вторият глагол — накрая." });
  }
  // напиши думата
  qs.push({ kind: "type", task: "Напиши на немски" + (it.type === "noun" && ["der", "die", "das"].includes(it.art) ? " (с члена)" : ""), prompt: `<div class="mid">${esc(it.bg)}</div>`, answer: deFull(it),
    accept: (v) => sameDe(v, deFull(it)) || (it.type !== "noun" && sameDe(v, it.de)), item: it, say: deFull(it), full: deFull(it), explain: `${deHTML(it)} <span class="tr" style="display:inline">[${esc(translit(deFull(it)))}]</span>` });
  return qs;
}

// ── каталог
const EX_TYPES = [
  { k: "art", skill: "Граматика", ic: "🎨", t: "der · die · das", d: "Родът + правила и подсказки защо", gen: genArt },
  { k: "einkein", skill: "Граматика", ic: "🔢", t: "ein / eine / kein / keine", d: "„Im Büro ist ein Computer / kein Drucker“ (A5)", gen: genEinKein },
  { k: "akk", skill: "Граматика", ic: "🎯", t: "Nominativ / Akkusativ", d: "Ich trinke einen Kaffee · der → den", gen: genAkk },
  { k: "poss", skill: "Граматика", ic: "👤", t: "mein, dein, sein, ihr…", d: "Притежание (C4, C5)", gen: genPoss },
  { k: "ersiees", skill: "Граматика", ic: "🔁", t: "er, sie, es за предмети", d: "Ist der Computer neu? – Nein, er ist alt. (C6)", gen: genErSieEs },
  { k: "nichtkein", skill: "Граматика", ic: "🚫", t: "nicht или kein?", d: "Отрицание (C13)", gen: genNichtKein },
  { k: "praep", skill: "Граматика", ic: "📍", t: "aus, in, nach, bei, an", d: "Откъде, къде, накъде (C14)", gen: genPraep },
  { k: "conj", skill: "Глаголи и словоред", ic: "⚙️", t: "Спрежение", d: "Всички глаголи от курса (C9, C10)", gen: genConj },
  { k: "formell", skill: "Глаголи и словоред", ic: "🤝", t: "Sie → du / ihr", d: "Как го казват студентите (A24)", gen: genFormell },
  { k: "gern", skill: "Глаголи и словоред", ic: "❤️", t: "gern / lieber", d: "Fährst du gern Auto? – Nein, ich spiele lieber … (A21)", gen: genGern },
  { k: "modal", skill: "Глаголи и словоред", ic: "🧩", t: "Модален глагол: подреди", d: "Hier kann man Bücher lesen. (A16)", gen: genModalOrder },
  { k: "pos2", skill: "Глаголи и словоред", ic: "2️⃣", t: "Глаголът на 2-ро място", d: "Am Montag fährt Herr Meier Motorrad. (A28)", gen: genPos2 },
  { k: "konj", skill: "Глаголи и словоред", ic: "🔗", t: "denn, weil, sondern", d: "Словоред след съюзите", gen: genConjunctions },
  { k: "colloc", skill: "Думи и употреба", ic: "🧲", t: "Was passt? / Кое не пасва?", d: "Rechnungen bezahlen, Fußball spielen (A17, C12)", gen: genColloc },
  { k: "anto", skill: "Думи и употреба", ic: "↔️", t: "Антоними", d: "Der Computer ist nicht neu. Er ist alt. (A12, A13)", gen: genAnto },
  { k: "hier", skill: "Думи и употреба", ic: "🏛", t: "Hier kann man …", d: "Bibliothek, Mensa, Sekretariat… (A14, A15)", gen: genHier },
  { k: "frage", skill: "Думи и употреба", ic: "❓", t: "Въпросителни думи", d: "wie, was, wo, woher, wohin, wer, wen… (C15)", gen: genFrage },
  { k: "dialog", skill: "Четене и слушане", ic: "💬", t: "Диалози: вярно / невярно", d: "3 диалога в стила на учебника (A1, A8, A22)", gen: null },
  { k: "preis", skill: "Четене и слушане", ic: "💶", t: "Цени на слух", d: "Was kostet der Bürostuhl? (A6)", gen: genPreis },
  { k: "akzent", skill: "Четене и слушане", ic: "🎵", t: "Ударение", d: "Къде е ударението? (A18)", gen: genAkzent },
];


// ═════ Kapitel 3 и урок 7–8 ═════
const whyOf = (full, word) => { const toks = full.match(WORD_RE) || []; const i = toks.findIndex((t) => t === word); return i >= 0 && typeof XP !== "undefined" ? XP.explain(full, i).html || "" : ""; };
const ADJ_EX = [["neu", "нов"], ["alt", "стар"], ["groß", "голям"], ["klein", "малък"], ["schön", "хубав"], ["modern", "модерен"], ["bequem", "удобен"], ["teuer", "скъп"], ["billig", "евтин"], ["praktisch", "практичен"], ["hell", "светъл"], ["weich", "мек"], ["hart", "твърд"], ["dunkel", "тъмен"]];
const adjF = (b, e) => (!e ? b : b === "teuer" ? "teur" + e : b === "dunkel" ? "dunkl" + e : b + e);
const HOTEL = ["Fernseher", "Bett", "Handtuch", "Spiegel", "Sessel", "Wecker", "Haartrockner", "Dusche", "Minibar", "Zimmersafe", "Kopfkissen", "Telefon", "Schreibtisch", "Lampe", "Radio", "Balkon", "Internetanschluss", "Bad", "Doppelbett"];
// ── окончания на прилагателни (A16 / A17)
function genAdjEnd() {
  const it = rnd(objPool([...THINGS, ...HOTEL].filter((x, i, a) => a.indexOf(x) === i))), g = it.art;
  const SPECIAL = { bequem: ["Stuhl", "Sessel", "Bett", "Bürostuhl", "Doppelbett"], weich: ["Bett", "Kopfkissen", "Sessel", "Handtuch"], hart: ["Bett", "Kopfkissen", "Stuhl", "Sessel"],
    hell: ["Lampe", "Zimmer", "Büro", "Wohnung", "Bürolampe"], dunkel: ["Zimmer", "Büro", "Wohnung", "Schrank", "Tisch", "Brille"], praktisch: OFFICE };
  const [ab, abg] = rnd(ADJ_EX.filter(([x]) => !SPECIAL[x] || SPECIAL[x].includes(it.de)));
  const mode = rnd(["nomDef", "akkInd", "akkInd", "nomInd", "akkDef"]);
  const D = { nomDef: [FORMS[g].def, { der: "e", die: "e", das: "e" }[g]], akkDef: [FORMS[g].acc, { der: "en", die: "e", das: "e" }[g]], nomInd: [FORMS[g].ind, { der: "er", die: "e", das: "es" }[g]], akkInd: [FORMS[g].indAcc, { der: "en", die: "e", das: "es" }[g]] }[mode];
  const np = `${D[0]} ${adjF(ab, D[1])} ${it.de}`;
  const frame = { nomDef: [`Ist ___ kaputt?`, (x) => `Ist ${x} kaputt?`], akkDef: [`Ich finde ___ sehr schön.`, (x) => `Ich finde ${x} sehr schön.`], nomInd: [`Das ist ___.`, (x) => `Das ist ${x}.`], akkInd: [`${rnd(["Ich brauche", "Wir möchten", "Er hat", "Sie sucht"])} ___.`, null] }[mode];
  const lead = frame[0].replace(" ___.", "").replace(" ___ ", " ").replace(/\?$/, "");
  const full = frame[1] ? frame[1](np) : frame[0].replace("___", np);
  const arts = mode.endsWith("Def") ? [FORMS[g].def, FORMS[g].acc] : [FORMS[g].ind, FORMS[g].indAcc];
  const variants = new Set([np]);
  for (const a of arts) for (const e of ["e", "en", "er", "es"]) variants.add(`${a} ${adjF(ab, e)} ${it.de}`);
  const opts = shuffle([np, ...shuffle([...variants].filter((v) => v !== np)).slice(0, 3)]);
  return { kind: "mc", task: `Попълни: <b>${ab}</b> (${abg}) + <b>${esc(it.de)}</b>`, prompt: `<div class="exs">${esc(frame[0]).replace("___", BLANK)}</div><div class="meta">${art(it)} ${esc(it.de)} · ${mode.startsWith("nom") ? "Nominativ (кой/какво е?)" : "Akkusativ (какво?)"}</div>`,
    options: opts, answer: np, item: it, say: full, full, keys: true,
    explain: `${whyOf(full, D[0])}<hr>${whyOf(full, adjF(ab, D[1]))}` };
}
const art = (it) => artTag(it.art);
// ── es gibt + Akkusativ, im / in der (A2, A11)
function genGibt() {
  const it = rnd(objPool(HOTEL)), f = FORMS[it.art];
  if (Math.random() < 0.3) {
    const place = rnd([["Zimmer", "im"], ["Bad", "im"], ["Hotel", "im"], ["Dusche", "in der"], ["Sauna", "in der"], ["Tiefgarage", "in der"], ["Schwimmbad", "im"], ["Restaurant", "im"]]);
    const full = `Wir sind ${place[1]} ${place[0]}.`, pi = noun(place[0]);
    return { kind: "mc", task: "im или in der? (къде?)", prompt: `<div class="exs">Wir sind ${BLANK} ${esc(place[0])}.</div><div class="meta">${pi ? art(pi) + " " + esc(pi.de) : ""}</div>`, options: ["im", "in der", "in die", "ins"], answer: place[1], say: full, full, keys: true,
      explain: `<b>Къде?</b> → Dativ. ${pi ? art(pi) : ""} → ${place[1] === "im" ? "der/das → <b>dem</b>, а in + dem = <b>im</b>" : "die → <b>der</b> в Dativ → <b>in der</b>"}. (ins = in das е за „накъде?“)` };
  }
  const neg = Math.random() < 0.4, ans = neg ? f.negAcc : f.indAcc;
  const s = `Im Zimmer gibt es ${BLANK} ${esc(it.de)}.`, full = `Im Zimmer gibt es ${ans} ${it.de}.`;
  return { kind: "mc", task: `es gibt + Akkusativ${neg ? " (няма)" : ""}`, prompt: `<div class="exs">${s}</div><div class="meta">${art(it)} ${esc(it.de)} = ${esc(it.bg)}</div>`,
    options: neg ? ["kein", "keine", "keinen"] : ["ein", "eine", "einen"], answer: ans, item: it, say: full, full, keys: true, explain: whyOf(full, ans) };
}
// ── Ich kann nicht … (A15)
const CANT = [["Meine Kreditkarte ist weg.", "bezahlen"], ["Die Dusche ist kaputt.", "duschen"], ["Der Fernseher geht nicht.", "fernsehen"], ["Das Bett ist zu hart.", "schlafen"], ["Der Sessel ist nicht stabil.", "sitzen"],
  ["Im Zimmer gibt es keinen Schreibtisch.", "arbeiten"], ["Das Telefon funktioniert nicht.", "telefonieren"], ["Die Lampe ist kaputt.", "lesen"], ["Es gibt keine Tiefgarage.", "parken"], ["Ich habe keinen Internetanschluss.", "surfen"], ["Mein Zimmerschlüssel ist weg.", "öffnen"], ["Der Drucker ist kaputt.", "drucken"]];
function genKannNicht() {
  const [sit, v] = rnd(CANT), vi = verb(v);
  const tail = { öffnen: "die Tür nicht", parken: "mein Auto hier nicht", surfen: "nicht im Internet" }[v] || "nicht";
  const full = `${sit} Ich kann ${tail} ${v}.`;
  const shown = `${sit} Ich kann ${tail} ___.`;
  const opts = shuffle([v, ...shuffle(CANT.map((c) => c[1]).filter((x) => x !== v)).slice(0, 3)]);
  return { kind: "mc", task: "Какво не можеш да правиш? (A15)", prompt: `<div class="exs">${esc(shown).replace("___", BLANK)}</div>`, options: opts, answer: v, item: vi, say: full, full, keys: true,
    explain: `${esc(sit)} → не мога да <b>${esc(vi ? vi.bg : v)}</b>.<br>${whyOf(full, v)}` };
}
// ── Was kann man wo? (A18)
const CITY = [["übernachten", "das Hotel"], ["etwas essen", "das Restaurant"], ["sein Auto parken", "der Parkplatz"], ["einen Film sehen", "das Kino"], ["studieren", "die Universität"], ["berühmte Bilder bewundern", "das Museum"],
  ["eine Aspirintablette kaufen", "die Apotheke"], ["eine Oper sehen", "die Oper"], ["eine Tasse Kaffee trinken", "das Café"], ["Geld abheben", "die Bank"], ["Briefmarken kaufen", "die Post"], ["Lebensmittel kaufen", "der Supermarkt"],
  ["Informationen bekommen", "die Touristeninformation"], ["Hier regiert der Bürgermeister", "das Rathaus"], ["Hier halten Züge", "der Bahnhof"]];
function genStadt() {
  const [act, place] = rnd(CITY), opts = shuffle([place, ...shuffle(CITY.map((c) => c[1]).filter((x) => x !== place)).slice(0, 3)]);
  const pi = noun(place.split(" ")[1]);
  const q = /^Hier /.test(act) ? `${act}.` : `Hier kann man ${act}.`;
  return { kind: "mc", task: "Къде е това? (A18)", prompt: `<div class="exs">${esc(q)}</div>`, options: opts, answer: place, item: pi, say: `${q} ${place}`, full: q, keys: true,
    explain: `${esc(place)}${pi ? " = " + esc(pi.bg) : ""}. В града: <i>In der Stadt gibt es ${esc(FORMS[pi?.art || "das"].indAcc)} ${esc(place.split(" ")[1])}.</i> (es gibt + Akkusativ)` };
}
// ── Работно време (A20–A22)
const PLACES_T = [["das Museum", 9, 17, "Montag"], ["die Pinakothek", 10, 18, "Montag"], ["die Bibliothek", 8, 20, "Sonntag"], ["das Kartoffelmuseum", 11, 18, "Montag"], ["die Post", 9, 18, "Sonntag"], ["die Bank", 9, 16, "Samstag"]];
const DAY_DE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
function genZeit() {
  const [p, a, b, closed] = rnd(PLACES_T), P = cap(p);
  const open = { Montag: "Dienstag bis Sonntag", Sonntag: "Montag bis Samstag", Samstag: "Montag bis Freitag" }[closed];
  const card = `<div class="ocard"><b>${esc(P)}</b><div>Öffnungszeiten: ${open}, ${a}.00 bis ${b}.00 Uhr</div><div>${esc(closed)}: geschlossen</div></div>`;
  const t = rnd([
    { q: `Wann öffnet ${p}?`, ans: `Um ${a} Uhr.`, opts: [`Um ${a} Uhr.`, `Um ${b} Uhr.`, `Von ${a} bis ${b} Uhr.`, `Am ${closed}.`], why: "<b>Wann öffnet …?</b> → точен час → <b>um</b> + час." },
    { q: `Wann schließt ${p}?`, ans: `Um ${b} Uhr.`, opts: [`Um ${b} Uhr.`, `Um ${a} Uhr.`, `Von ${a} bis ${b} Uhr.`, `Am ${closed}.`], why: "<b>Wann schließt …?</b> → точен час → <b>um</b> + час." },
    { q: `Wie lange ist ${p} geöffnet?`, ans: `Von ${a} bis ${b} Uhr.`, opts: [`Von ${a} bis ${b} Uhr.`, `Um ${a} Uhr.`, `Um ${b} Uhr.`, `Am ${closed}.`], why: "<b>Wie lange?</b> → период → <b>von … bis</b>." },
    { q: `Wann ist ${p} geschlossen?`, ans: `${closed.toLowerCase()}s (jeden ${closed}).`, opts: [`${closed.toLowerCase()}s (jeden ${closed}).`, `Um ${b} Uhr.`, `Von ${a} bis ${b} Uhr.`, `täglich.`], why: `Всеки ${closed} → <b>${closed.toLowerCase()}s</b> (с малка буква и -s) = jeden ${closed}.` },
  ]);
  return { kind: "mc", task: "Прочети работното време (A20–A22)", prompt: `${card}<div class="exs" style="margin-top:10px">${esc(t.q)}</div>`, options: shuffle([...new Set(t.opts)]), answer: t.ans, say: `${t.q} ${t.ans}`, full: t.q, keys: true,
    explain: `${t.why} <b>um</b> 9 Uhr = точно · <b>gegen</b> 9 Uhr = около · <b>von</b> 9 <b>bis</b> 17 Uhr = период · <b>am</b> Montag = в един понеделник · <b>montags</b> = всеки понеделник.` };
}
// ── Разделими глаголи: подреди
const SEP_T = [["ankommen", "Der Zug", 2, "um zehn Uhr"], ["abfahren", "Der Bus", 2, "um acht Uhr"], ["mitfahren", "Meine Schwester", 2, "morgen"], ["fernsehen", "ich", 0, "am Abend"], ["einladen", "Wir", 3, "unsere Freunde"],
  ["teilnehmen", "Er", 2, "am Wettbewerb"], ["abheben", "Ich", 0, "Geld"], ["ausfüllen", "Sie", 5, "das Formular"], ["nachdenken", "Ich", 0, "noch einmal"], ["einrichten", "Wir", 3, "das Büro"], ["vorlesen", "Die Mutter", 2, "ein Buch"], ["wegfahren", "Wir", 3, "am Wochenende"]];
function genTrennbar() {
  const [vde, subj, si, rest] = rnd(SEP_T), v = verb(vde); if (!v) return genConj();
  const [stem, pre] = v.forms[si].split(" ");
  const front = subj === "ich" ? ["Am Abend", stem, "ich", pre + "."] : null;
  const toks = front || [cap(subj), stem, ...rest.split(" "), pre + "."];
  if (front) toks.splice(0, 4, "Am", "Abend", stem, "ich", pre + ".");
  const sentence = toks.join(" ");
  let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  return { kind: "order", task: `Разделим глагол: <b>${esc(vde)}</b> (${esc(v.bg)})`, prompt: `<div class="meta" style="font-size:15px">${esc(vde)} = ${esc(pre)} + ${esc(vde.slice(pre.length))}: представката отива накрая</div>`, toks, sh, answer: sentence, item: v, say: sentence, full: sentence,
    explain: `Спрегнатата част (<b>${esc(stem)}</b>) е на <b>2-ро място</b>, а представката (<b>${esc(pre)}</b>) отива <b>в самия край</b>. ${esc(vde)} → ${esc(stem)} … ${esc(pre)}.` };
}
// ── Formulieren Sie Fragen (A3)
const QF = [["haben", "du", 1, "Fernseher"], ["haben", "Sie", 5, "Computer"], ["brauchen", "ihr", 4, "Radio"], ["möchten", "du", 1, "Fahrrad"], ["haben", "ihr", 4, "Auto"], ["möchten", "Sie", 5, "Tasse"],
  ["brauchen", "du", 1, "Stuhl"], ["haben", "Sie", 5, "Saxofon"], ["möchten", "Sie", 5, "Zeitung"], ["brauchen", "Sie", 5, "Schreibtisch"], ["haben", "du", 1, "Kreditkarte"], ["möchten", "Sie", 5, "Doppelzimmer"], ["brauchen", "du", 1, "Wecker"], ["haben", "ihr", 4, "Kalender"]];
function genFragen() {
  const [vde, p, si, nde] = rnd(QF), v = verb(vde), it = noun(nde); if (!v || !it) return genAkk();
  const vf = cap(v.forms[si]), f = FORMS[it.art];
  const right = `${vf} ${p} ${f.indAcc} ${it.de}?`;
  const wrongs = [`${vf} ${p} ${f.ind === f.indAcc ? (it.art === "die" ? "ein" : "eine") : f.ind} ${it.de}?`, `${cap(v.forms[si === 1 ? 2 : 1])} ${p} ${f.indAcc} ${it.de}?`, `${cap(p)} ${v.forms[si]} ${f.indAcc} ${it.de}?`];
  return { kind: "mc", task: `Формулирай въпрос: <b>${esc(vde)} – ${esc(p)} – ${esc(nde)}</b> (A3)`, prompt: `<div class="meta">${art(it)} ${esc(it.de)} = ${esc(it.bg)}</div>`, options: shuffle([...new Set([right, ...wrongs])]), answer: right, item: it, say: right, full: right, keys: true,
    explain: `Въпрос „да/не“ → глаголът <b>отпред</b>: ${esc(vf)} ${esc(p)} …? ${esc(p)} → <b>${esc(v.forms[si])}</b>. ${esc(vde)} иска <b>Akkusativ</b> → ${art(it)} → <b>${f.indAcc}</b>${it.art === "der" ? " (der: ein → einen)" : " (без промяна)"}.` };
}
// ── ein → der (първо споменаване, после известно) (A10)
function genEinDer() {
  const it = rnd(objPool(HOTEL)), f = FORMS[it.art], adj = rnd(["sehr klein", "zu alt", "sehr schön", "kaputt", "sehr modern"]);
  const full = `Im Zimmer gibt es ${f.indAcc} ${it.de}. Ich finde ${f.acc} ${it.de} ${adj}.`;
  return { kind: "mc", task: "ein или der? (A10)", prompt: `<div class="exs">Im Zimmer gibt es ${f.indAcc} ${esc(it.de)}. Ich finde ${BLANK} ${esc(it.de)} ${esc(adj)}.</div>`, options: [...new Set([f.acc, f.indAcc, f.def, f.ind])], answer: f.acc, item: it, say: full, full, keys: true,
    explain: `Първия път, когато споменаваме нещо → <b>неопределен</b> член (${f.indAcc}). После вече е „онзи, за който говорим“ → <b>определителен</b> (${f.acc}).<br>${whyOf(full, f.acc)}` };
}
// ── умалителни
const DIM = [["das Bild", "Bildchen"], ["die Hand", "Händchen"], ["das Haus", "Häuschen"], ["der Tisch", "Tischchen"], ["die Tasse", "Tässchen"], ["der Stuhl", "Stühlchen"], ["die Maus", "Mäuschen"], ["das Buch", "Büchlein"], ["der Brief", "Briefchen"]];
function genDimin() {
  const [base, dim] = rnd(DIM);
  const opts = shuffle(["das " + dim, "der " + dim, "die " + dim, base.split(" ")[0] + " " + dim]).filter((x, i, a) => a.indexOf(x) === i);
  return { kind: "mc", task: "Умалително: малко …", prompt: `<div class="exw">${esc(base)} → ${BLANK}</div>`, options: opts, answer: "das " + dim, say: "das " + dim, full: "das " + dim, keys: true,
    explain: `Умалителните на <b>-chen</b> и <b>-lein</b> са <b>ВИНАГИ das</b> — без значение какъв е родът на основната дума. Често гласната получава умлаут: a → ä, u → ü, o → ö (${esc(base)} → das ${esc(dim)}).` };
}
// ── ö или e? ü или ie? (A14 / A19) — на слух
const PHON = [["können", "k_nnen", "ö", "e"], ["kennen", "k_nnen", "e", "ö"], ["zwölf", "zw_lf", "ö", "e"], ["lesen", "l_sen", "e", "ö"], ["öffnen", "_ffnen", "ö", "e"], ["senden", "s_nden", "e", "ö"], ["elf", "_lf", "e", "ö"], ["schön", "sch_n", "ö", "e"], ["hören", "h_ren", "ö", "e"],
  ["Bücher", "B_cher", "ü", "ie"], ["vier", "v_r", "ie", "ü"], ["Tür", "T_r", "ü", "ie"], ["Zimmer", "Z_mmer", "i", "ü"], ["Glück", "Gl_ck", "ü", "i"], ["fünf", "f_nf", "ü", "i"], ["spielen", "sp_len", "ie", "ü"], ["Frühstück", "Fr_hstück", "ü", "ie"], ["München", "M_nchen", "ü", "i"]];
function genPhon() {
  const [word, mask, a, b] = rnd(PHON);
  return { kind: "mc", task: "Чуй и избери буквата (A14, A19)", prompt: `<button class="bigplay" data-say="${esc(word)}">${SPK}<span>чуй пак</span></button><div class="exw">${esc(mask).replace("_", BLANK)}</div>`, autoSay: word,
    options: shuffle([a, b]), answer: a, say: word, full: word, keys: true,
    explain: `<b>${esc(word)}</b>. 💡 <b>ö</b> = устни като за „о“, а казваш „е“. <b>ü</b> = устни като за „у“, а казваш „и“. Дълго ö/ü (schön, Bücher) или кратко (zwölf, fünf) — пред две съгласни е кратко.` };
}
// ── Избери думата (думи в контекст)
function genPick() {
  for (let tries = 0; tries < 20; tries++) {
    const it = rnd(exPool((i) => ["noun", "verb", "adj", "adv"].includes(i.type)));
    const ex = shuffle(examplesFor(it).filter((e) => e[0] !== it.de));
    const f = itemForms(it);
    for (const [de, bg] of ex) {
      const target = (de.match(WORD_RE) || []).find((t) => f.has(t.toLowerCase()));
      if (!target) continue;
      const others = shuffle(exPool((o) => o.type === it.type && o !== it && !/\s/.test(o.de))).slice(0, 6).map((o) => (o.type === "verb" ? o.forms[[0, 2, 3][(Math.random() * 3) | 0]] : o.de)).filter((x) => x.toLowerCase() !== target.toLowerCase());
      const opts = shuffle([target, ...[...new Set(others)].slice(0, 3)]);
      const blank = esc(de).replace(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${target}(?![A-Za-zÄÖÜäöüß])`), `$1${BLANK}`);
      return { kind: "mc", task: "Избери думата, която пасва", prompt: `<div class="exs">${blank}</div><div class="meta">${esc(bg)}</div>`, options: opts, answer: target, item: it, say: de, full: de, bg, keys: true,
        explain: `<b>${esc(target)}</b> — ${esc(it.bg)}.<br>${whyOf(de, target)}` };
    }
  }
  return genArt();
}
// ── um … zu / statt … zu / ohne … zu
const UMZU = [["Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", "um", "за да"], ["Er fährt nach München, ___ das Museum zu besuchen.", "um", "за да"], ["Ich brauche ein Auto, ___ zur Arbeit zu fahren.", "um", "за да"],
  ["___ zu lernen, sieht er fern.", "Statt", "вместо да"], ["___ sich vorzubereiten, amüsiert er sich.", "Statt", "вместо да"], ["Er geht, ___ zu bezahlen.", "ohne", "без да"], ["___ viel nachzudenken, antwortet er.", "Ohne", "без да"], ["Sie trinkt Kaffee, ___ wach zu bleiben.", "um", "за да"]];
function genUmZu() {
  const [s, a, bg] = rnd(UMZU), full = s.replace("___", a);
  const opts = /^___/.test(s) ? ["Um", "Statt", "Ohne"] : ["um", "statt", "ohne"];
  return { kind: "mc", task: "um / statt / ohne … zu", prompt: `<div class="exs">${esc(s).replace("___", BLANK)}</div>`, options: opts, answer: a, say: full, full, keys: true,
    explain: `<b>${a} … zu</b> = ${bg}. Втората част завършва със <b>zu + инфинитив</b>. При разделими глаголи zu влиза в средата: vor<b>zu</b>bereiten, nach<b>zu</b>denken.` };
}
// ── банка с думи (A8): попълни текста
const BANK_TEXTS = [
  { title: "На рецепцията (A8)", parts: ["Guten Tag. Ich {möchte} gern ein Zimmer. {Haben} Sie noch Einzelzimmer?", "Ja, wir {haben} noch Einzelzimmer. Wie lange {bleiben} Sie?", "Zwei Nächte. Was {kostet} das Zimmer?", "Achtzig Euro. Der Preis {ist} mit Frühstück.", "Gut, ich {nehme} das Zimmer. Kann ich mit Kreditkarte {zahlen}?"] },
  { title: "Проблеми в стаята (A12)", parts: ["Hier {ist} Herr Klein, Zimmer 210.", "Ich {habe} mehrere Probleme.", "Die Dusche {ist} kaputt, es {gibt} keine Handtücher und der Fernseher {geht} nicht.", "Das {kann} doch nicht sein! Wir {bringen} das sofort in Ordnung."] },
  { title: "Какво има в стаята (Akkusativ)", parts: ["Das Zimmer hat {einen} Fernseher, {eine} Minibar und {ein} Bad.", "Es gibt aber {keinen} Schreibtisch und {keine} Handtücher.", "Ich brauche unbedingt {einen} Wecker."] },
  { title: "В музея (A20–A22)", parts: ["Das Museum {ist} täglich von neun bis siebzehn Uhr geöffnet.", "Montags {haben} wir geschlossen.", "Eine Tageskarte {kostet} sieben Euro.", "Im Museum {kann} man alte Schiffe und Roboter {sehen}."] },
  { title: "Пътуване (разделими глаголи)", parts: ["Morgen {fahre} ich nach München.", "Der Zug {fährt} um acht Uhr {ab} und {kommt} um zwölf Uhr {an}.", "Meine Schwester {fährt} auch {mit}.", "Am Abend {sehen} wir {fern}."] },
  { title: "Моят град (A18)", parts: ["In meiner Stadt {gibt} es ein Rathaus.", "Dort {regiert} der Bürgermeister.", "Im Supermarkt {kann} man Lebensmittel {kaufen}.", "In der Bank {hebt} man Geld {ab}."] },
  { title: "Прилагателни (A16, A17)", parts: ["Ich brauche einen {neuen} Fernseher.", "Das ist ein {schönes} Zimmer.", "Die {alte} Lampe ist kaputt.", "Wir möchten eine {große} Wohnung.", "Der {teure} Stuhl ist bequem."] },
];
let bankIdx = 0;
function genBank() {
  const t = BANK_TEXTS[bankIdx++ % BANK_TEXTS.length];
  const blanks = [], sentences = [];
  t.parts.forEach((p) => { sentences.push(p.replace(/[{}]/g, "")); (p.match(/\{([^}]+)\}/g) || []).forEach((m) => blanks.push(m.slice(1, -1))); });
  return { kind: "bank", task: `Попълни текста: <b>${esc(t.title)}</b>`, parts: t.parts, blanks, bank: shuffle(blanks), sentences, answer: blanks.join(" · "), say: sentences.join(" "),
    explain: "Цъкни всяка дума в текста отгоре за „Защо?“ — защо е тази форма, защо е на това място." };
}
DIALOGS.push(
  { title: "На рецепцията", lines: [["Gast", "Guten Abend! Haben Sie noch ein Zimmer frei?"], ["Rezeption", "Grüß Gott! Möchten Sie ein Einzelzimmer oder ein Doppelzimmer?"], ["Gast", "Ein Einzelzimmer, bitte. Für drei Nächte."],
    ["Rezeption", "Das Zimmer kostet siebzig Euro pro Nacht. Das Frühstück kostet zehn Euro extra."], ["Gast", "Hat das Zimmer einen Fernseher?"], ["Rezeption", "Ja, alle Zimmer haben einen Fernseher und eine Minibar."], ["Gast", "Gut, ich nehme das Zimmer. Ich zahle bar."]],
    qs: [["Der Gast möchte ein Doppelzimmer.", false, 2], ["Er bleibt drei Nächte.", true, 2], ["Das Frühstück ist im Preis.", false, 3], ["Das Zimmer hat einen Fernseher.", true, 5], ["Der Gast zahlt mit Kreditkarte.", false, 6]] },
  { title: "Оплакване", lines: [["Gast", "Hallo, ist dort die Rezeption?"], ["Rezeption", "Ja. Sie wünschen?"], ["Gast", "Hier ist Frau Berg, Zimmer 112. Ich habe mehrere Probleme."], ["Gast", "Die Lampe ist kaputt und es gibt kein Toilettenpapier. Außerdem ist das Bett zu hart."],
    ["Rezeption", "Das kann doch nicht sein! Ich komme sofort."], ["Rezeption", "Wir bringen das gleich in Ordnung."]],
    qs: [["Frau Berg hat nur ein Problem.", false, 2], ["Die Lampe funktioniert nicht.", true, 3], ["Es gibt kein Toilettenpapier.", true, 3], ["Das Bett ist zu weich.", false, 3], ["Die Rezeptionistin kommt sofort.", true, 4]] },
  { title: "Кое музей?", lines: [["Anna", "Was machen wir am Samstag?"], ["Paul", "Wir können das Deutsche Museum besuchen. Es ist täglich von neun bis siebzehn Uhr geöffnet."], ["Anna", "Was kostet der Eintritt?"], ["Paul", "Eine Tageskarte kostet sieben Euro fünfzig."],
    ["Anna", "Und danach machen wir einen Spaziergang im Englischen Garten."], ["Paul", "Gute Idee! Dort ist der Eintritt frei und wir können im Biergarten etwas trinken."]],
    qs: [["Das Museum ist montags geschlossen.", false, 1], ["Das Museum öffnet um neun Uhr.", true, 1], ["Die Tageskarte kostet siebzehn Euro.", false, 3], ["Im Englischen Garten kostet der Eintritt nichts.", true, 5]] },
);
EX_TYPES.push(
  { k: "adjend", skill: "Граматика", ic: "🧱", t: "Прилагателни: eine alte Lampe", d: "Окончанията -e, -er, -es, -en (A16, A17)", gen: genAdjEnd },
  { k: "gibt", skill: "Граматика", ic: "🏨", t: "es gibt + Akkusativ · im / in der", d: "Im Zimmer gibt es einen Fernseher (A2, A11)", gen: genGibt },
  { k: "eindef", skill: "Граматика", ic: "1️⃣", t: "ein → der (после)", d: "Първо споменаване, после познато (A10)", gen: genEinDer },
  { k: "dimin", skill: "Граматика", ic: "🐭", t: "Умалителни -chen, -lein", d: "Винаги das: das Händchen", gen: genDimin },
  { k: "umzu", skill: "Граматика", ic: "🎯", t: "um / statt / ohne … zu", d: "за да, вместо да, без да", gen: genUmZu },
  { k: "trennbar", skill: "Глаголи и словоред", ic: "✂️", t: "Разделими глаголи: подреди", d: "Der Zug kommt um 10 Uhr an.", gen: genTrennbar },
  { k: "fragen", skill: "Глаголи и словоред", ic: "❔", t: "Formulieren Sie Fragen", d: "haben – du – Fernseher → Hast du einen Fernseher? (A3)", gen: genFragen },
  { k: "bank", skill: "Думи и употреба", ic: "📝", t: "Попълни текста (банка с думи)", d: "Като A8: избираш думите и попълваш текст", gen: genBank },
  { k: "pick", skill: "Думи и употреба", ic: "👆", t: "Избери думата", d: "Думи в изречения от всички уроци", gen: genPick },
  { k: "kann", skill: "Думи и употреба", ic: "🚿", t: "Ich kann nicht …", d: "Die Dusche ist kaputt → Ich kann nicht duschen (A15)", gen: genKannNicht },
  { k: "stadt", skill: "Думи и употреба", ic: "🏙", t: "Какво има в града?", d: "Hier kann man Geld abheben → die Bank (A18)", gen: genStadt },
  { k: "zeit", skill: "Четене и слушане", ic: "🕘", t: "Работно време", d: "um, von … bis, montags (A20–A22)", gen: genZeit },
  { k: "phon", skill: "Четене и слушане", ic: "👂", t: "ö/e и ü/ie на слух", d: "Чуй и избери буквата (A14, A19)", gen: genPhon },
);


// ═════ Изречения: хиляди задачи от всички примери ═════
let _sents = null, _sentKey = "";
function sentPool() {
  const key = [...S.lessons].sort().join(",");
  if (_sents && _sentKey === key) return _sents;
  const seen = new Set(), out = [];
  for (const it of exPool(() => true)) for (const [de, bg] of examplesFor(it)) {
    if (seen.has(de) || !bg || /[–„“"…]/.test(de)) continue;
    const n = (de.match(WORD_RE) || []).length; if (n < 3 || n > 11) continue;
    seen.add(de); out.push({ de, bg, it });
  }
  _sents = out; _sentKey = key; return out;
}
const rebuild = (de, T, idx, word) => de.slice(0, T[idx].at) + word + de.slice(T[idx].at + T[idx].w.length);
const ART_FAM = { der: ["der", "den", "dem", "die", "das"], die: ["die", "der", "das", "den"], das: ["das", "der", "die", "dem"], den: ["den", "der", "dem", "die"], dem: ["dem", "den", "der"] };
function einFam(t) { const m = t.match(/^(ein|kein|mein|dein|sein|ihr|unser|Ihr)(e|en|em|er|es)?$/i); if (!m) return null; return ["", "e", "en", "em"].map((e) => m[1] + e).filter((x) => x !== t); }
// една „типична“ грешка в изречението → { wrong, idx, kind }
function mutate(de) {
  const A = XP.roles(de), T = A.tokens, res = A.res, cands = [];
  T.forEach((tk, i) => {
    const t = tk.w, lt = t.toLowerCase(), r = res[i];
    const prevW = i > 0 ? T[i - 1].w.toLowerCase() : "";
    if (r.kind === "art" && !["in", "an", "auf", "unter", "über", "vor", "hinter", "neben", "zwischen"].includes(prevW)) {
      const fam = ART_FAM[lt] ? ART_FAM[lt].filter((x) => x !== lt) : einFam(t);
      if (fam && fam.length) { let w = rnd(fam); if (t[0] === t[0].toUpperCase()) w = cap(w); cands.push({ idx: i, wrong: rebuild(de, T, i, w), kind: "член", w }); }
    }
    if (r.kind === "adj") { const m = lt.match(/^(.+?)(en|em|er|es|e)$/); if (m) { const w = m[1] + rnd(["e", "en", "er", "es"].filter((e) => e !== m[2])); cands.push({ idx: i, wrong: rebuild(de, T, i, w), kind: "окончание", w }); } }
    const subjSie = T.some((x, k) => /^(sie|Sie)$/.test(x.w) && A.roles[k] === "subj");
    if (i === A.vIdx && r.item && r.item.forms && !subjSie) {
      const fs = [...new Set(r.item.forms.map((f) => f.split(" ")[0]))].filter((f) => f.toLowerCase() !== lt);
      if (fs.length) { let w = rnd(fs); if (t[0] === t[0].toUpperCase()) w = cap(w); cands.push({ idx: i, wrong: rebuild(de, T, i, w), kind: "форма на глагола", w }); }
    }
    if (r.kind === "verb" && i !== A.vIdx && A.vIdx >= 0 && /представката/.test(r.html || "")) {
      const v = T[A.vIdx]; const merged = de.slice(0, v.at) + t + v.w + de.slice(v.at + v.w.length, T[i].at).replace(/\s+$/, "") + de.slice(T[i].at + t.length);
      cands.push({ idx: A.vIdx, wrong: merged, kind: "разделим глагол", w: t + v.w, sep: i });
    }
  });
  if (A.vIdx === 1 && T.length > 3 && !["subj", "q"].includes(A.roles[0]) && A.roles[2] === "subj") {
    const v = T[1], n = T[2];
    const wrong = de.slice(0, v.at) + n.w + " " + v.w + de.slice(n.at + n.w.length);
    cands.push({ idx: 1, wrong, kind: "словоред", w: n.w + " " + v.w });
  }
  const ok = cands.filter((c) => c.wrong !== de && c.wrong.toLowerCase() !== de.toLowerCase());
  return ok.length ? rnd(ok) : null;
}
const mutWhy = (de, m) => (m.kind === "словоред" ? `<b>Словоред:</b> изречението започва с „${esc(XP.roles(de).tokens[0].w)}“, затова глаголът е веднага след него (2-ро място), а подлогът минава <b>след</b> глагола.<br>` : m.kind === "разделим глагол" ? "<b>Разделим глагол:</b> представката се откъсва и отива накрая.<br>" : "") + (XP.explain(de, m.sep ?? m.idx).html || "");
function genRight() {
  for (let k = 0; k < 30; k++) {
    const S0 = rnd(sentPool()); if (!S0) break;
    const ms = []; for (let n = 0; n < 8 && ms.length < 2; n++) { const m = mutate(S0.de); if (m && !ms.some((x) => x.wrong === m.wrong)) ms.push(m); }
    if (ms.length < 2) continue;
    return { kind: "mc", task: "Как се казва на немски? Избери правилното", prompt: `<div class="mid">${esc(S0.bg)}</div>`, options: shuffle([S0.de, ...ms.map((m) => m.wrong)]), answer: S0.de, item: S0.it, say: S0.de, full: S0.de, bg: S0.bg, keys: true,
      explain: ms.map((m) => `<div class="xwrong">✗ <i>${esc(m.wrong)}</i> — грешка в: <b>${m.kind}</b> (<s>${esc(m.w)}</s>)</div>`).join("") + `<hr>${mutWhy(S0.de, ms[0])}` };
  }
  return genPick();
}
function genFehler() {
  for (let k = 0; k < 30; k++) {
    const S0 = rnd(sentPool()); if (!S0) break;
    const m = mutate(S0.de); if (!m) continue;
    const WT = (m.wrong.match(WORD_RE) || []);
    const origT = XP.roles(S0.de).tokens.map((t) => t.w);
    let bad = WT.findIndex((w, i) => w !== origT[i]); if (bad < 0) continue;
    const badSet = WT.map((w, i) => i).filter((i) => WT[i] !== origT[i] || (m.kind === "словоред" && (i === 1 || i === 2)));
    return { kind: "tap", task: "Намери грешката — цъкни грешната дума", sentence: m.wrong, tapAns: badSet, answer: m.kind === "словоред" ? `${origT[1]} (мястото на глагола)` : origT[bad] || "",
      prompt: `<div class="meta">${esc(S0.bg)}</div>`, item: S0.it, say: S0.de, full: S0.de, bg: S0.bg, explain: `Правилно: <b>${esc(S0.de)}</b><br>Грешката беше в: <b>${m.kind}</b>.<hr>${mutWhy(S0.de, m)}` };
  }
  return genPick();
}
const ROLE_Q = { v: "спрегнатия <b>глагол</b>", subj: "<b>подлога</b> (кой/какво?)", obj: "<b>прякото допълнение</b> (какво?/кого? — Akkusativ)", end: "думата <b>в края</b> (2-ри глагол / представка)" };
function genRoles() {
  for (let k = 0; k < 40; k++) {
    const S0 = rnd(sentPool()); if (!S0) break;
    const A = XP.roles(S0.de), avail = Object.keys(ROLE_Q).filter((r) => A.roles.includes(r));
    if (!avail.length) continue;
    const r = rnd(avail), idxs = A.roles.map((x, i) => (x === r ? i : -1)).filter((i) => i >= 0);
    return { kind: "tap", task: `Цъкни ${ROLE_Q[r]}`, sentence: S0.de, tapAns: idxs, answer: idxs.map((i) => A.tokens[i].w).join(" "), prompt: `<div class="meta">${esc(S0.bg)}</div>`, item: S0.it, say: S0.de, full: S0.de, bg: S0.bg, showAnat: true,
      explain: `${r === "v" ? "Спрегнатият глагол е на <b>2-ро място</b> (във въпрос „да/не“ — на 1-во)." : r === "subj" ? "Подлогът отговаря на <b>кой/какво?</b> и стои в Nominativ. Глаголът се спряга според него." : r === "obj" ? "Прякото допълнение отговаря на <b>какво?/кого?</b> след глагола → Akkusativ (der → den, ein → einen)." : "В края отиват вторият глагол (след kann, möchte…), представката на разделимия глагол или zu + глагол."}<br>Отвори 🔍 до изречението за целия разбор.` };
  }
  return genPick();
}
function genMatch() {
  const items = shuffle(exPool((i) => ["noun", "verb", "adj", "adv"].includes(i.type) && !/\s/.test(i.de))).filter((x, i, a) => a.findIndex((y) => y.bg === x.bg) === i).slice(0, 5);
  return { kind: "match", task: "Свържи двойките: немски ↔ български", pairs: items.map((it) => [deFull(it), it.bg, it]), answer: items.map((it) => `${deFull(it)} = ${it.bg}`).join(" · "), explain: items.map((it) => `${deHTML(it)} = ${esc(it.bg)}`).join("<br>") };
}
function genListenOrder() {
  for (let k = 0; k < 20; k++) {
    const S0 = rnd(sentPool()); if (!S0) break;
    const toks = S0.de.trim().split(/\s+/); if (toks.length < 3 || toks.length > 9) continue;
    let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === S0.de; n++) sh = shuffle(toks);
    return { kind: "order", task: "Чуй изречението и го подреди", prompt: `<button class="bigplay" data-say="${esc(S0.de)}">${SPK}<span>чуй пак</span></button>`, autoSay: S0.de, toks, sh, answer: S0.de, item: S0.it, say: S0.de, full: S0.de, bg: S0.bg,
      explain: `Значение: <i>${esc(S0.bg)}</i>. Отвори 🔍 до изречението, за да видиш кое къде стои и защо.` };
  }
  return genModalOrder();
}
const QA = [["Woher kommst du?", "Aus Bulgarien.", ["In Bulgarien.", "Nach Bulgarien."], "Woher? → aus"], ["Wo wohnst du?", "In Sofia.", ["Aus Sofia.", "Nach Sofia."], "Wo? → in"],
  ["Wohin fährst du?", "Nach Berlin.", ["In Berlin.", "Aus Berlin."], "Wohin? → nach"], ["Wie alt bist du?", "Ich bin dreißig Jahre alt.", ["Ich habe dreißig Jahre.", "Ich bin dreißig Jahre."], "на … години = … Jahre alt sein"],
  ["Was bist du von Beruf?", "Ich bin Lehrer.", ["Ich bin ein Lehrer von Beruf.", "Ich arbeite Lehrer."], "професия — без член"], ["Hast du Geschwister?", "Ja, ich habe einen Bruder.", ["Ja, ich habe ein Bruder.", "Ja, ich bin einen Bruder."], "haben + Akkusativ: einen Bruder"],
  ["Wann öffnet das Museum?", "Um neun Uhr.", ["Von neun Uhr.", "Am neun Uhr."], "точен час → um"], ["Wie lange ist das Museum geöffnet?", "Von neun bis siebzehn Uhr.", ["Um neun Uhr.", "Am Montag."], "Wie lange? → von … bis"],
  ["Was kostet das Zimmer?", "Achtzig Euro pro Nacht.", ["Zwei Nächte.", "Mit Frühstück."], "Was kostet …? → цена"], ["Wie lange bleiben Sie?", "Zwei Nächte.", ["Achtzig Euro.", "Um zwei Uhr."], "Wie lange? → период"],
  ["Wie heißen Sie?", "Ich heiße Anna Petrova.", ["Ich bin heiße Anna.", "Mein Name heißt Anna."], "heißen = казвам се"], ["Welche Sprachen sprechen Sie?", "Bulgarisch und Deutsch.", ["Aus Bulgarien.", "In Bulgarien."], "Welche Sprachen? → езици"],
  ["Kannst du schwimmen?", "Ja, ich kann gut schwimmen.", ["Ja, ich kann gut schwimme.", "Ja, ich kann schwimmen gut."], "модален + инфинитив накрая"], ["Fährst du morgen mit?", "Nein, ich fahre nicht mit.", ["Nein, ich mitfahre nicht.", "Nein, ich fahre mit nicht."], "разделим глагол: nicht … mit"],
  ["Was machst du am Wochenende?", "Ich besuche meine Eltern.", ["Ich besuche meinen Eltern.", "Am Wochenende."], "meine Eltern (мн.ч., Akkusativ)"], ["Was trinken Sie?", "Einen Kaffee, bitte.", ["Ein Kaffee, bitte.", "Eine Kaffee, bitte."], "der Kaffee → einen (Akkusativ)"],
  ["Haben Sie noch ein Zimmer frei?", "Ja, wir haben noch Einzelzimmer frei.", ["Ja, wir sind noch Einzelzimmer frei.", "Ja, das Zimmer kostet achtzig Euro."], "отговор на въпроса"], ["Wo kann man Geld abheben?", "In der Bank.", ["Im Bank.", "In die Bank."], "die Bank → in der (къде?)"],
  ["Wie spät ist es?", "Es ist drei Uhr.", ["Um drei Uhr.", "Es ist drei Stunden."], "Колко е часът? → Es ist … Uhr."], ["Was gibt es im Zimmer?", "Es gibt einen Fernseher und eine Minibar.", ["Es gibt ein Fernseher und eine Minibar.", "Es ist einen Fernseher."], "es gibt + Akkusativ"],
  ["Wie geht es Ihnen?", "Gut, danke. Und Ihnen?", ["Ich heiße gut.", "Ich bin gut, danke. Und du?"], "учтиво: Und Ihnen?"], ["Wann kommt der Zug an?", "Um zehn Uhr.", ["Nach zehn Uhr an.", "Am zehn Uhr."], "um + час"],
  ["Rauchen Sie?", "Nein, ich bin Nichtraucher.", ["Nein, ich rauche kein.", "Nein, ich bin kein Raucher nicht."], "отрицание"], ["Spielen Sie ein Instrument?", "Ja, ich spiele Klavier.", ["Ja, ich spiele das Klavier gern nicht.", "Ja, ich spiele ein Klavier."], "инструменти — без член"]];
function genAnswer() {
  const [q, a, wr, why] = rnd(QA);
  const other = rnd(QA.filter((x) => x[0] !== q))[1];
  return { kind: "mc", task: "Кой е правилният отговор?", prompt: `<button class="bigplay small" data-say="${esc(q)}">${SPK}</button><div class="exs">${esc(q)}</div>`, options: shuffle([a, ...wr, other].filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 4)), answer: a, say: `${q} ${a}`, full: a, keys: true,
    explain: `<b>${esc(a)}</b> — ${why}.` };
}
EX_TYPES.push(
  { k: "right", skill: "Изречения", ic: "✅", t: "Как се казва? (кое е правилно)", d: "Хиляди изречения от всички уроци — едно правилно, две с типична грешка", gen: genRight },
  { k: "fehler", skill: "Изречения", ic: "🔎", t: "Намери грешката", d: "Цъкни грешната дума — член, окончание, глагол, словоред", gen: genFehler },
  { k: "roles", skill: "Изречения", ic: "🎨", t: "Глагол? Подлог? Допълнение?", d: "Цъкни правилната част — учиш как е построено изречението", gen: genRoles },
  { k: "listenorder", skill: "Изречения", ic: "🎧", t: "Диктовка: чуй и подреди", d: "Чуваш изречение и го сглобяваш", gen: genListenOrder },
  { k: "match", skill: "Думи и употреба", ic: "🔗", t: "Свържи двойките", d: "5 думи ↔ 5 превода (като „Ordnen Sie zu“)", gen: genMatch },
  { k: "answer", skill: "Думи и употреба", ic: "💬", t: "Въпрос → отговор", d: "Избери правилния отговор на въпроса", gen: genAnswer },
);


// ═════ Урок 9: упражнения в стила на a1_skript_gr ═════
const NP = (str) => { const [a, ...r] = str.split(" "); return { art: a, de: r.join(" ") }; }; // "der Tee" → {art, de}
const PRON_OF = { der: "er", die: "sie", das: "es", pl: "sie" };
// ── прилагателни: Ist … ? – Ja, es ist ziemlich … / Nein, er ist …
const ADJQ = [["das Buch", "dick", "dünn"], ["das Haus", "klein", "groß"], ["die Frage", "schwierig", "einfach"], ["pl Getränke", "kalt", "warm"], ["der Laptop", "teuer", "billig"], ["das Brot", "alt", "frisch"],
  ["pl Bananen", "billig", "teuer"], ["der Tee", "heiß", "kalt"], ["der Film", "spannend", "langweilig"], ["pl Äpfel", "teuer", "billig"], ["das Wasser", "warm", "kalt"], ["die Milch", "billig", "teuer"],
  ["die Prüfung", "einfach", "schwierig"], ["die Studentin", "faul", "fleißig"], ["der Herr", "schlank", "dick"], ["das Auto", "langsam", "schnell"], ["der Film", "gut", "schlecht"], ["die Übung", "schwierig", "einfach"],
  ["die Musik", "laut", "leise"], ["der Apfel", "süß", "sauer"], ["das Haus", "alt", "neu"], ["das Fahrrad", "alt", "neu"], ["der Mann", "alt", "jung"], ["das Ei", "hart", "weich"], ["die Antwort", "richtig", "falsch"],
  ["der Wagen", "teuer", "billig"], ["der Kaffee", "kalt", "heiß"], ["die Lampe", "hell", "dunkel"], ["das Zimmer", "dunkel", "hell"], ["der Stuhl", "bequem", "unbequem"], ["die Tasche", "schwer", "leicht"],
  ["das Bett", "hart", "weich"], ["die Suppe", "heiß", "kalt"], ["der Kuchen", "süß", "sauer"], ["das Kind", "krank", "gesund"], ["die Wohnung", "groß", "klein"], ["pl Schuhe", "neu", "alt"], ["die Jacke", "billig", "teuer"]];
function genAdjQA() {
  const [np, a, b] = rnd(ADJQ), { art: g0, de } = NP(np), pl = g0 === "pl", art = pl ? "die" : g0, pron = PRON_OF[g0];
  const q = `${pl ? "Sind" : "Ist"} ${art} ${de} ${a}?`, verbS = pl ? "sind" : "ist";
  if (Math.random() < 0.45) {
    const full = `${q} – Ja, ${pron} ${verbS} ziemlich ${a}.`;
    return { kind: "mc", task: "Отговори с местоимение (Übung 1)", prompt: `<div class="exs">${esc(q)}<br>– Ja, ${BLANK} ${verbS} ziemlich ${esc(a)}.</div>`, options: pl ? ["er", "sie", "es"] : ["er", "sie", "es"], answer: pron, say: full, full, keys: true,
      explain: `${pl ? "Мн.ч. (die …) → <b>sie</b> (те) + sind" : `${art} ${esc(de)} → <b>${pron}</b> (${art === "der" ? "der → er" : art === "die" ? "die → sie" : "das → es"})`}. <b>ziemlich</b> = доста. След ist/sind прилагателното е без окончание.` };
  }
  const opts = shuffle([b, ...shuffle(ADJQ.flatMap((x) => [x[1], x[2]]).filter((x) => x !== a && x !== b)).filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3)]);
  const full = `${q} – Nein, ${pron} ${verbS} ${b}.`;
  return { kind: "mc", task: "Отговори с обратното (Übung 2)", prompt: `<div class="exs">${esc(q)}<br>– Nein, ${pron} ${verbS} ${BLANK}.</div>`, options: opts, answer: b, say: full, full, keys: true,
    explain: `<b>${a}</b> ↔ <b>${b}</b>.${a === "alt" ? " Внимание: alt има няколко противоположности — alt ↔ neu (неща), alt ↔ jung (хора), alt ↔ frisch (храна)." : ""} ${pl ? "мн.ч. → sie" : `${art} → ${pron}`}.` };
}
// ── цветове
const COLORS = [["die Tomate", "rot"], ["die Banane", "gelb"], ["die Gurke", "grün"], ["der Ozean", "blau"], ["die Milch", "weiß"], ["das Brot", "braun"], ["die Tafel", "schwarz"], ["der Himmel", "blau"],
  ["die Wiese", "grün"], ["die Zitrone", "gelb"], ["der Schnee", "weiß"], ["die Erdbeere", "rot"], ["die Maus", "grau"], ["die Orange", "orange"], ["der Kaffee", "schwarz"], ["das Holz", "braun"]];
function genFarbe() {
  const [np, c] = rnd(COLORS), { art, de } = NP(np), pron = cap(PRON_OF[art]);
  const right = `${pron} ist ${c}.`;
  const wrongP = cap(rnd(["er", "sie", "es"].filter((x) => x !== PRON_OF[art])));
  const wrongC = rnd(COLORS.map((x) => x[1]).filter((x) => x !== c));
  const opts = shuffle([...new Set([right, `${wrongP} ist ${c}.`, `${pron} ist ${wrongC}.`, `${wrongP} ist ${wrongC}.`])]);
  const full = `Welche Farbe hat ${art} ${de}? – ${right}`;
  return { kind: "mc", task: "Welche Farbe? (цветове)", prompt: `<div class="exs">Welche Farbe hat ${art} ${esc(de)}?</div>`, options: opts, answer: right, say: full, full, keys: true,
    explain: `${art} ${esc(de)} → <b>${pron}</b> (${art} → ${PRON_OF[art]}) + цвят <b>${c}</b>. Цветовете след ist нямат окончание. Светло/тъмно: <b>hell</b>blau, <b>dunkel</b>blau.` };
}
// ── силни глаголи: Ich nehme Tee. Du ___ Kaffee.
const STRONG_T = [["nehmen", "Tee", "Kaffee"], ["schlafen", "zu Hause", "im Hotel"], ["tragen", "eine schwarze Jacke", "eine rote Jacke"], ["fahren", "nach Bremen", "nach München"], ["lesen", "ein Buch", "die Zeitung"],
  ["helfen", "Peter", "Maria"], ["sprechen", "Deutsch", "Spanisch"], ["sehen", "Klaus heute", "Klaus morgen"], ["waschen", "das Auto", "die Hose"], ["essen", "Kuchen", "Obst"], ["treffen", "Klaus", "Anna"],
  ["laufen", "schnell", "langsam"], ["vergessen", "den Schirm", "die Tasche"], ["empfehlen", "das Steak", "den Salat"], ["halten", "die Tasche", "den Schirm"], ["geben", "Peter das Buch", "Anna das Geld"]];
function genStark() {
  const [vde, o1, o2] = rnd(STRONG_T), v = verb(vde); if (!v) return genConj();
  const [sp, si] = rnd([["Du", 1], ["Peter", 2], ["Anna", 2], ["Er", 2], ["Sie", 2], ["Ihr", 4]]);
  const ans = v.forms[si], st = v.de.replace(/en$/, ""), fake = si === 1 ? st + (/[sßz]$/.test(st) ? "t" : "st") : si === 2 ? st + "t" : st + "t";
  const opts = shuffle([...new Set([ans, fake, v.forms[1], v.forms[2], v.forms[4]])].slice(0, 4));
  if (!opts.includes(ans)) opts[0] = ans;
  const full = `Ich ${v.forms[0]} ${o1}. ${sp} ${ans} ${o2}.`;
  return { kind: "mc", task: `Силен глагол: <b>${vde}</b> (${esc(v.bg)})`, prompt: `<div class="exs">Ich ${esc(v.forms[0])} ${esc(o1)}. ${esc(sp)} ${BLANK} ${esc(o2)}.</div>`, options: shuffle(opts), answer: ans, item: v, say: full, full, keys: true,
    explain: `${sp.toLowerCase() === "ihr" ? "При <b>ihr</b> гласната НЕ се сменя" : "При <b>du</b> и <b>er/sie/es</b> гласната се сменя"}: <b>${esc(ans)}</b>. ${verbKind(v)}<div class="exconj">${conjTable(v)}</div>` };
}
// ── разделими / неразделими: подреди (Übung 1, 2)
const BAU = [["besuchen", "Max", 2, "die Tante"], ["bezahlen", "Du", 1, "die Rechnung"], ["beginnen", "Der Kurs", 2, "am Montag"], ["empfehlen", "Ich", 0, "das Steak"], ["entlassen", "Die Firma", 2, "viele Arbeiter"],
  ["erklären", "Der Lehrer", 2, "die Grammatik"], ["genießen", "Du", 1, "die Freizeit"], ["verstehen", "Ich", 0, "das Problem"], ["vergessen", "Paul", 2, "die Hausaufgabe"], ["verdienen", "Karl", 2, "viel Geld"],
  ["zerreißen", "Maria", 2, "die Notiz"], ["abschließen", "Du", 1, "die Tür"], ["abfahren", "Der Bus", 2, "in zehn Minuten"], ["ankreuzen", "Du", 1, "die richtige Antwort"], ["aufstehen", "Er", 2, "um sieben Uhr"],
  ["aussteigen", "Ich", 0, "in Frankfurt"], ["einkaufen", "Paul", 2, "Wurst und Käse"], ["herstellen", "Siemens", 2, "Computer"], ["vorlesen", "Die Studentin", 2, "das Referat"], ["zumachen", "Du", 1, "die Tür"],
  ["zurückgeben", "Er", 2, "das Buch"], ["anrufen", "Ich", 0, "Anna"], ["einladen", "Ich", 0, "dich zum Essen"], ["aufräumen", "Du", 1, "dein Zimmer"], ["mitnehmen", "Ich", 0, "meinen Computer"]];
function genBau() {
  const [vde, subj, si, rest] = rnd(BAU), v = verb(vde); if (!v) return genTrennbar();
  const parts = v.forms[si].split(" "), toks = [...subj.split(" "), parts[0], ...rest.split(" "), ...(parts[1] ? [parts[1] + "."] : [])];
  if (!parts[1]) toks[toks.length - 1] += ".";
  const sentence = toks.join(" ");
  let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  const sep = !!parts[1];
  return { kind: "order", task: `Направи изречение: <b>${esc(vde)} – ${esc(subj.toLowerCase() === "ich" || subj === "Du" || subj === "Er" ? subj.toLowerCase() : subj)} – ${esc(rest)}</b>`, prompt: `<div class="meta">${esc(v.bg)} · ${sep ? "разделим ✂️" : "неразделим 🔒"}</div>`, toks, sh, answer: sentence, item: v, say: sentence, full: sentence,
    explain: sep ? `<b>${esc(vde)}</b> е разделим (представка <b>${parts[1]}</b>): ${esc(parts[0])} е на 2-ро място, <b>${parts[1]}</b> отива в края.` : `<b>${esc(vde)}</b> е <b>неразделим</b> — be-, emp-, ent-, er-, ge-, ver-, zer- никога не се отделят: ${esc(v.forms[si])}.` };
}
// ── два пропуска (Übung 3): Du ___ im Supermarkt ___.
const FILL2 = [["Ich", 0, "anrufen", "Anna"], ["Du", 1, "einkaufen", "im Supermarkt"], ["Wir", 3, "mitfahren", "morgen nicht nach München"], ["Ich", 0, "einladen", "dich zum Essen"], ["Klaus", 2, "bekommen", "morgen Besuch"],
  ["Der Zug", 2, "abfahren", "in fünf Minuten"], ["Der Lehrer", 2, "erklären", "die Grammatik"], ["Maria", 2, "ausfüllen", "das Formular"], ["Ich", 0, "bestellen", "Rotwein"], ["Eva", 2, "vergessen", "oft Termine"],
  ["Er", 2, "aufstehen", "um sieben Uhr"], ["Du", 1, "zumachen", "die Tür"], ["Wir", 3, "aufräumen", "das Zimmer"], ["Sie", 5, "mitnehmen", "den Schirm"]];
function genFill2() {
  const [subj, si, vde, rest] = rnd(FILL2), v = verb(vde); if (!v) return genBau();
  const [stem, pre] = v.forms[si].split(" ");
  const right = pre ? `${stem} … ${pre}` : stem;
  const others = shuffle(FILL2.filter((x) => x[2] !== vde)).slice(0, 2).map((x) => { const f = verb(x[2])?.forms[si] || ""; const [a, b] = f.split(" "); return b ? `${a} … ${b}` : a; });
  const wrongs = [pre ? `${pre}${stem}` : (v.forms[si === 1 ? 2 : 1] || stem), pre ? `${(v.forms[si === 1 ? 2 : 1] || "").split(" ")[0]} … ${pre}` : null, ...others].filter(Boolean);
  const opts = shuffle([...new Set([right, ...wrongs])].slice(0, 4)); if (!opts.includes(right)) opts[0] = right;
  const full = `${subj} ${stem} ${rest}${pre ? " " + pre : ""}.`;
  return { kind: "mc", task: `Попълни глагола: <b>${esc(vde)}</b> (${esc(v.bg)})`, prompt: `<div class="exs">${esc(subj)} ${BLANK} ${esc(rest)}${pre ? " " + BLANK : ""}.</div>`, options: shuffle(opts), answer: right, item: v, say: full, full, keys: true,
    explain: pre ? `<b>${esc(vde)}</b> е разделим: <b>${esc(stem)}</b> на 2-ро място, <b>${esc(pre)}</b> в края. Никога „${esc(pre + stem)}“ в изречение!` : `<b>${esc(vde)}</b> е неразделим — една дума: <b>${esc(stem)}</b>.` };
}
// ── глагол + Akkusativ (Übung 2): Ich kenne den Professor.
const VAKK = [["besuchen", "Du", 1, "der Großvater"], ["bezahlen", "Ihr", 4, "die Fahrkarte"], ["buchen", "Du", 1, "die Reise"], ["hören", "Ihr", 4, "die CD"], ["kennen", "Ich", 0, "der Professor"], ["kaufen", "Sie", 5, "das Deutschbuch"],
  ["lernen", "Wir", 3, "pl Wörter"], ["brauchen", "Du", 1, "das Wörterbuch"], ["trinken", "Ich", 0, "der Orangensaft"], ["verstehen", "Er", 2, "das Wort"], ["zählen", "Wir", 3, "pl Stühle"], ["essen", "Er", 2, "das Eis"],
  ["lesen", "Du", 1, "die Zeitung"], ["nehmen", "Er", 2, "das Steak"], ["sehen", "Du", 1, "der Film"], ["tragen", "Eva", 2, "die Tasche"], ["haben", "Du", 1, "die Kamera"], ["putzen", "Er", 2, "pl Schuhe"], ["fragen", "Du", 1, "der Lehrer"], ["bestellen", "Ich", 0, "der Weißwein"]];
function genVerbAkk() {
  const [vde, subj, si, np] = rnd(VAKK), v = verb(vde); if (!v) return genAkk();
  const { art: g, de } = NP(np), def = Math.random() < 0.55, pl = g === "pl";
  const art = pl ? (def ? "die" : "") : def ? FORMS[g].acc : FORMS[g].indAcc;
  const vf = v.forms[si], ansTxt = `${vf} ${art}`.trim();
  const wrongArt = pl ? (def ? "der" : "eine") : def ? (g === "der" ? "der" : g === "die" ? "den" : "den") : (g === "der" ? "ein" : g === "die" ? "einen" : "einen");
  const wrongV = v.forms[[1, 2, 0].find((k) => v.forms[k] !== vf)] || vf;
  const opts = shuffle([...new Set([ansTxt, `${vf} ${wrongArt}`, `${wrongV} ${art}`.trim(), `${wrongV} ${wrongArt}`])]);
  const full = `${subj} ${vf} ${art ? art + " " : ""}${de}${vde === "verstehen" ? " nicht" : ""}.`;
  return { kind: "mc", task: `<b>${esc(vde)}</b> + Akkusativ ${def ? "(определен член)" : "(неопределен член)"}`, prompt: `<div class="exs">${esc(subj)} ${BLANK} ${esc(de)}${vde === "verstehen" ? " nicht" : ""}.</div><div class="meta">${pl ? "мн.ч." : artTag(g) + " " + esc(de)}</div>`,
    options: opts, answer: ansTxt, item: v, say: full, full, keys: true,
    explain: `${esc(subj)} → <b>${esc(vf)}</b>. ${esc(vde)} иска „какво?“ → <b>Akkusativ</b>: ${pl ? (def ? "мн.ч. → die" : "мн.ч. без член (няма „ein“ за много)") : g === "der" ? `der → <b>${def ? "den" : "einen"}</b> (само мъжкият род се сменя!)` : `${g} → <b>${art}</b> (без промяна)`}.` };
}
// ── местоимения в Akkusativ
const PRAKK = [["der Tee", "Trinken"], ["das Bier", "Trinken"], ["der Orangensaft", "Trinken"], ["der Salat", "Essen"], ["das Kotelett", "Essen"], ["der Apfelsaft", "Trinken"], ["das Mineralwasser", "Trinken"], ["pl Bananen", "Essen"],
  ["die Zigarette", "Rauchen"], ["die Salami", "Essen"], ["das Buch", "Lesen"], ["der Kuchen", "Essen"], ["die Verkäuferin", "Kennen"], ["der Film", "Kennen"], ["pl Studentinnen", "Kennen"], ["die Stadt", "Kennen"], ["das Hotel", "Kennen"], ["der Politiker", "Kennen"], ["die Suppe", "Essen"], ["die Milch", "Trinken"]];
const ACCP = { der: "ihn", die: "sie", das: "es", pl: "sie" };
function genPronAkk() {
  const r = Math.random();
  if (r < 0.3) { // Ich kenne Maria, aber sie kennt mich nicht.
    const P = [["Ich", "kenne", "Maria", "sie", "kennt", "mich"], ["Du", "kennst", "den Juraprofessor", "er", "kennt", "dich"], ["Maria", "kennt", "den Lehrer", "er", "kennt", "sie"], ["Wir", "kennen", "Arnold Schwarzenegger", "er", "kennt", "uns"],
      ["Ihr", "kennt", "mich", "ich", "kenne", "euch"], ["Das Mädchen", "kennt", "Paul", "er", "kennt", "es"], ["Herr Meier", "kennt", "Frau Schneider", "sie", "kennt", "ihn"], ["Frau Berg", "kennt", "dich", "du", "kennst", "sie"]];
    const [s1, v1, o1, s2, v2, o2] = rnd(P), full = `${s1} ${v1} ${o1}, aber ${s2} ${v2} ${o2} nicht.`;
    return { kind: "mc", task: "Кого? — местоимение в Akkusativ", prompt: `<div class="exs">${esc(s1)} ${esc(v1)} ${esc(o1)}, aber ${esc(s2)} ${esc(v2)} ${BLANK} nicht.</div>`, options: shuffle(["mich", "dich", "ihn", "sie", "es", "uns", "euch"].filter((x) => x !== o2).slice(0, 3).concat(o2)), answer: o2, say: full, full, keys: true,
      explain: `Подлогът на първата част (<b>${esc(s1)}</b>) е обектът на втората → Akkusativ: <b>${o2}</b>. Таблицата: ich → mich, du → dich, er → <b>ihn</b>, sie → sie, es → es, wir → uns, ihr → euch, sie/Sie → sie/Sie.` };
  }
  const [np, vb] = rnd(PRAKK), { art: g, de } = NP(np), pl = g === "pl", art = pl ? "die" : FORMS[g].acc, p = ACCP[g];
  const isKennen = vb === "Kennen", vIch = { Trinken: "trinke", Essen: "esse", Rauchen: "rauche", Lesen: "lese", Kennen: "kenne" }[vb];
  const q = isKennen ? `Kennst du ${art} ${de}?` : `${vb} Sie ${art} ${de}?`;
  const a = isKennen ? `Natürlich kenne ich ${p}.` : `Nein, ich ${vIch} ${p} nicht.`;
  const shown = isKennen ? `Natürlich kenne ich ${BLANK}.` : `Nein, ich ${vIch} ${BLANK} nicht.`;
  return { kind: "mc", task: "Замени с местоимение (ihn / sie / es)", prompt: `<div class="exs">${esc(q)}<br>– ${shown}</div>`, options: ["ihn", "sie", "es", "er"], answer: p, say: `${q} ${a}`, full: a, keys: true,
    explain: `${pl ? "мн.ч." : artTag(g)} ${esc(de)} в Akkusativ → <b>${p}</b>. ${g === "der" ? "der → <b>ihn</b> (не „er“ — er е само за подлог!)" : g === "die" || pl ? "die / мн.ч. → <b>sie</b>" : "das → <b>es</b>"}.` };
}
// ── притежателни в Akkusativ
const OWN = [["Ich", "mein", 0], ["Du", "dein", 1], ["Peter", "sein", 2], ["Anna", "ihr", 2], ["Wir", "unser", 3], ["Ihr", "euer", 4], ["Die Gäste", "ihr", 5]];
const POSS_N = ["der Onkel", "der Großvater", "der Vater", "der Kugelschreiber", "der Computer", "der Schirm", "die Tante", "die Freundin", "die Mutter", "die Tasche", "das Fahrrad", "das Zimmer", "das Auto", "das Buch", "pl Schuhe", "pl Eltern", "pl Freunde"];
const possAkk = (root, g) => { const e = g === "der" ? "en" : g === "die" || g === "pl" ? "e" : ""; return root === "euer" && e ? "eur" + e : root + e; };
function genPossAkk() {
  const [who, root, si] = rnd(OWN), pick = rnd(POSS_N), { art: g, de } = NP(pick);
  const nom = Math.random() < 0.3;
  const person = /Onkel|Großvater|Vater|Tante|Freundin|Mutter|Eltern|Freunde/.test(pick);
  const vb = rnd(person ? [["besuchen"], ["fragen"], ["sehen"]] : [["suchen"], ["brauchen"], ["sehen"]]);
  const v = verb(vb[0]), vf = v.forms[si];
  const ans = nom ? (g === "die" || g === "pl" ? (root === "euer" ? "eure" : root + "e") : root) : possAkk(root, g);
  const full = nom ? `Das ist ${ans} ${de}.` : `${who} ${vf} ${ans} ${de}.`;
  const variants = [...new Set([root, root === "euer" ? "eure" : root + "e", root === "euer" ? "euren" : root + "en", root === "euer" ? "euer" : root + "er"])];
  return { kind: "mc", task: nom ? `Чие е? (${esc(who)})` : "Притежателно в Akkusativ", prompt: `<div class="exs">${nom ? `<span class="muted">${esc(who)}:</span> Das ist ${BLANK} ${esc(de)}.` : `${esc(who)} ${esc(vf)} ${BLANK} ${esc(de)}.`}</div><div class="meta">${g === "pl" ? "мн.ч." : artTag(g) + " " + esc(de)}</div>`,
    options: shuffle(variants.slice(0, 4)), answer: ans, say: full, full, keys: true,
    explain: `${esc(who)} → <b>${root}</b>. ${nom ? "След „Das ist“ → Nominativ" : `${esc(vb[0])} → какво/кого? → <b>Akkusativ</b>`}: ${g === "pl" ? "мн.ч." : artTag(g)} → <b>${ans}</b>.${!nom && g === "der" ? " Мъжки род в Akkusativ: -en (meinen, seinen, euren)." : ""}${root === "euer" && ans !== "euer" ? " ⚠️ euer губи e: eure, euren." : ""}` };
}
// ── отрицание: nicht или kein, и къде стои nicht
const NEG_T = [
  ["Liest du?", "Nein, ich lese nicht.", ["Nein, ich lese kein.", "Nein, ich nicht lese."], "Само глагол → <b>nicht</b> в края."],
  ["Lernst du Spanisch?", "Nein, ich lerne nicht Spanisch.", ["Nein, ich lerne kein Spanisch nicht.", "Nein, ich nicht lerne Spanisch."], "Езици/предмети на учене: nicht + език (често и „kein Spanisch“ — също е правилно разговорно)."],
  ["Kennst du Lisa?", "Nein, ich kenne Lisa nicht.", ["Nein, ich kenne nicht Lisa nicht.", "Nein, ich kenne keine Lisa."], "Име/конкретен човек → <b>nicht</b> накрая."],
  ["Tanzt du gern?", "Nein, ich tanze nicht gern.", ["Nein, ich tanze gern nicht.", "Nein, ich tanze kein gern."], "<b>nicht</b> стои пред gern."],
  ["Wohnst du in Berlin?", "Nein, ich wohne nicht in Berlin.", ["Nein, ich wohne in Berlin nicht.", "Nein, ich wohne kein Berlin."], "<b>nicht</b> стои пред мястото (in Berlin)."],
  ["Ist das ein Apfel?", "Nein, das ist kein Apfel.", ["Nein, das ist nicht ein Apfel.", "Nein, das ist keinen Apfel."], "ein + съществително → <b>kein</b>. След ist е Nominativ → kein (не keinen)."],
  ["Ist das eine Orange?", "Nein, das ist keine Orange.", ["Nein, das ist nicht eine Orange.", "Nein, das ist kein Orange."], "eine → <b>keine</b>."],
  ["Sind das Äpfel?", "Nein, das sind keine Äpfel.", ["Nein, das sind nicht Äpfel.", "Nein, das sind kein Äpfel."], "Мн.ч. без член → <b>keine</b>."],
  ["Trinkst du Bier?", "Nein, ich trinke kein Bier.", ["Nein, ich trinke nicht Bier.", "Nein, ich trinke Bier nicht."], "Напитки и храни без член → <b>kein</b>."],
  ["Hast du ein Auto?", "Nein, ich habe kein Auto.", ["Nein, ich habe nicht ein Auto.", "Nein, ich habe keinen Auto."], "ein Auto (das) → <b>kein</b> Auto."],
  ["Hast du einen Computer?", "Nein, ich habe keinen Computer.", ["Nein, ich habe kein Computer.", "Nein, ich habe nicht einen Computer."], "einen (der, Akkusativ) → <b>keinen</b>."],
  ["Bist du krank?", "Nein, ich bin nicht krank.", ["Nein, ich bin kein krank.", "Nein, ich bin krank nicht."], "Прилагателно → <b>nicht</b> пред него."],
  ["Gehst du ins Kino?", "Nein, ich gehe nicht ins Kino.", ["Nein, ich gehe ins Kino nicht.", "Nein, ich gehe kein Kino."], "<b>nicht</b> пред посоката (ins Kino)."],
  ["Arbeitet Paul morgen?", "Nein, er arbeitet morgen nicht.", ["Nein, er arbeitet nicht morgen nicht.", "Nein, er arbeitet kein morgen."], "При време (morgen) → <b>nicht</b> обикновено след него, в края."],
  ["Kommst du mit?", "Nein, ich komme nicht mit.", ["Nein, ich komme mit nicht.", "Nein, ich nicht mitkomme."], "Разделим глагол → <b>nicht</b> пред представката."],
  ["Kannst du schwimmen?", "Nein, ich kann nicht schwimmen.", ["Nein, ich kann schwimmen nicht.", "Nein, ich kann kein schwimmen."], "Модален + инфинитив → <b>nicht</b> пред инфинитива."],
  ["Hast du Zeit?", "Nein, ich habe keine Zeit.", ["Nein, ich habe nicht Zeit.", "Nein, ich habe Zeit nicht."], "Съществително без член → <b>keine</b>."],
  ["Besuchst du Klaus?", "Nein, ich besuche Klaus nicht.", ["Nein, ich besuche keinen Klaus.", "Nein, ich nicht besuche Klaus."], "Име → <b>nicht</b> накрая."]];
function genNeg() {
  const [q, a, w, why] = rnd(NEG_T);
  return { kind: "mc", task: "Отговори с „не“ (nicht / kein)", prompt: `<div class="exs">${esc(q)}</div>`, options: shuffle([a, ...w]), answer: a, say: `${q} ${a}`, full: a, keys: true,
    explain: `${why}<br>Правило: <b>kein</b> = „не + ein“ (пред съществително без член или с ein). <b>nicht</b> — за всичко останало.` };
}
// ── Ja / Nein / Doch
const DOCH_V = [["Studierst du", "ich studiere", "ich studiere nicht"], ["Lernst du Deutsch", "ich lerne Deutsch", "ich lerne nicht Deutsch"], ["Kommst du aus Tokio", "ich komme aus Tokio", "ich komme nicht aus Tokio"],
  ["Arbeitest du in München", "ich arbeite in München", "ich arbeite nicht in München"], ["Gehst du ins Kino", "ich gehe ins Kino", "ich gehe nicht ins Kino"], ["Trinkst du Tee", "ich trinke Tee", "ich trinke keinen Tee"],
  ["Wohnst du in Passau", "ich wohne in Passau", "ich wohne nicht in Passau"], ["Reist du nach England", "ich reise nach England", "ich reise nicht nach England"], ["Hast du Zeit", "ich habe Zeit", "ich habe keine Zeit"]];
function genDoch() {
  const [q, a, aNeg] = rnd(DOCH_V), neg = Math.random() < 0.55, plus = Math.random() < 0.55;
  const qq = neg ? (/ (Tee|Zeit)$/.test(q) ? q.replace(/ (Tee|Zeit)$/, (m, x) => ` ${x === "Tee" ? "keinen" : "keine"} ${x}`) + "?" : `${q.split(" ").slice(0, 2).join(" ")} nicht ${q.split(" ").slice(2).join(" ")}`.trim() + "?") : `${q}?`;
  const ans = plus ? `${neg ? "Doch" : "Ja"}, ${a}.` : `Nein, ${aNeg}.`;
  const opts = [...new Set([`Ja, ${a}.`, `Doch, ${a}.`, `Nein, ${aNeg}.`])];
  return { kind: "mc", task: `Ja, Nein или Doch? (отговорът е ${plus ? "<b>положителен +</b>" : "<b>отрицателен −</b>"})`, prompt: `<div class="exs">${esc(qq)}</div>`, options: shuffle(opts), answer: ans, say: `${qq} ${ans}`, full: ans, keys: true,
    explain: plus ? (neg ? "Въпросът е <b>отрицателен</b> („… nicht?“), а отговорът е „да“ → <b>Doch!</b> (Ja тук звучи грешно)." : "Нормален въпрос + „да“ → <b>Ja</b>.") : "Отговор „не“ → <b>Nein</b> + nicht/kein." };
}
// ── предлози с Akkusativ
const PAKK = [["Paul arbeitet ohne ___ Pause.", "ohne", "die Pause", "ind"], ["Der Hund läuft um ___ Baum.", "um", "der Baum", "def"], ["Er läuft gegen ___ Stuhl.", "gegen", "der Stuhl", "def"],
  ["Sie geht nie ohne ___ Schirm spazieren.", "ohne", "der Schirm", "ind"], ["Das Geschenk ist für ___ Großvater.", "für", "der Großvater", "def"], ["Peter geht durch ___ Stadt.", "durch", "die Stadt", "def"],
  ["Robert fährt für ___ Woche nach Italien.", "für", "die Woche", "ind"], ["Wo ist der Schlüssel für ___ Keller?", "für", "der Keller", "def"], ["Er geht ohne ___ Erklärung.", "ohne", "die Erklärung", "ind"],
  ["Wir spielen gegen ___ Mannschaft aus München.", "gegen", "die Mannschaft", "def"], ["Peter muss für ___ Prüfung lernen.", "für", "die Prüfung", "def"], ["Die Gäste sitzen um ___ Tisch.", "um", "der Tisch", "def"],
  ["Er sieht durch ___ Fenster.", "durch", "das Fenster", "def"], ["Ich bin gegen ___ Plan.", "gegen", "der Plan", "def"], ["Das Buch ist für ___ Kind.", "für", "das Kind", "def"], ["Er kommt ohne ___ Grund.", "ohne", "der Grund", "ind"]];
function genPraepAkk() {
  const [s0, p, np, kind] = rnd(PAKK), { art: g } = NP(np);
  if (Math.random() < 0.35) { // избери предлога
    const art = kind === "def" ? FORMS[g].acc : FORMS[g].indAcc, full = s0.replace("___", art), shown = full.replace(new RegExp(`\\b${p} `), "___ ");
    return { kind: "mc", task: "Кой предлог (+ Akkusativ)?", prompt: `<div class="exs">${esc(shown).replace("___", BLANK)}</div>`, options: shuffle([p, ...shuffle(["für", "ohne", "gegen", "durch", "um"].filter((x) => x !== p)).slice(0, 3)]),
      answer: p, say: full, full, keys: true, explain: `<b>${p}</b> = ${{ für: "за", ohne: "без", gegen: "срещу; около", durch: "през", um: "около; в (час)", bis: "до" }[p]}. Предлозите <b>bis, durch, für, gegen, ohne, um</b> винаги искат <b>Akkusativ</b>. Мнемоника: „<b>DOGFUB</b>“ (durch, ohne, gegen, für, um, bis).` };
  }
  const art = kind === "def" ? FORMS[g].acc : FORMS[g].indAcc, full = s0.replace("___", art);
  const opts = kind === "def" ? ["den", "die", "das", "dem", "der"] : ["einen", "eine", "ein", "einem"];
  return { kind: "mc", task: `${p} + Akkusativ: кой член?`, prompt: `<div class="exs">${esc(s0).replace("___", BLANK)}</div><div class="meta">${artTag(g)} ${esc(NP(np).de)}</div>`, options: opts.slice(0, 4).includes(art) ? opts.slice(0, 4) : [...opts.slice(0, 3), art], answer: art, say: full, full, keys: true,
    explain: `След <b>${p}</b> винаги е <b>Akkusativ</b>. ${artTag(g)} → <b>${art}</b>${g === "der" ? " (der → den / ein → einen)" : " (без промяна)"}.` };
}
// ── множествено число (8 типа)
function genPlural() {
  const it = rnd(exPool((i) => countable(i) && i.pl !== i.de && i.pl.length < 18));
  const fakes = [...new Set([it.de + "e", it.de + "en", it.de + "s", it.de + "er", /e$|el$|er$/.test(it.de) ? it.de + "n" : null, deUml(it.pl) !== it.pl ? deUml(it.pl) : it.de + "e"].filter(Boolean))].filter((x) => x !== it.pl);
  const opts = shuffle([it.pl, ...shuffle(fakes).slice(0, 3)]);
  return { kind: "mc", task: "Множествено число", prompt: `<div class="exw">${deHTML(it)} → die ${BLANK}</div><div class="meta">${esc(it.bg)}</div>`, options: opts, answer: it.pl, item: it, say: "die " + it.pl, full: "die " + it.pl, keys: true,
    explain: `die <b>${esc(it.pl)}</b> — ${pluralRule(it.de, it.pl)}. В мн.ч. членът е <b>винаги die</b>. Чести модели: -e (Tische), ¨-e (Säfte), -er/¨-er (Kinder, Männer), -(e)n (Frauen, Taschen), -s (Autos), без промяна (Fenster), ¨ (Mäntel).` };
}
EX_TYPES.push(
  { k: "adjqa", skill: "Думи и употреба", ic: "↕️", t: "Ist es …? Ja / Nein + обратното", d: "Ist das Buch dick? – Ja, es ist ziemlich dick. / Nein, er ist langweilig.", gen: genAdjQA },
  { k: "farbe", skill: "Думи и употреба", ic: "🎨", t: "Welche Farbe?", d: "Welche Farbe hat die Tomate? – Sie ist rot.", gen: genFarbe },
  { k: "stark", skill: "Глаголи и словоред", ic: "💪", t: "Силни глаголи", d: "Ich nehme Tee. Du nimmst Kaffee. (a→ä, e→i, e→ie, au→äu)", gen: genStark },
  { k: "bau", skill: "Глаголи и словоред", ic: "🧱", t: "Разделим или не? Направи изречение", d: "abschließen – du – die Tür → Du schließt die Tür ab.", gen: genBau },
  { k: "fill2", skill: "Глаголи и словоред", ic: "✍️", t: "Попълни глагола (два пропуска)", d: "Du ___ im Supermarkt ___. → kaufst … ein", gen: genFill2 },
  { k: "verbakk", skill: "Граматика", ic: "🎯", t: "Глагол + Akkusativ", d: "kennen – Ich ___ ___ Professor. → kenne den", gen: genVerbAkk },
  { k: "pronakk", skill: "Граматика", ic: "👉", t: "ihn, sie, es, mich, dich…", d: "Trinken Sie den Kaffee? – Nein, ich trinke ihn nicht.", gen: genPronAkk },
  { k: "possakk", skill: "Граматика", ic: "👜", t: "meinen, deine, sein… (Akkusativ)", d: "Ich besuche meinen Onkel. · Das ist ihre Kamera.", gen: genPossAkk },
  { k: "neg", skill: "Граматика", ic: "🙅", t: "Отрицание: nicht или kein? Къде?", d: "Wohnst du in Berlin? – Nein, ich wohne nicht in Berlin.", gen: genNeg },
  { k: "doch", skill: "Граматика", ic: "‼️", t: "Ja, Nein или Doch?", d: "Studierst du nicht? – Doch, ich studiere.", gen: genDoch },
  { k: "praepakk", skill: "Граматика", ic: "🧭", t: "bis, durch, für, gegen, ohne, um", d: "Das Geschenk ist für den Großvater.", gen: genPraepAkk },
  { k: "plural", skill: "Думи и употреба", ic: "👥", t: "Множествено число", d: "der Mantel → die Mäntel (8 модела)", gen: genPlural },
);


// ═════ Картинки и слух ═════
const picPool = () => exPool((i) => !!emojiOf(i) && (["noun", "verb", "adj"].includes(i.type) || (typeof SCHEME_GROUP !== "undefined" && SCHEME_GROUP[i.de])));
const schemeGroup = (it) => (typeof SCHEME_GROUP !== "undefined" && SCHEME_GROUP[it.de]) || null;
const uniqEmo = (arr) => arr.filter((x, i, a) => a.findIndex((y) => emojiOf(y) === emojiOf(x)) === i && a.findIndex((y) => deFull(y) === deFull(x)) === i);
function picOptions(it, n = 4) {
  const g = schemeGroup(it);
  // схема (ден, месец, посока…): вариантите са от същото семейство, иначе задачата е твърде лесна
  const pool = g ? ITEMS.filter((o) => o !== it && schemeGroup(o) === g) : picPool().filter((o) => o !== it && o.type === it.type && !schemeGroup(o));
  return shuffle(uniqEmo([it, ...shuffle(pool)]).slice(0, n));
}
function genPicDE(it0) {
  const it = it0 || rnd(picPool()), opts = picOptions(it);
  return { kind: "mc", task: "Какво е на картинката? (на немски)", prompt: `<div class="picq">${emojiOf(it)}</div>`, options: opts.map(deFull), answer: deFull(it), item: it, say: deFull(it), full: exampleFor(it)?.[0], bg: exampleFor(it)?.[1], keys: true,
    explain: `${emojiOf(it)} = ${deHTML(it)} — ${esc(it.bg)}.${it.type === "noun" && it.art && it.art !== "pl" ? " " + (genderHint(it) || `Запомни го с члена и с картинката: ${artTag(it.art)} ${esc(it.de)}.`) : ""}` };
}
function genDEPic(it0) {
  const it = it0 || rnd(picPool()), opts = picOptions(it);
  return { kind: "mc", emo: true, task: "Коя картинка е това?", prompt: `<div class="exw">${deHTML(it)}</div>${trHTML(deFull(it))}`, autoSay: deFull(it), options: opts.map(emojiOf), answer: emojiOf(it), item: it, say: deFull(it), keys: true,
    explain: `${deHTML(it)} = ${emojiOf(it)} ${esc(it.bg)}` };
}
function genListenPic(it0) {
  const it = it0 || rnd(picPool()), opts = picOptions(it);
  return { kind: "mc", emo: true, task: "Чуй и избери картинката", prompt: `<button class="bigplay" data-say="${esc(deFull(it))}">${SPK}<span>чуй пак</span></button>`, autoSay: deFull(it), options: opts.map(emojiOf), answer: emojiOf(it), item: it, say: deFull(it), keys: true,
    explain: `Чу: ${deHTML(it)} [${esc(translit(deFull(it)))}] = ${emojiOf(it)} ${esc(it.bg)}` };
}
function genPicType(it0) {
  const it = it0 || rnd(picPool()), noun = it.type === "noun" && ["der", "die", "das"].includes(it.art);
  return { kind: "type", task: `Напиши на немски${noun ? " (с члена!)" : ""}`, prompt: `<div class="picq">${emojiOf(it)}</div><div class="meta">${esc(it.bg)}</div>`, answer: deFull(it),
    accept: (v) => sameDe(v, deFull(it)) || (!noun && sameDe(v, it.de)), item: it, say: deFull(it), hint: noun ? "напр. der Apfel" : "",
    explain: `${emojiOf(it)} = ${deHTML(it)} <span class="tr" style="display:inline">[${esc(translit(deFull(it)))}]</span>${noun ? " — без члена е половин дума!" : ""}` };
}
function genBGDE(it0) {
  const it = it0 || rnd(exPool((i) => ["noun", "verb", "adj", "adv"].includes(i.type) && !/\s/.test(i.de)));
  const opts = shuffle([it, ...shuffle(exPool((o) => o.type === it.type && o !== it && o.bg !== it.bg && !/\s/.test(o.de))).slice(0, 3)]);
  return { kind: "mc", task: "Как е на немски?", prompt: `${emojiOf(it) ? `<div class="cemo">${emojiOf(it)}</div>` : ""}<div class="mid">${esc(it.bg)}</div>`, options: opts.map(deFull), answer: deFull(it), item: it, say: deFull(it), full: exampleFor(it)?.[0], bg: exampleFor(it)?.[1], keys: true,
    explain: `${deHTML(it)} = ${esc(it.bg)}${it.note ? `<br>💡 ${esc(it.note)}` : ""}` };
}
function genDEBG(it0) {
  const it = it0 || rnd(exPool((i) => ["noun", "verb", "adj", "adv"].includes(i.type)));
  const opts = shuffle([it.bg, ...[...new Set(shuffle(exPool((o) => o.type === it.type && o !== it && o.bg !== it.bg)).map((o) => o.bg))].slice(0, 3)]);
  return { kind: "mc", task: "Какво значи?", prompt: `<div class="exw">${deHTML(it)}</div>${trHTML(deFull(it))}`, autoSay: deFull(it), options: opts, answer: it.bg, item: it, say: deFull(it), full: exampleFor(it)?.[0], bg: exampleFor(it)?.[1], keys: true,
    explain: `${deHTML(it)} = <b>${esc(it.bg)}</b>` };
}
// ═════ Представяне на нова дума (за сесията) ═════
function introQ(it) {
  const ex = exampleFor(it);
  const extra = it.type === "verb" ? `<div class="imeta">ich ${esc(it.forms[0])} · du ${esc(it.forms[1])} · er ${esc(it.forms[2])}</div>` : it.type === "noun" && it.pl ? `<div class="imeta">мн.ч.: die ${esc(it.pl)}</div>` : "";
  return { kind: "intro", item: it, task: "Нова дума", autoSay: deFull(it),
    prompt: `<div class="introc"><span class="lbadge">✨ нова дума</span>${emojiOf(it) ? `<div class="iemo">${emojiOf(it)}</div>` : ""}<div class="iw">${sayBtn(deFull(it))}${deHTML(it)}</div>${trHTML(deFull(it))}<div class="ibg">${esc(it.bg)}</div>${extra}
      ${it.note ? `<div class="inote">💡 ${esc(it.note)}</div>` : ""}${ex ? sentHTML(ex[0], ex[1], it, { bd: "full" }) : ""}</div>` };
}
function learnItems(n = 5) {
  const L = [...S.lessons].sort((a, b) => b - a);
  const cand = ITEMS.filter((i) => i.lessons.some((l) => S.lessons.has(l)) && ["noun", "verb", "adj", "adv", "word"].includes(i.type) && !/\s–\s/.test(i.de));
  const order = (i) => -Math.max(...i.lessons.filter((l) => S.lessons.has(l)));
  const isOld = (i) => (Math.min(...i.lessons) < -order(i) ? 1 : 0); // думата е от по-ранен урок → след истински новите
  const fresh = cand.filter((i) => box(i) < 0).sort((a, b) => order(a) - order(b) || isOld(a) - isOld(b));
  const weak = shuffle(cand.filter((i) => box(i) >= 0 && box(i) <= 1));
  const picked = [...fresh.slice(0, n)];
  if (picked.length < n) picked.push(...weak.slice(0, n - picked.length));
  return picked;
}
// генератор, който гръмне, просто се пропуска — сесията продължава
function safeQ(f) { try { return f() || null; } catch (e) { console.warn("пропусната задача:", e); return null; } }
function practiceFor(it) {
  const gens = [];
  if (emojiOf(it)) gens.push(genPicDE, genListenPic, genDEPic);
  gens.push(genBGDE, genDEBG);
  const out = shuffle(gens).slice(0, 2).map((g) => safeQ(() => g(it))).filter(Boolean);
  const wt = (safeQ(() => genWordTraining(it)) || []).filter((q) => q && q.task !== "Чуй думата. Какво значи?");
  out.push(...shuffle(wt).slice(0, 2));
  return out;
}
function buildLearn() {
  const items = learnItems(5); if (!items.length) return null;
  const qs = [];
  for (let k = 0; k < items.length; k += 2) {
    const grp = items.slice(k, k + 2);
    grp.forEach((it) => { if (box(it) < 0) qs.push(introQ(it)); });
    qs.push(...shuffle(grp.flatMap(practiceFor)));
  }
  qs.push(...shuffle(items).slice(0, 3).map((it) => safeQ(() => (emojiOf(it) ? genPicType(it) : genBGDE(it)))));
  for (let n = 0; n < 3; n++) qs.push(safeQ(() => rnd(EX_TYPES.filter((t) => t.gen && !["bank", "dialog", "match"].includes(t.k))).gen()));
  return { qs: qs.filter(Boolean), items };
}

EX_TYPES.push(
  { k: "picde", skill: "Картинки и слух", ic: "🖼️", t: "Картинка → немски", d: "🍎 → der Apfel", gen: () => genPicDE() },
  { k: "depic", skill: "Картинки и слух", ic: "🔤", t: "Немски → картинка", d: "der Apfel → 🍎", gen: () => genDEPic() },
  { k: "listenpic", skill: "Картинки и слух", ic: "👂", t: "Чуй → картинка", d: "Чуваш думата и избираш картинката", gen: () => genListenPic() },
  { k: "pictype", skill: "Картинки и слух", ic: "⌨️", t: "Картинка → напиши", d: "🍞 → напиши „das Brot“", gen: () => genPicType() },
  { k: "bgde", skill: "Картинки и слух", ic: "🇧🇬", t: "Български → немски", d: "„ябълка“ → der Apfel", gen: () => genBGDE() },
  { k: "debg", skill: "Картинки и слух", ic: "🇩🇪", t: "Немски → български", d: "der Apfel → „ябълка“", gen: () => genDEBG() },
);

// ── урок 10 (Kapitel 3, C2, C7, A27, B3, B4)
// C2: Brauchst du …? – Nein, ich brauche keinen/keine/kein …
const BRAUCH_N = [["der", "Wecker"], ["das", "Radio"], ["die", "Lampe"], ["der", "Kugelschreiber"], ["die", "Brille"], ["der", "Drucker"], ["die", "Zeitung"], ["der", "Schlüssel"],
  ["das", "Regal"], ["das", "Faxgerät"], ["die", "Kaffeemaschine"], ["das", "Wörterbuch"], ["der", "Terminkalender"], ["die", "Eintrittskarte"], ["der", "Computer"], ["das", "Auto"], ["die", "Tasche"], ["der", "Stuhl"]];
const BRAUCH_P = [["Brauchst du", "ich brauche", "ти", "ми"], ["Braucht ihr", "wir brauchen", "ви", "ни"], ["Brauchen Sie", "ich brauche", "Ви", "ми"], ["Braucht er", "er braucht", "му", "му"], ["Braucht sie", "sie braucht", "ѝ", "ѝ"], ["Braucht man", "man braucht", "", ""]];
const bgOf = (de) => (ITEMS.find((i) => i.de === de)?.bg || de).split(/[,;(]/)[0].trim();
const INDEF_AKK = { der: "einen", die: "eine", das: "ein" }, KEIN_AKK = { der: "keinen", die: "keine", das: "kein" };
function genBrauchen() {
  const [art, n] = rnd(BRAUCH_N), [q, a, bq, ba] = rnd(BRAUCH_P), askArt = Math.random() < 0.5;
  const full = `${q} ${INDEF_AKK[art]} ${n}? – Nein, ${a} ${KEIN_AKK[art]} ${n}.`, nb = bgOf(n);
  const bg = `Трябва ли ${bq ? bq + " " : ""}${nb}? – Не, не ${ba ? ba + " " : ""}трябва ${nb}.`.replace("ли  ", "ли ");
  if (askArt) return { kind: "mc", task: "Попълни члена (Akkusativ след brauchen)", prompt: `<div class="exs">${esc(q)} ___ ${esc(n)}?</div><div class="meta">${art} ${esc(n)}</div>`,
    options: ["einen", "eine", "ein"], answer: INDEF_AKK[art], say: full, full, bg, keys: true,
    explain: `${artTag(art)} ${esc(n)} → brauchen иска <b>Akkusativ</b>: ${art === "der" ? "само при der ein → <b>einen</b>" : `при ${art} не се сменя → <b>${INDEF_AKK[art]}</b>`}.` };
  return { kind: "mc", task: "Отговори с „не“ (kein в Akkusativ)", prompt: `<div class="exs">${esc(q)} ${INDEF_AKK[art]} ${esc(n)}?</div><div class="exs">Nein, ${esc(a)} ___ ${esc(n)}.</div>`,
    options: ["keinen", "keine", "kein", "nicht"], answer: KEIN_AKK[art], say: full, full, bg, keys: true,
    explain: `${INDEF_AKK[art]} ${esc(n)} → <b>${KEIN_AKK[art]}</b> ${esc(n)}: kein се държи точно като ein (${art === "der" ? "einen → keinen" : art === "die" ? "eine → keine" : "ein → kein"}). „nicht“ не става — пред съществително с ein е <b>kein</b>.` };
}
// C7: сложни думи — последната дума решава члена
const KOMPOS = [["das Zimmer", "die Nummer", "die Zimmernummer"], ["das Zimmer", "der Schlüssel", "der Zimmerschlüssel"], ["das Hotel", "das Restaurant", "das Hotelrestaurant"],
  ["der Kredit", "die Karte", "die Kreditkarte"], ["das Bier", "der Garten", "der Biergarten"], ["die Musik", "das Instrument", "das Musikinstrument"], ["die Industrie", "der Roboter", "der Industrieroboter"],
  ["das Hotel", "die Rezeption", "die Hotelrezeption"], ["die Stadt", "das Zentrum", "das Stadtzentrum"], ["die Industrie", "das Museum", "das Industriemuseum"], ["der Termin", "der Kalender", "der Terminkalender"],
  ["der Computer", "das Programm", "das Computerprogramm"], ["das Telefon", "die Nummer", "die Telefonnummer"], ["das Internet", "der Anschluss", "der Internetanschluss"], ["das Hotel", "das Zimmer", "das Hotelzimmer"],
  ["der Kaffee", "die Maschine", "die Kaffeemaschine"], ["das Wort", "das Buch", "das Wörterbuch"], ["der Eintritt", "die Karte", "die Eintrittskarte"], ["der Mittag", "das Essen", "das Mittagessen"], ["das Land", "die Hauptstadt", "die Landeshauptstadt"]];
function genKompos() {
  const [a, b, c] = rnd(KOMPOS), [art, word] = c.split(" ");
  return { kind: "mc", task: "Сложна дума: кой член?", prompt: `<div class="exs">${esc(a)} + ${esc(b)} = ___ ${esc(word)}</div>`, options: ["der", "die", "das"], answer: art, say: `${a}, ${b}, ${c}`, keys: true,
    explain: `<b>Последната дума решава члена</b>: ${esc(b)} → ${artTag(art)} ${esc(word)}. Първата част (${esc(a)}) само уточнява какво.${word.includes("s" + b.split(" ")[1].toLowerCase()) && !a.toLowerCase().endsWith("s") ? " (тук има -s- за „лепило“)" : ""}` };
}
// A27: части на деня
const TAGESZ = [[9, "der Morgen", "morgens"], [11, "der Vormittag", "vormittags"], [13, "der Mittag", "mittags"], [16, "der Nachmittag", "nachmittags"], [20, "der Abend", "abends"], [23, "die Nacht", "nachts"]];
const TZ_ACT = [["Ich trinke", "Kaffee", "пия кафе"], ["Ich lese", "die Zeitung", "чета вестника"], ["Ich lerne", "Deutsch", "уча немски"], ["Ich spiele", "Klavier", "свиря на пиано"], ["Ich mache", "einen Spaziergang", "се разхождам"], ["Ich sehe", "fern", "гледам телевизия"], ["Ich esse", "in der Kantine", "ям в стола"]];
const TZ_BG = { morgens: "Сутрин", vormittags: "Предобед", mittags: "На обед", nachmittags: "Следобед", abends: "Вечер", nachts: "Нощем" };
function genTageszeit() {
  const [h, noun, adv] = rnd(TAGESZ), mode = rnd([0, 1, 2]);
  if (mode === 0) return { kind: "mc", task: "Коя част от деня е?", prompt: `<div class="exw">ca. ${h}.00 Uhr</div>`, options: TAGESZ.map((t) => t[1]), answer: noun, say: noun, keys: true,
    explain: `${h}.00 Uhr → <b>${esc(noun)}</b>. Morgen 8–10 · Vormittag 10–12 · Mittag 12–14 · Nachmittag 14–18 · Abend 18–22 · Nacht след 22. Всички са der, само <b>die Nacht</b>.` };
  if (mode === 1) { const [a, b, bb] = rnd(TZ_ACT), bare = noun.split(" ")[1], full = `${a} ${adv} ${b}.`, bg = `${TZ_BG[adv]} ${bb}.`;
    return { kind: "mc", task: `Всеки ден (${esc(noun)}) — как се казва?`, prompt: `<div class="exs">${esc(a)} ___ ${esc(b)}.</div><div class="meta">всеки ден по това време</div>`, options: shuffle([adv, bare, noun, adv.replace(/s$/, "")]), answer: adv, say: full, full, bg, keys: true,
      explain: `Навик („всеки ден“) = част от деня + <b>-s</b>, с <b>малка</b> буква: ${esc(noun)} → <b>${adv}</b>. Същото значи „jeden ${esc(noun.split(" ")[1])}“.` }; }
  const pairs = [["morgen", "утре"], ["der Morgen", "сутринта"], ["gestern", "вчера"], ["vorgestern", "онзи ден"], ["übermorgen", "вдругиден"], ["heute Abend", "довечера"], ["tagsüber", "през деня"], ["nachts", "нощем"]];
  const [de, bg] = rnd(pairs);
  return { kind: "mc", task: "Какво значи?", prompt: `<div class="exw">${esc(de)}</div>`, options: shuffle([bg, ...shuffle(pairs.filter((p) => p[1] !== bg)).slice(0, 3).map((p) => p[1])]), answer: bg, say: de, keys: true,
    explain: `<b>${esc(de)}</b> = ${esc(bg)}. Капан: <b>morgen</b> (малка) = утре, <b>der Morgen</b> (голяма) = сутринта. Ред: vorgestern → gestern → heute → morgen → übermorgen.` };
}
// Ден от седмицата: heute → gestern / morgen / übermorgen
const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"], TAGE_BG = ["понеделник", "вторник", "сряда", "четвъртък", "петък", "събота", "неделя"];
function genTage() {
  const d = (Math.random() * 7) | 0, [w, off] = rnd([["morgen", 1], ["übermorgen", 2], ["gestern", -1], ["vorgestern", -2]]), ans = TAGE[(d + off + 7) % 7];
  const full = `Heute ist ${TAGE[d]}. ${w[0].toUpperCase() + w.slice(1)} ${off > 0 ? "ist" : "war"} ${ans}.`;
  const bg = `Днес е ${TAGE_BG[d]}. ${{ morgen: "Утре е", übermorgen: "Вдругиден е", gestern: "Вчера беше", vorgestern: "Онзи ден беше" }[w]} ${TAGE_BG[(d + off + 7) % 7]}.`;
  return { kind: "mc", task: "Кой ден?", prompt: `<div class="exs">Heute ist ${TAGE[d]}. ${w[0].toUpperCase() + w.slice(1)} ${off > 0 ? "ist" : "war"} ___ .</div>`, options: shuffle([ans, ...shuffle(TAGE.filter((t) => t !== ans)).slice(0, 3)]), answer: ans, say: full, full, bg, keys: true,
    explain: `${esc(w)} = ${{ morgen: "утре (+1)", übermorgen: "вдругиден (+2)", gestern: "вчера (−1)", vorgestern: "онзи ден (−2)" }[w]} → <b>${ans}</b> (съкратено ${ans.slice(0, 2)}.). За миналото: <b>war</b> (беше).` };
}
// урок 11: Wann? am / um / im
const WANN = [["8 Uhr", "um", "в 8 часа"], ["halb zehn", "um", "в девет и половина"], ["10 Uhr", "um", "в 10 часа"], ["7 Uhr", "um", "в 7 часа"],
  ["Donnerstag", "am", "в четвъртък"], ["Montag", "am", "в понеделник"], ["Sonntag", "am", "в неделя"], ["Wochenende", "am", "през уикенда"], ["Morgen", "am", "сутринта"], ["Abend", "am", "вечерта"], ["Mittag", "am", "на обед"],
  ["Mai", "im", "през май"], ["Dezember", "im", "през декември"], ["Juli", "im", "през юли"], ["Januar", "im", "през януари"], ["Nacht", "in der", "през нощта"]];
const WANN_ACT = [["Ich frühstücke", "Закусвам"], ["Wir trinken Kaffee", "Пием кафе"], ["Er kocht Eier", "Той вари яйца"], ["Sie lernt Deutsch", "Тя учи немски"], ["Wir haben Hunger", "Гладни сме"]];
function genWann() {
  const [t, p, tbg] = rnd(WANN), [a, abg] = rnd(WANN_ACT);
  const full = `${a} ${p} ${t}.`, bg = `${abg} ${tbg}.`;
  const why = { um: "точен час → <b>um</b>", am: "ден или част от деня → <b>am</b> (= an + dem)", im: "месец → <b>im</b> (= in + dem)", "in der": "die Nacht → изключение: <b>in der</b> Nacht" }[p];
  return { kind: "mc", task: "Wann? am, um или im?", prompt: `<div class="exs">${esc(a)} ___ ${esc(t)}.</div>`, options: ["um", "am", "im", "in der"], answer: p, say: full, full, bg, keys: true,
    explain: `${why}. Трик: <b>um</b> (час) → <b>am</b> (ден) → <b>im</b> (месец).` };
}
// урок 11: stehen или liegen на шведската маса
const BUEF = [["Die Gläser", "stehen", "Чашите са"], ["Die Tasse", "steht", "Чашата е"], ["Die Teller", "stehen", "Чиниите са"], ["Die Kaffeemaschine", "steht", "Кафемашината е"],
  ["Das Besteck", "liegt", "Приборите са"], ["Die Brötchen", "liegen", "Хлебчетата са"], ["Die Banane", "liegt", "Бананът е"], ["Die Äpfel", "liegen", "Ябълките са"], ["Der Lachs", "liegt", "Сьомгата е"]];
function genStehLieg() {
  const [s, v, sbg] = rnd(BUEF), [w, wbg] = rnd([["dort", "там"], ["da", "там"], ["auf dem Büfett", "на шведската маса"]]);
  const full = `${s} ${v} ${w}.`, pl = /en$/.test(v), opts = pl ? ["stehen", "liegen", "steht", "liegt"] : ["steht", "liegt", "stehen", "liegen"];
  return { kind: "mc", task: "stehen или liegen?", prompt: `<div class="exs">${esc(s)} ___ ${esc(w)}.</div>`, options: opts, answer: v, say: full, full, bg: `${sbg} ${wbg}.`, keys: true,
    explain: `${v.startsWith("st") ? "изправено (чаша, чиния, уред) → <b>stehen</b>" : "легнало (прибори, хляб, плодове) → <b>liegen</b>"} · ${pl ? "мн.ч. → -en" : "ед.ч. → -t"}.` };
}
// урок 11: мерки без „von“: eine Tasse Kaffee, ein Glas Saft, eine Scheibe Brot
const MASS = [["eine Tasse", "Kaffee", "чаша кафе"], ["eine Tasse", "Kräutertee", "чаша билков чай"], ["eine Tasse", "Tee", "чаша чай"],
  ["ein Glas", "Saft", "чаша сок"], ["ein Glas", "Orangensaft", "чаша портокалов сок"], ["ein Glas", "Milch", "чаша мляко"],
  ["eine Scheibe", "Brot", "филия хляб"], ["eine Scheibe", "Käse", "резен сирене"], ["eine Scheibe", "Schinken", "резен шунка"], ["eine Scheibe", "Vollkornbrot", "филия пълнозърнест хляб"]];
function genMass() {
  const [m, f, mbg] = rnd(MASS), art = m.split(" ")[0], noun = m.split(" ")[1];
  const wrongArt = (art === "eine" ? "ein " : "eine ") + noun, other = noun === "Scheibe" ? rnd(["eine Tasse", "ein Glas"]) : "eine Scheibe";
  const full = `Ich hätte gern ${m} ${f}.`;
  return { kind: "mc", task: "Коя мярка? (Ich hätte gern …)", prompt: `<div class="exs">Ich hätte gern ___ ${esc(f)}.</div>`, options: shuffle([m, `${m} von`, wrongArt, other]), answer: m, say: full, full, bg: `Бих искал ${mbg}.`, keys: true,
    explain: `Мярка + храна <b>без „von“</b>: ${esc(m)} ${esc(f)} · ${noun === "Glas" ? "das Glas → <b>ein</b>" : `die ${noun} → <b>eine</b>`}.` };
}
// урок 12: Imperativ — du / ihr / Sie
const IMP = [ // инфинитив, du-форма сега, du!, ihr!, Sie!, допълнение, bg du!, bg ihr/Sie!, bg допълнение, правило
  ["machen", "machst", "Mach", "Macht", "Machen Sie", "die Hausaufgabe", "Напиши", "Напишете", "домашното", ""],
  ["trinken", "trinkst", "Trink", "Trinkt", "Trinken Sie", "viel Wasser", "Пий", "Пийте", "много вода", ""],
  ["essen", "isst", "Iss", "Esst", "Essen Sie", "das Gemüse", "Яж", "Яжте", "зеленчуците", "e → i остава: du isst → Iss!"],
  ["fahren", "fährst", "Fahr", "Fahrt", "Fahren Sie", "langsamer", "Карай", "Карайте", "по-бавно", "умлаутът изчезва: du fährst → Fahr!"],
  ["backen", "bäckst", "Back", "Backt", "Backen Sie", "die Mischung 30 Minuten", "Печи", "Печете", "сместа 30 минути", "умлаутът изчезва: du bäckst → Back!"],
  ["geben", "gibst", "Gib", "Gebt", "Geben Sie", "mir das Salz", "Подай", "Подайте", "ми солта", "e → i остава: du gibst → Gib!"],
  ["nehmen", "nimmst", "Nimm", "Nehmt", "Nehmen Sie", "ein Stück Kuchen", "Вземи", "Вземете", "парче кекс", "e → i остава: du nimmst → Nimm!"],
  ["lesen", "liest", "Lies", "Lest", "Lesen Sie", "das Rezept", "Прочети", "Прочетете", "рецептата", "e → ie остава: du liest → Lies!"],
  ["schneiden", "schneidest", "Schneide", "Schneidet", "Schneiden Sie", "die Zwiebel", "Нарежи", "Нарежете", "лука", "основа на -d → +e: Schneide!"],
  ["schälen", "schälst", "Schäl", "Schält", "Schälen Sie", "die Kartoffeln", "Обели", "Обелете", "картофите", ""],
  ["braten", "brätst", "Brat", "Bratet", "Braten Sie", "das Fleisch", "Изпържи", "Изпържете", "месото", "умлаутът изчезва: du brätst → Brat!"],
  ["sein", "bist", "Sei", "Seid", "Seien Sie", "bitte leise", "Бъди", "Бъдете", "тих, моля", "неправилен: Sei! · Seid! · Seien Sie!"],
  ["schreiben", "schreibst", "Schreib", "Schreibt", "Schreiben Sie", "den Satz", "Напиши", "Напишете", "изречението", ""],
  ["mischen", "mischst", "Misch", "Mischt", "Mischen Sie", "alles in einer Schüssel", "Смеси", "Смесете", "всичко в купа", ""]];
const IMP_WHO = { du: ["на приятел (du)", 2], ihr: ["на двама приятели (ihr)", 3], Sie: ["учтиво (Sie)", 4] };
function genImperativ() {
  const v = rnd(IMP), who = rnd(Object.keys(IMP_WHO)), ans = v[IMP_WHO[who][1]];
  const full = `${ans} ${v[5]}!`, bg = `${who === "du" ? v[6] : v[7]} ${v[8]}!`;
  const opts = shuffle([...new Set([v[2], v[3], v[4], v[1][0].toUpperCase() + v[1].slice(1)])]);
  const rule = { du: `du ${v[1]} → маха се du и -st → <b>${v[2]}!</b>`, ihr: `ihr-формата без ihr → <b>${v[3]}!</b>`, Sie: `инфинитив + Sie → <b>${v[4]}!</b>` }[who];
  return { kind: "mc", task: `Кажи го ${IMP_WHO[who][0]}`, prompt: `<div class="exs">___ ${esc(v[5])}!</div><div class="exh">${esc(bg)}</div>`, options: opts, answer: ans, say: full, full, bg, keys: true,
    explain: `${rule}${v[9] && who === "du" ? ` · ${v[9]}` : ""}` };
}
// урок 12: опаковки — eine Flasche Wasser, ein Becher Joghurt
const PACK_BG = { "eine Flasche": "бутилка", "eine Dose": "консерва", "ein Becher": "кофичка", "eine Packung": "пакет", "eine Tüte": "торбичка", "eine Tafel": "блокче", "ein Stück": "парче", "ein Glas": "буркан" };
const PACK = [["Wasser", "вода", ["eine Flasche"]], ["Wein", "вино", ["eine Flasche"]], ["Joghurt", "кисело мляко", ["ein Becher"]], ["Sahne", "сметана", ["ein Becher"]],
  ["Schokolade", "шоколад", ["eine Tafel"]], ["Spaghetti", "спагети", ["eine Packung"]], ["Tomaten", "домати", ["eine Dose"]], ["Bohnen", "боб", ["eine Dose"]],
  ["Kuchen", "кекс", ["ein Stück"]], ["Honig", "мед", ["ein Glas"]], ["Marmelade", "конфитюр", ["ein Glas"]], ["Äpfel", "ябълки", ["eine Tüte"]]];
function genVerpack() {
  const [f, fbg, ok] = rnd(PACK), ans = ok[0], full = `Ich kaufe ${ans} ${f}.`;
  const wrong = shuffle(Object.keys(PACK_BG).filter((p) => !ok.includes(p) && !(["Wasser", "Wein"].includes(f) && p === "ein Glas") && !(["Kuchen", "Schokolade", "Sahne", "Joghurt", "Spaghetti"].includes(f) && p === "eine Packung"))).slice(0, 3);
  return { kind: "mc", task: "Каква опаковка?", prompt: `<div class="exs">Ich kaufe ___ ${esc(f)}.</div>`, options: shuffle([ans, ...wrong]), answer: ans, say: full, full, bg: `Купувам ${PACK_BG[ans]} ${fbg}.`, keys: true,
    explain: `${esc(ans)} ${esc(f)} = ${PACK_BG[ans]} ${fbg} — опаковка + храна <b>без „von“</b>.` };
}
// урок 12: Колко често? (лента от 7 дни)
const OFT = [[0, "nie", "никога"], [1, "einmal pro Woche", "веднъж седмично"], [2, "zweimal pro Woche", "два пъти седмично"], [3, "dreimal pro Woche", "три пъти седмично"], [7, "täglich", "всеки ден"]];
const OFT_ACT = [["Ich esse", "Fleisch", "ям месо"], ["Ich trinke", "Kaffee", "пия кафе"], ["Er kauft", "Obst", "той купува плодове"], ["Sie backt", "Kuchen", "тя пече кекс"], ["Wir essen", "Fisch", "ядем риба"]];
function genWieOft() {
  const [n, w, wbg] = rnd(OFT), [s, o, abg] = rnd(OFT_ACT), full = `${s} ${w} ${o}.`;
  const bar = [...Array(7)].map((_, i) => (i < n ? "🟧" : "⬜")).join("");
  const bg = n === 0 ? `${abg.startsWith("той") || abg.startsWith("тя") ? abg.replace(/^(той|тя) /, (m) => m[0].toUpperCase() + m.slice(1) + "никога не ") : "Никога не " + abg}.` : `${abg[0].toUpperCase() + abg.slice(1)} ${wbg}.`;
  return { kind: "mc", task: "Колко често? (🟧 = ден, в който го прави)", prompt: `<div class="exs" style="letter-spacing:2px">${bar}</div><div class="exs">${esc(s)} ___ ${esc(o)}.</div>`, options: OFT.map((x) => x[1]).filter((x) => x !== w).sort(() => Math.random() - 0.5).slice(0, 3).concat(w).sort(() => Math.random() - 0.5), answer: w, say: full, full, bg, keys: true,
    explain: `${n} ${n === 1 ? "ден" : "дни"} от 7 → <b>${esc(w)}</b> (${wbg}). Число + <b>-mal</b> = пъти: einmal, zweimal, dreimal.` };
}
// урок 13: Dativ на члена — Die Suppe schmeckt dem Mann / meiner Frau / den Kindern
const DAT_P = [["Mann", "m", "мъжа", "мъжа ми"], ["Frau", "f", "жената", "жена ми"], ["Kind", "n", "детето", "детето ми"], ["Kinder", "pl", "децата", "децата ми"],
  ["Sohn", "m", "сина", "сина ми"], ["Tochter", "f", "дъщерята", "дъщеря ми"], ["Vater", "m", "бащата", "баща ми"], ["Mutter", "f", "майката", "майка ми"],
  ["Eltern", "pl", "родителите", "родителите ми"], ["Freund", "m", "приятеля", "приятеля ми"], ["Freundin", "f", "приятелката", "приятелката ми"], ["Baby", "n", "бебето", "бебето ми"]];
const DAT_F = [["Die Suppe schmeckt {X}.", "Супата харесва на {B}."], ["Der Film gefällt {X} nicht.", "Филмът не харесва на {B}."], ["Das Buch gehört {X}.", "Книгата е на {B}."],
  ["Ich helfe {X}.", "Помагам на {B}."], ["Der Kellner empfiehlt {X} den Fisch.", "Сервитьорът препоръчва рибата на {B}."], ["Wir danken {X}.", "Благодарим на {B}."]];
const DAT_ART = { def: { m: "dem", f: "der", n: "dem", pl: "den" }, pos: { m: "meinem", f: "meiner", n: "meinem", pl: "meinen" } };
function genDativArt() {
  const [n, g, bgD, bgP] = rnd(DAT_P), [f, fbg] = rnd(DAT_F), kind = rnd(["def", "pos"]), art = DAT_ART[kind][g];
  const noun = g === "pl" && !/n$/.test(n) ? n + "n" : n, full = f.replace("{X}", `${art} ${noun}`), bg = fbg.replace("{B}", kind === "def" ? bgD : bgP);
  const opts = kind === "def" ? ["dem", "der", "den", "die"] : ["meinem", "meiner", "meinen", "meine"];
  const nom = { m: "der", f: "die", n: "das", pl: "die" }[g];
  return { kind: "mc", task: "Dativ: на кого?", prompt: `<div class="exs">${esc(f.replace("{X}", `___ ${noun}`))}</div>`, options: opts, answer: art, say: full, full, bg, keys: true,
    explain: `${nom} ${esc(n)} → Dativ <b>${art}</b> ${esc(noun)}${g === "pl" && noun !== n ? " (мн.ч. → и съществителното получава -n)" : ""}. Трик: -m (der/das), -r (die), -n (мн.ч.).` };
}
// урок 13: Dativ на местоимението — Der Film gefällt mir.
const DPRON = [["ich", "mir", "mich", "ми"], ["du", "dir", "dich", "ти"], ["er", "ihm", "ihn", "му"], ["sie (тя)", "ihr", "sie", "ѝ"], ["wir", "uns", "uns", "ни"], ["ihr", "euch", "euch", "ви"], ["sie (те)", "ihnen", "sie", "им"], ["Sie", "Ihnen", "Sie", "Ви"]];
const DPRON_F = [["Der Film gefällt {X}.", "Филмът {C} харесва."], ["Der Kuchen schmeckt {X}.", "Кексът {C} харесва."], ["Ich helfe {X}.", "Помагам {C}."], ["Das Essen schmeckt {X} nicht.", "Храната не {C} харесва."], ["Der Kellner empfiehlt {X} die Forelle.", "Сервитьорът {C} препоръчва пъстървата."]];
function genDativPron() {
  const [p, d, a, c] = rnd(DPRON), [f, fbg] = rnd(DPRON_F), full = f.replace("{X}", d), bg = fbg.replace("{C}", c);
  const others = shuffle(DPRON.map((x) => x[1]).filter((x) => x !== d && x !== a)).slice(0, a === d ? 3 : 2);
  return { kind: "mc", task: `Dativ на „${p}“`, prompt: `<div class="exs">${esc(f.replace("{X}", "___"))}</div><div class="exh">(${esc(p)})</div>`, options: shuffle([d, ...(a !== d ? [a] : []), ...others]), answer: d, say: full, full, bg, keys: true,
    explain: `${esc(p.split(" ")[0])} → Dativ <b>${d}</b>${a !== d ? ` (не „${a}“ — това е Akkusativ)` : ""}. ${f.includes("schmeckt") || f.includes("gefällt") ? "schmecken / gefallen искат Dativ: харесва <b>на кого</b>." : f.includes("helfe") ? "helfen иска Dativ: помагам <b>на кого</b>." : "empfehlen: на кого (Dativ) + какво (Akkusativ)."}` };
}
// урок 13: schmeckt или schmecken? (подлогът е храната)
const SCHM = [["Die Suppe", "Супата", 0], ["Der Fisch", "Рибата", 0], ["Das Schnitzel", "Шницелът", 0], ["Der Apfelkuchen", "Ябълковият сладкиш", 0], ["Die Erdbeeren", "Ягодите", 1], ["Die Kartoffeln", "Картофите", 1], ["Die Pommes frites", "Пържените картофи", 1], ["Der Salat", "Салатата", 0], ["Die Forellen", "Пъстървите", 1]];
function genSchmeckt() {
  const [s, sbg, pl] = rnd(SCHM), [who, wbg] = rnd([["mir", "ми"], ["dem Kind", "на детето"], ["meiner Frau", "на жена ми"], ["den Kindern", "на децата"], ["uns", "ни"]]);
  const v = pl ? "schmecken" : "schmeckt", full = `${s} ${v} ${who} gut.`;
  const bg = wbg.startsWith("на") ? `${sbg} ${pl ? "харесват" : "харесва"} ${wbg}.` : `${sbg} ${wbg} ${pl ? "харесват" : "харесва"}.`;
  return { kind: "mc", task: "schmeckt или schmecken?", prompt: `<div class="exs">${esc(s)} ___ ${esc(who)} gut.</div>`, options: ["schmeckt", "schmecken", "schmecke", "schmeckst"], answer: v, say: full, full, bg, keys: true,
    explain: `Подлогът е <b>храната</b>: ${esc(s)} = ${pl ? "мн.ч. → <b>schmecken</b>" : "ед.ч. → <b>schmeckt</b>"}. „${esc(who)}“ е Dativ (на кого), не подлог.` };
}
// урок 13: war / hatte
const WH = [["Ich", 0, "Аз"], ["Du", 1, "Ти"], ["Er", 2, "Той"], ["Wir", 3, "Ние"], ["Ihr", 4, "Вие"], ["Sie", 5, "Те"]];
const WAR = ["war", "warst", "war", "waren", "wart", "waren"], HATTE = ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"];
const WH_BG = { war: ["бях", "беше", "беше", "бяхме", "бяхте", "бяха"], hatte: ["имах", "имаше", "имаше", "имахме", "имахте", "имаха"] };
function genWarHatte() {
  const [s, k, sbg] = rnd(WH), sein = Math.random() < 0.5, forms = sein ? WAR : HATTE, ans = forms[k];
  const [rest, rbg] = sein ? rnd([["in Rom", "в Рим"], ["im Restaurant", "в ресторанта"], ["gestern in Wien", "вчера във Виена"]]) : rnd([["Glück", "късмет"], ["Hunger", "глад"], ["keine Zeit", ""]]);
  const full = `${s} ${ans} ${rest}.`;
  const bg = rest === "keine Zeit" ? `${sbg} ${["нямах", "нямаше", "нямаше", "нямахме", "нямахте", "нямаха"][k]} време.` : rest === "Hunger" ? `${sbg} ${["бях гладен", "беше гладен", "беше гладен", "бяхме гладни", "бяхте гладни", "бяха гладни"][k]}.` : `${sbg} ${WH_BG[sein ? "war" : "hatte"][k]} ${rbg}.`;
  return { kind: "mc", task: sein ? "sein в минало: war" : "haben в минало: hatte", prompt: `<div class="exs">${esc(s)} ___ ${esc(rest)}.</div>`, options: shuffle([...new Set(forms)]), answer: ans, say: full, full, bg, keys: true,
    explain: `${sein ? "sein → war" : "haben → hatte"}: ich ${forms[0]}, du ${forms[1]}, er ${forms[2]}, wir ${forms[3]}, ihr ${forms[4]}, sie ${forms[5]} · ich = er (без окончание).` };
}
// B3: Wo liegt …?
const STADT_LAGE = [["Berlin", "im Osten"], ["Hamburg", "im Norden"], ["München", "im Süden"], ["Köln", "im Westen"], ["Dresden", "im Osten"], ["Hannover", "im Norden"], ["Düsseldorf", "im Westen"],
  ["Kassel", "in der Mitte"], ["Rostock", "im Nordosten"], ["Bremen", "im Nordwesten"], ["Stuttgart", "im Südwesten"], ["Passau", "im Südosten"], ["Frankfurt an der Oder", "im Osten"], ["Leipzig", "im Osten"]];
const LAGE_BG = { "im Osten": "източната", "im Westen": "западната", "im Norden": "северната", "im Süden": "южната", "im Nordosten": "североизточната", "im Nordwesten": "северозападната", "im Südosten": "югоизточната", "im Südwesten": "югозападната" };
const STADT_BG = { Berlin: "Берлин", Hamburg: "Хамбург", München: "Мюнхен", Köln: "Кьолн", Dresden: "Дрезден", Hannover: "Хановер", Düsseldorf: "Дюселдорф", Kassel: "Касел", Rostock: "Росток", Bremen: "Бремен", Stuttgart: "Щутгарт", Passau: "Пасау", "Frankfurt an der Oder": "Франкфурт на Одер", Leipzig: "Лайпциг" };
function genLage() {
  const [st, lage] = rnd(STADT_LAGE), full = `${st} liegt ${lage} von Deutschland.`;
  const bg = lage === "in der Mitte" ? `${STADT_BG[st]} се намира в средата на Германия.` : `${STADT_BG[st]} се намира в ${LAGE_BG[lage]} част на Германия.`;
  if (Math.random() < 0.5) { const word = lage.split(" ").pop(), right = lage.startsWith("in der") ? "in der" : "im";
    return { kind: "mc", task: "im или in der?", prompt: `<div class="exs">${esc(st)} liegt ___ ${esc(word)} von Deutschland.</div>`, options: ["im", "in der", "in die", "am"], answer: right, say: full, full, bg, keys: true,
      explain: right === "im" ? `der ${esc(word)} → in + dem = <b>im</b>. Всички посоки са der.` : `<b>die</b> Mitte → <b>in der</b> Mitte (единственото die).` }; }
  return { kind: "mc", task: `Wo liegt ${esc(st)}? (по картата от учебника)`, prompt: `<div class="exs">${esc(st)} liegt ___ von Deutschland.</div>`, options: shuffle([lage, ...shuffle([...new Set(STADT_LAGE.map((x) => x[1]))].filter((x) => x !== lage)).slice(0, 3)]), answer: lage, say: full, full, bg, keys: true,
    explain: `${esc(full)} · север = Norden, юг = Süden, изток = Osten, запад = Westen.` };
}
// B4: превъзходна степен
const SUPER = [["berühmt", "das", "Wirtshaus", "berühmteste", "Кръчмата е най-прочута.", "най-прочутата кръчма"], ["bekannt", "die", "Bilder", "bekanntesten", "Картините са най-известни.", "най-известните картини"],
  ["bedeutend", "das", "Museum", "bedeutendste", "Музеят е най-значим.", "най-значимият музей"], ["groß", "die", "Stadt", "größte", "Градът е най-голям.", "най-големият град"],
  ["klein", "das", "Zimmer", "kleinste", "Стаята е най-малка.", "най-малката стая"], ["alt", "das", "Haus", "älteste", "Къщата е най-стара.", "най-старата къща"],
  ["modern", "der", "Computer", "modernste", "Компютърът е най-модерен.", "най-модерният компютър"], ["interessant", "das", "Buch", "interessanteste", "Книгата е най-интересна.", "най-интересната книга"]];
function genSuper() {
  const [adj, art, n, sup, bgAm, bgPre] = rnd(SUPER), pl = n === "Bilder";
  if (Math.random() < 0.5) {
    const am = "am " + (sup.endsWith("en") ? sup : sup + "n"), wrong = ["am " + adj + "sten", adj + "er", "am " + adj + "esten"].filter((x) => x !== am);
    const full = `${art === "die" && pl ? "Die Bilder sind" : `${art[0].toUpperCase() + art.slice(1)} ${n} ist`} ${am}.`;
    return { kind: "mc", task: `Най-… : ${esc(adj)} → ?`, prompt: `<div class="exs">${esc(full.replace(am, "___"))}</div>`, options: shuffle([...new Set([am, ...wrong])]).slice(0, 4), answer: am, say: full, full, bg: bgAm, keys: true,
      explain: `След глагола: <b>am …sten</b> → ${esc(am)}.${/[tdsßz]$/.test(adj) && !adj.endsWith("end") ? " След -t/-d/-s/-z се вмъква <b>-e-</b>." : adj.endsWith("end") ? " При -end: без -e- (bedeutendsten)." : ""}${["groß", "alt"].includes(adj) ? " Тук има и умлаут." : ""}` };
  }
  const full = `${art[0].toUpperCase() + art.slice(1)} ${sup} ${n}`;
  return { kind: "mc", task: "Най-… пред съществително", prompt: `<div class="exs">${art} ___ ${esc(n)} (${esc(adj)})</div>`, options: shuffle([sup, adj + "er", "am " + sup + (sup.endsWith("en") ? "" : "n"), adj]), answer: sup, say: full, full, bg: bgPre, keys: true,
    explain: `Пред съществително: член + <b>…ste</b>${pl ? " (мн.ч. → -sten)" : ""}: ${art} <b>${esc(sup)}</b> ${esc(n)}. „am …sten“ е само след ist/sind.` };
}
// A26: Öffnungszeiten — четене на табела
const MUSEEN = [["Stadtmuseum", "Di.–So.", "10.00", "18.00", "Montag"], ["Ägyptisches Museum", "Di.–Sa.", "13.00", "17.00", "Sonntag und Montag"], ["Fotomuseum", "Mo.–Fr.", "14.00", "18.00", "Samstag und Sonntag"],
  ["Industriemuseum", "Mo.–Sa.", "9.00", "18.00", "Sonntag"], ["Museum für Natur und Technik", "Mi.–So.", "10.00", "17.00", "Montag und Dienstag"]];
function genOeffnung() {
  const [m, days, from, to, closed] = rnd(MUSEEN), q = Math.random() < 0.5;
  const sign = `<div class="ocard"><b>${esc(m)}</b><div>${esc(days)} ${from} bis ${to} Uhr</div></div>`;
  if (q) { const full = `Das ${m.replace("Ägyptisches", "Ägyptische")} hat von ${from} bis ${to} Uhr geöffnet.`, bg = `Музеят е отворен от ${from} до ${to} часа.`, wrongs = [`von ${to} bis ${from} Uhr`, `um ${from} Uhr`, `bis ${from} Uhr`];
    return { kind: "mc", task: "Wann hat das Museum geöffnet?", prompt: sign, options: shuffle([`von ${from} bis ${to} Uhr`, ...wrongs]), answer: `von ${from} bis ${to} Uhr`, say: full, full, bg, keys: true,
      explain: `<b>von</b> … <b>bis</b> = от … до. ${esc(days)} = ${esc(days.replace("Mo.", "Montag").replace("Di.", "Dienstag").replace("Mi.", "Mittwoch").replace("Do.", "Donnerstag").replace("Fr.", "Freitag").replace("Sa.", "Samstag").replace("So.", "Sonntag").replace("–", " bis "))}.` }; }
  const DAYBG = { Montag: "понеделник", Dienstag: "вторник", Mittwoch: "сряда", Samstag: "събота", Sonntag: "неделя" };
  const full = `Am ${closed} ist das Museum geschlossen.`, bg = `В ${closed.split(" und ").map((d) => DAYBG[d]).join(" и ")} музеят е затворен.`.replace("В в", "Във в"), all = ["Montag", "Sonntag", "Samstag und Sonntag", "Montag und Dienstag", "Sonntag und Montag", "Mittwoch"];
  return { kind: "mc", task: "Кога е затворено?", prompt: sign, options: shuffle([closed, ...shuffle(all.filter((x) => x !== closed)).slice(0, 3)]), answer: closed, say: full, full, bg, keys: true,
    explain: `Отворено е ${esc(days)} → останалите дни е <b>geschlossen</b>: am ${esc(closed)}. Mo. Di. Mi. Do. Fr. Sa. So. = съкращенията на дните.` };
}
EX_TYPES.push(
  { k: "brauchen", skill: "Граматика", ic: "🧰", t: "Brauchst du …? – Nein, … keinen", d: "einen → keinen, eine → keine, ein → kein (C2)", gen: genBrauchen },
  { k: "kompos", skill: "Думи", ic: "🧩", t: "Сложни думи: кой член?", d: "das Hotel + der Schlüssel = der Hotelschlüssel (C7)", gen: genKompos },
  { k: "tageszeit", skill: "Думи", ic: "🌅", t: "Части на деня", d: "morgens, der Nachmittag, übermorgen (A27)", gen: genTageszeit },
  { k: "tage", skill: "Думи", ic: "📆", t: "gestern, morgen, übermorgen", d: "Heute ist Montag. Übermorgen ist …", gen: genTage },
  { k: "lage", skill: "Четене и слушане", ic: "🧭", t: "Wo liegt …? Посоки", d: "Berlin liegt im Osten (B3)", gen: genLage },
  { k: "super", skill: "Граматика", ic: "🏆", t: "Най-…: am berühmtesten", d: "das berühmteste Wirtshaus (B4)", gen: genSuper },
  { k: "oeffnung", skill: "Четене и слушане", ic: "🏛️", t: "Работно време на музея", d: "Wann hat das Museum geöffnet? (A26)", gen: genOeffnung },
  { k: "wann", skill: "Граматика", ic: "⏰", t: "Wann? am, um, im", d: "Ich frühstücke ___ 8 Uhr.", gen: genWann },
  { k: "stehlieg", skill: "Граматика", ic: "🍽️", t: "stehen или liegen?", d: "Das Besteck ___ dort.", gen: genStehLieg },
  { k: "mass", skill: "Думи", ic: "☕", t: "eine Tasse Kaffee, eine Scheibe Brot", d: "Ich hätte gern ___ Saft.", gen: genMass },
  { k: "imperativ", skill: "Граматика", ic: "📣", t: "Imperativ: Iss! Esst! Essen Sie!", d: "___ das Gemüse! (du)", gen: genImperativ },
  { k: "verpack", skill: "Думи", ic: "🛒", t: "eine Flasche, eine Dose, ein Becher", d: "Ich kaufe ___ Joghurt.", gen: genVerpack },
  { k: "wieoft", skill: "Думи", ic: "🔁", t: "Колко често? nie, zweimal pro Woche", d: "Ich esse ___ Fleisch.", gen: genWieOft },
  { k: "dativart", skill: "Граматика", ic: "🎁", t: "Dativ: dem, der, den, meinem", d: "Die Suppe schmeckt ___ Mann.", gen: genDativArt },
  { k: "dativpron", skill: "Граматика", ic: "🙋", t: "Dativ: mir, dir, ihm, ihr", d: "Der Film gefällt ___. (ich)", gen: genDativPron },
  { k: "schmeckt", skill: "Граматика", ic: "😋", t: "schmeckt или schmecken?", d: "Die Erdbeeren ___ dem Kind.", gen: genSchmeckt },
  { k: "warhatte", skill: "Граматика", ic: "⏪", t: "Минало: war, hatte", d: "Wir ___ in Rom.", gen: genWarHatte },
);
// ── сесия
let exSess = null;
function startEx(k, opts = {}) {
  let qs;
  if (k === "mix") qs = [...Array(15)].map(() => rnd(EX_TYPES.filter((t) => t.gen)).gen());
  else if (k === "dialog") { const dlg = DIALOGS[dialogIdx++ % DIALOGS.length]; qs = dlg.qs.map((_, i) => genDialogQ(dlg, i)); }
  else if (k === "word") qs = genWordTraining(opts.item);
  else if (k === "custom") qs = opts.qs;
  else if (k === "learn") { const L = buildLearn(); if (!L) { toast("Няма нови думи в избраните уроци — избери друг урок"); return; } qs = L.qs; opts.items = L.items; }
  else if (k === "weak") {
    const weak = shuffle(ITEMS.filter((i) => S.srs[i.id] && box(i) <= 1)).slice(0, 3);
    if (!weak.length) { toast("Нямаш „слаби“ думи — браво!"); return; }
    qs = weak.flatMap((it) => shuffle(genWordTraining(it)).slice(0, 4));
  } else { const t = EX_TYPES.find((x) => x.k === k); qs = [...Array(k === "bank" ? 4 : 10)].map(() => t.gen()); }
  const t = EX_TYPES.find((x) => x.k === k);
  exSess = { k, title: opts.title || (k === "learn" ? "Нови думи" : k === "word" ? `Тренирай: ${opts.item.de}` : k === "mix" ? "Микс от всичко" : k === "weak" ? "Грешките ми" : t.t), qs: qs.filter(Boolean), i: 0, score: 0, wrong: [], opts, xp: 0 };
  const tb = opts.tab || "ex";
  if (S.tab !== tb) { S.tab = tb; store.set("tab", tb); renderNav(); renderSub(); }
  keyHandler = null; view.onclick = null; activeQuiz = null;
  drawEx();
}
function exBack() { const b = exSess && exSess.opts.back; exSess = null; if (b) b(); else renderExercises(); }
function drawEx() {
  const s = exSess;
  if (s.opts.endless && s.i >= s.qs.length - 2) s.qs.push(...s.opts.endless());
  if (s.i >= s.qs.length) return exDone();
  const q = s.qs[s.i];
  let answered = false;
  stopAudio();
  const next = () => { s.i++; if (s.opts.onNext) s.opts.onNext(s); drawEx(); window.scrollTo(0, 0); };
  let body = "";
  if (q.kind === "intro") body = `<button class="btn primary nextbtn" id="exnext">Разбрах →</button>`;
  else if (q.kind === "mc") body = `<div class="opts ${q.emo ? "emog" : ""}">${q.options.map((o, n) => `<button class="opt ${q.emo ? "emopt" : ""}" data-n="${n}"><kbd>${n + 1}</kbd><span>${q.emo ? o : esc(o)}</span></button>`).join("")}</div>`;
  else if (q.kind === "type") body = `<input class="answer${q.long ? " long" : ""}" id="exa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.hint || (q.long ? "напиши цялото изречение…" : "напиши тук…"))}">
    <div class="uml">${["ä", "ö", "ü", "ß"].map((c) => `<button data-c="${c}" tabindex="-1">${c}</button>`).join("")}${!s.opts.exam && !q.bgAns && q.answer ? `<button class="hintb" id="exhint" tabindex="-1">подсказка</button>` : ""}<button class="checkb" id="excheck" tabindex="-1">Провери ↵</button></div>`;
  else if (q.kind === "write") body = `<textarea class="answer wr" id="exw" rows="${q.rows || 4}" spellcheck="false" placeholder="Пиши на немски…"></textarea>
    <div class="uml">${["ä", "ö", "ü", "ß"].map((c) => `<button data-c="${c}" tabindex="-1">${c}</button>`).join("")}<button class="checkb" id="excheck" tabindex="-1">Провери</button></div>`;
  else if (q.kind === "tap") {
    let k = 0;
    body = `<div class="tapline">${esc(q.sentence).replace(WORD_RE, (w) => `<button class="tapw" data-i="${k++}">${w}</button>`)}</div>`;
  }
  else if (q.kind === "match") {
    const L = shuffle(q.pairs.map((p, i) => ({ t: p[0], i }))), Rr = shuffle(q.pairs.map((p, i) => ({ t: p[1], i })));
    body = `<div class="matchg"><div>${L.map((x) => `<button class="mt ml" data-m="${x.i}" data-say="${esc(x.t)}">${esc(x.t)}</button>`).join("")}</div><div>${Rr.map((x) => `<button class="mt mr" data-m="${x.i}">${esc(x.t)}</button>`).join("")}</div></div>`;
  }
  else if (q.kind === "bank") {
    let k = 0;
    body = `<div class="banktxt">${q.parts.map((p) => `<p>${esc(p).replace(/\{([^}]+)\}/g, () => `<button class="bk" data-b="${k++}">&nbsp;</button>`)}</p>`).join("")}</div><div class="opool" id="bp"></div>`;
  }
  else body = `<div class="oline" id="ol"></div><div class="opool" id="op"></div>`;
  view.innerHTML = `<div class="stage exstage">
    <div class="pinfo"><span><button class="link" id="exback">← ${esc(s.title)}</button></span><span>${s.opts.endless ? `✓ ${s.score} от ${s.i}${s.i ? " · " + Math.round((s.score / s.i) * 100) + "%" : ""} · <button class="link" id="exstop">край</button>` : `${s.i + 1} / ${s.qs.length}${s.opts.exam ? " · изпит" : " · ✓ " + s.score}`}</span></div>
    <div class="prog"><i style="width:${s.opts.endless ? 100 : (s.i / s.qs.length) * 100}%"></i></div>
    <div class="card excard" style="cursor:default"><div class="extask">${q.task}</div>${q.prompt || ""}</div>
    ${body}<div class="exfb" id="fb"></div>
    <div class="keys">${q.kind === "mc" ? "1–" + q.options.length + " – отговор · " : q.kind === "order" ? "цъкни думите поред · Backspace – махни · " : q.kind === "bank" ? "цъкни празното място, после думата · " : q.kind === "match" ? "цъкни немска дума, после превода ѝ · " : ""}Enter – напред · Esc – назад</div></div>`;
  $("#exback").onclick = exBack;
  $("#exstop") && ($("#exstop").onclick = () => { s.qs.length = s.i; exDone(); });
  if (q.autoSay) setTimeout(() => speak(q.autoSay, { auto: true }), 150);
  const pd = view.querySelector("[data-play-dlg]");
  if (pd) pd.onclick = (e) => { e.stopPropagation(); playSequence(q.dlg.lines.map((l) => l[1]), null, 350); };

  const finish = (ok, given) => {
    answered = true; q.ok = ok; view.querySelector("#excheck")?.remove(); view.querySelector("#exhint")?.remove();
    if (ok) { s.score++; s.xp += 10; addXP(10); } else s.wrong.push({ q, given });
    if (q.item && !s.opts.noGrade) { if (s.opts.srs) grade(q.item, ok ? 2 : 0); else if (ok) { if (box(q.item) <= 0) grade(q.item, 1); } else grade(q.item, 0); }
    if (!s.opts.noGrade && typeof recordAnswer === "function") recordAnswer(q, ok, given); else if (s.opts.noGrade) { const d = today(); S.log[d] = (S.log[d] || 0); }
    if (s.opts.exam) { // изпит: без обяснения по време на изпита — всичко накрая
      $("#fb").className = "exfb on " + (ok ? "ok" : "bad");
      $("#fb").innerHTML = `<div class="exhead">${ok ? "✓ Записано" : "✗ Записано"}</div><button class="btn primary" id="exnext" style="margin-top:10px;width:100%">Напред <kbd style="color:inherit">Enter</kbd></button>`;
      $("#exnext").onclick = next; return;
    }
    const rs = q.res, verdict = rs && rs.msg ? `<div class="exverd ${ok ? (rs.level === "exact" ? "" : "mid") : "bad"}">${rs.msg}</div>` : "";
    const over = !ok && (q.override || (rs && rs.level === "unsure")) ? `<button class="link" id="exover">Моят отговор също е верен →</button>` : "";
    const full = q.full ? sentHTML(q.full, q.bg || "", q.item || null, { bd: "full" }) : "";
    $("#fb").className = "exfb on " + (ok ? "ok" : "bad");
    $("#fb").innerHTML = `<div class="exhead">${ok ? (rs && rs.level === "typo" ? "✓ Вярно — с малка грешка" : rs && rs.level === "variant" ? "✓ Правилно" : "✓ Правилно!") : `✗ Правилно е: <b>${q.emo ? q.answer : esc(q.answer)}</b>`}${!ok && given && q.kind === "type" ? `<div class="exgiven">ти: <s>${esc(given)}</s></div>` : ""}</div>${verdict}${over}
      ${full}${full ? `<div class="xhint">👆 Цъкни всяка дума в изречението за „Защо?“</div>` : ""}<div class="exwhy"><b>${ok ? "Защо:" : "Защо е така:"}</b> ${q.explain}</div>
      ${q.item ? `<div class="exlinks">${openBtn(q.item)} <button class="link" data-train="${esc(q.item.id)}">🏋️ Тренирай думата</button></div>` : ""}
      <button class="btn primary" id="exnext" style="margin-top:10px;width:100%">Напред <kbd style="color:inherit">Enter</kbd></button>`;
    $("#exnext").onclick = next;
    $("#exover") && ($("#exover").onclick = () => { s.score++; s.wrong = s.wrong.filter((w) => w.q !== q); if (q.item) MEM.record(q.item.id, q.mode || "use", true); $("#exover").outerHTML = `<span class="muted">✓ Отчетено като вярно</span>`; });
    // на малък екран обяснението остава под ръба — доскролвай до него
    requestAnimationFrame(() => { const r = $("#fb")?.getBoundingClientRect(); if (r && r.top > innerHeight * 0.55) window.scrollBy({ top: r.top - innerHeight * 0.25, behavior: "smooth" }); });
    if (q.showAnat && q.full && typeof anatomyHTML === "function") { const sx = $("#fb .sent .sx"); if (sx) { sx.insertAdjacentHTML("afterend", anatomyHTML(q.full)); $("#fb .anat")?.classList.add("on"); } }
    if (q.say && q.kind !== "bank") speak(q.say, { auto: true });
  };
  if (q.kind === "intro") {
    $("#exnext").onclick = next;
    keyHandler = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } else if (e.key === "Escape") exBack(); };
  } else if (q.kind === "mc") {
    const pick = (n) => {
      if (answered) return;
      const ok = q.options[n] === q.answer;
      view.querySelectorAll(".opt").forEach((b, k) => { if (q.options[k] === q.answer) b.classList.add("right"); else if (k === n) b.classList.add("wrong"); });
      finish(ok, q.options[n]);
    };
    view.querySelector(".opts").onclick = (e) => { const b = e.target.closest("[data-n]"); if (b) pick(+b.dataset.n); };
    keyHandler = (e) => {
      if (!answered && /^[1-9]$/.test(e.key) && +e.key <= q.options.length) pick(+e.key - 1);
      else if (e.key === "Enter" && answered) { e.preventDefault(); next(); }
      else if (e.key === "Escape") exBack();
    };
  } else if (q.kind === "type") {
    const inp = $("#exa"); inp.focus();
    view.querySelector(".uml").onclick = (e) => {
      if (e.target.closest("#excheck")) { keyHandler({ key: "Enter", preventDefault() {} }); return; }
      if (e.target.closest("#exhint")) { const a = String(q.answer), n = (q.hinted = (q.hinted || 0) + 1); const shown = a.split(" ").map((w, k) => (k < n - 1 ? w : k === n - 1 ? w.slice(0, Math.max(1, Math.ceil(w.length / 3))) + "…" : "")).filter(Boolean).join(" "); $("#exhint").textContent = shown; inp.focus(); return; }
      const b = e.target.closest("[data-c]"); if (!b) return; const [a, z] = [inp.selectionStart, inp.selectionEnd]; inp.value = inp.value.slice(0, a) + b.dataset.c + inp.value.slice(z); inp.focus(); inp.setSelectionRange(a + 1, a + 1); };
    keyHandler = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (answered) return next();
        if (!inp.value.trim()) { if (q.autoSay) speak(q.autoSay, { auto: true }); return; }
        let ok;
        if (q.check) { q.res = q.check(inp.value); ok = q.res.ok; }
        else { ok = q.accept ? q.accept(inp.value) : sameDe(inp.value, q.answer); if (!ok && typeof CK !== "undefined") { q.res = CK.checkDe(inp.value, q.answer, { noun: q.noun }); ok = q.res.ok; } }
        if (q.hinted && ok) q.mode = "rec"; // с подсказка → по-слабо доказателство
        inp.classList.add(ok ? (q.res && q.res.level === "typo" ? "typo" : "right") : "wrong"); inp.readOnly = true;
        finish(ok, inp.value);
      } else if (e.key === "Escape") exBack();
    };
  } else if (q.kind === "write") {
    const ta = $("#exw"); ta.focus();
    const check = () => {
      if (answered || !ta.value.trim()) return;
      const A = q.analyze(ta.value); ta.readOnly = true; $("#excheck").remove();
      $("#fb").className = "exfb on";
      $("#fb").innerHTML = `<div class="exhead">Автоматична проверка: ${A.notes.length ? `<b class="mid">${A.notes.length} забележки</b>` : `<b class="ok">не намерих грешки</b>`}</div>
        ${A.notes.length ? `<ul class="wnotes">${A.notes.map((n) => `<li>${n}</li>`).join("")}</ul>` : ""}
        <p class="muted" style="font-size:13px">Проверката е локална: хваща haben/sein, мястото на глагола и Partizip II, непознати думи и обръщения — не всяка грешка. Сравни с примера и прецени честно.</p>
        ${q.model && q.model[0] ? `<div class="wmodel"><b>Пример:</b> ${esc(q.model[0])}${q.model[1] ? `<br><span class="muted">${esc(q.model[1])}</span>` : ""}</div>` : ""}
        <div class="btns" style="grid-template-columns:1fr 1fr;margin-top:10px"><button class="btn bad" id="wbad">Имах грешки</button><button class="btn ok" id="wok">Правилно е ✓</button></div>`;
      const done = (self) => { const ok = self && A.bad === 0; q.res = { level: ok ? "exact" : "wrong", cat: null }; const w = store.get("writing", []); w.push({ t: Date.now(), task: q.wtask || q.exk, score: A.score, self, text: ta.value.slice(0, 2000) }); store.set("writing", w.slice(-100));
        q.answer = q.answer || ""; q.explain = A.notes.length ? A.notes.join("<br>") : "Без забележки от автоматичната проверка."; finish(ok, ta.value); };
      $("#wok").onclick = () => done(true); $("#wbad").onclick = () => done(false);
    };
    view.querySelector(".uml").onclick = (e) => { if (e.target.closest("#excheck")) return check(); const b = e.target.closest("[data-c]"); if (!b) return; const [a, z] = [ta.selectionStart, ta.selectionEnd]; ta.value = ta.value.slice(0, a) + b.dataset.c + ta.value.slice(z); ta.focus(); ta.setSelectionRange(a + 1, a + 1); };
    keyHandler = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !answered) check(); else if (e.key === "Enter" && answered && !e.target.closest?.("textarea")) next(); else if (e.key === "Escape") exBack(); };
  } else if (q.kind === "tap") {
    view.querySelector(".tapline").onclick = (e) => {
      const b = e.target.closest(".tapw"); if (!b || answered) return;
      const i = +b.dataset.i, ok = q.tapAns.includes(i);
      view.querySelectorAll(".tapw").forEach((x) => { if (q.tapAns.includes(+x.dataset.i)) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      finish(ok, b.textContent);
    };
    keyHandler = (e) => { if (e.key === "Enter" && answered) next(); else if (e.key === "Escape") exBack(); };
  } else if (q.kind === "match") {
    let sel = null, miss = 0, done = 0;
    view.querySelector(".matchg").addEventListener("click", (e) => {
      const b = e.target.closest(".mt"); if (!b || answered || b.classList.contains("ok")) return;
      if (b.classList.contains("ml")) { view.querySelectorAll(".ml").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = b; return; }
      if (!sel) { b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 400); return; }
      if (sel.dataset.m === b.dataset.m) { sel.classList.add("ok"); b.classList.add("ok"); sel.classList.remove("sel"); sel = null; done++; if (done === q.pairs.length) finish(miss === 0, miss ? `${miss} грешни опита` : "без грешка"); }
      else { miss++; b.classList.add("bad"); sel.classList.add("bad"); const s1 = sel; setTimeout(() => { b.classList.remove("bad"); s1.classList.remove("bad"); }, 500); }
    });
    keyHandler = (e) => { if (e.key === "Enter" && answered) next(); else if (e.key === "Escape") exBack(); };
  } else if (q.kind === "bank") {
    const fill = q.blanks.map(() => null); let cur = 0; const pool = q.bank.map((t, i) => ({ t, i, used: false }));
    const draw = () => {
      view.querySelectorAll(".bk").forEach((b, k) => { b.textContent = fill[k] !== null ? pool[fill[k]].t : `${k + 1}`; b.classList.toggle("cur", k === cur && !answered); b.classList.toggle("filled", fill[k] !== null); });
      $("#bp").innerHTML = pool.map((c) => (c.used ? "" : `<button class="chipw" data-p="${c.i}">${esc(c.t)}</button>`)).join("");
    };
    draw();
    const check = () => {
      let ok = true;
      view.querySelectorAll(".bk").forEach((b, k) => { const good = pool[fill[k]].t === q.blanks[k]; if (!good) { ok = false; b.classList.add("wrong"); b.title = "правилно: " + q.blanks[k]; b.innerHTML = `<s>${esc(pool[fill[k]].t)}</s> ${esc(q.blanks[k])}`; } else b.classList.add("right"); });
      finish(ok, fill.map((f) => pool[f].t).join(" · "));
      $("#fb").insertAdjacentHTML("afterbegin", `<div class="banksent">${q.sentences.map((x) => sentHTML(x, "", null).replace('<div class="sbg" title="Посочи или цъкни, за да видиш превода"></div>', "")).join("")}</div>`);
    };
    view.querySelector(".exstage").addEventListener("click", (e) => {
      if (answered) return;
      const bk = e.target.closest(".bk"), ch = e.target.closest("[data-p]");
      if (bk) { const k = +bk.dataset.b; if (fill[k] !== null) { pool[fill[k]].used = false; fill[k] = null; } cur = k; draw(); return; }
      if (ch) {
        const pi = +ch.dataset.p; if (fill[cur] !== null) pool[fill[cur]].used = false;
        fill[cur] = pi; pool[pi].used = true;
        const nx = fill.findIndex((f, k) => f === null && k > cur); cur = nx >= 0 ? nx : fill.findIndex((f) => f === null);
        draw(); if (cur < 0) check();
      }
    });
    keyHandler = (e) => { if (e.key === "Enter" && answered) next(); else if (e.key === "Escape") exBack(); };
  } else {
    const placed = [], free = q.sh.map((t) => ({ t }));
    const draw = () => {
      $("#ol").innerHTML = placed.map((c, k) => `<button class="chipw" data-k="${k}">${esc(c.t)}</button>`).join("") || `<span class="meta">цъкни думите отдолу поред…</span>`;
      $("#op").innerHTML = free.map((c, k) => `<button class="chipw" data-f="${k}">${esc(c.t)}</button>`).join("");
    };
    draw();
    const check = () => { const ok = placed.map((c) => c.t).join(" ") === q.toks.join(" "); $("#ol").classList.add(ok ? "right" : "wrong"); finish(ok, placed.map((c) => c.t).join(" ")); };
    view.querySelector(".exstage").addEventListener("click", (e) => {
      if (answered) return;
      const b = e.target.closest(".chipw"); if (!b) return;
      if (b.dataset.f !== undefined) placed.push(free.splice(+b.dataset.f, 1)[0]); else free.push(placed.splice(+b.dataset.k, 1)[0]);
      draw(); if (!free.length) check();
    });
    keyHandler = (e) => {
      if (e.key === "Enter" && answered) next();
      else if (e.key === "Backspace" && !answered && placed.length) { free.push(placed.pop()); draw(); }
      else if (e.key === "Escape") exBack();
    };
  }
}
function exDone() {
  if (typeof sessSeen !== "undefined") sessSeen.clear();
  const s = exSess, total = s.qs.filter((q) => q.kind !== "intro").length || 1, pct = Math.round((s.score / total) * 100);
  if (typeof snapshot === "function") snapshot();
  if (s.opts.onDone && s.opts.onDone(pct, s) === false) return; // сесията сама рисува резултата (напр. началния тест)
  const learned = s.k === "learn" && s.opts.items ? `<div class="learned">${s.opts.items.map((it) => `<button class="pill" data-open="${esc(it.id)}">${emojiOf(it) || ""} ${deHTML(it)} — ${esc(it.bg)}</button>`).join("")}</div>` : "";
  const best = store.get("exBest", {}); if (!["word", "custom"].includes(s.k) && (best[s.k] ?? -1) < pct) { best[s.k] = pct; store.set("exBest", best); }
  view.innerHTML = `<div class="stage"><div class="card done" style="cursor:default">
    <div class="score">${pct >= 90 ? "🏆" : pct >= 70 ? "💪" : "📚"} ${s.score}/${total}</div><p class="meta">${esc(s.title)} · ${pct}%</p>
${learned ? `<h3>Думите от урока</h3>${learned}` : ""}
    ${s.wrong.length ? `<div class="exmist"><h3>Грешките ти — прочети защо</h3>${s.wrong.map(({ q, given }) => `<div class="exm">
      <div class="extask">${q.task}</div><div>${q.full ? esc(q.full) : q.emo ? q.answer : esc(q.answer)}</div>
      <div class="muted">ти: <s>${q.emo ? given || "—" : esc(given || "—")}</s> → правилно: <b>${q.emo ? q.answer : esc(q.answer)}</b></div><div class="exwhy">${q.explain}</div></div>`).join("")}</div>` : "<p>Без нито една грешка! 🎉</p>"}
    <div class="btns" style="grid-template-columns:1fr 1fr;width:100%"><button class="btn" id="exb">← ${s.opts.back ? "Пътят" : "Упражнения"}</button><button class="btn primary" id="exa2">${s.opts.againLabel || (s.k === "word" ? "Пак" : s.k === "learn" ? "Следващи думи →" : "Още 10")} <kbd style="color:inherit">Enter</kbd></button></div>
  </div></div>`;
  $("#exb").onclick = exBack;
  const again = () => (s.opts.again ? s.opts.again() : startEx(s.k, s.opts));
  $("#exa2").onclick = again;
  keyHandler = (e) => { if (e.key === "Enter") again(); if (e.key === "Escape") exBack(); };
}
// библиотека с всички упражнения — подредени по уроци (най-новият е отворен)
function renderExercises() {
  exSess = null;
  const best = store.get("exBest", {}), used = new Set(UNITS.flatMap((u) => u.ex));
  const btn = (t) => `<button class="mode" data-ex="${t.k}"><span class="ic">${t.ic}</span><b>${esc(t.t)}</b><span>${esc(t.d)}</span>${best[t.k] !== undefined ? `<em class="exbest">най-добро: ${best[t.k]}%</em>` : ""}</button>`;
  const groups = [...UNITS].reverse().filter((u) => u.ex.length).map((u, n) => `<details class="exgrp" ${n === 0 ? "open" : ""}><summary><b>${esc(lessonName(u))}</b> · ${esc(short(u.title))} <span class="muted">(${u.ex.length})</span></summary><div class="modes" style="margin-top:8px">${u.ex.map((k) => btn(exByK(k))).join("")}</div></details>`).join("");
  const other = EX_TYPES.filter((t) => t.gen && !used.has(t.k));
  view.innerHTML = `<h2>Всички упражнения</h2>
    <p class="hint">Библиотека за свободна тренировка. За учене стъпка по стъпка ползвай <b>🧭 Път</b>. Изреченията се сглобяват наново всеки път, а след всеки отговор има <b>обяснение защо</b>.</p>
    <div class="modes exheros" style="margin-top:8px">
      <button class="mode exhero" data-ex="mix"><span class="ic">🎲</span><b>Микс от всичко</b><span>15 разнообразни задачи</span></button>
      <div class="mode exsearch"><span class="ic">🏋️</span><b>Тренирай конкретна дума</b><input class="search" id="exw" placeholder="напиши дума (немски или български)…" style="margin-top:6px"><div id="exwl"></div></div>
    </div>
    ${groups}
    ${other.length ? `<details class="exgrp"><summary><b>Други</b> <span class="muted">(${other.length})</span></summary><div class="modes" style="margin-top:8px">${other.map(btn).join("")}</div></details>` : ""}`;
  view.onclick = (e) => { const b = e.target.closest("[data-ex]"); if (b) startEx(b.dataset.ex); };
  const inp = $("#exw");
  inp.oninput = () => {
    const t = canon(inp.value);
    const res = t.length < 2 ? [] : ITEMS.filter((i) => canon(deFull(i) + " " + i.bg).includes(t)).slice(0, 8);
    $("#exwl").innerHTML = res.map((i) => `<button class="pill" data-train="${esc(i.id)}" style="margin:4px 4px 0 0">${deHTML(i)} — ${esc(i.bg)}</button>`).join("");
  };
  keyHandler = (e) => { if (e.key === "Enter" && document.activeElement !== inp) startEx("mix"); };
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-train]"); if (!t) return;
  e.stopPropagation();
  const it = ITEM_BY_ID.get(t.dataset.train); if (!it) return;
  closeSheet(true);
  startEx("word", { item: it });
}, true);

// ───────── урок 14: mich/mir, Perfekt, часът, денят ─────────
// местоимения: nom → [Akkusativ, Dativ, български Akk, български Dat]
const PR14 = { ich: ["mich", "mir", "ме", "ми"], du: ["dich", "dir", "те", "ти"], er: ["ihn", "ihm", "го", "му"], "sie (тя)": ["sie", "ihr", "я", "ѝ"], es: ["es", "ihm", "го", "му"],
  wir: ["uns", "uns", "ни", "ни"], ihr: ["euch", "euch", "ви", "ви"], "sie (те)": ["sie", "ihnen", "ги", "им"], Sie: ["Sie", "Ihnen", "Ви", "Ви"] };
const MM_A = { anrufen: "anrufen + Akkusativ (обаждам се <b>на</b> някого, но на немски е „кого?“)", zurückrufen: "zurückrufen + Akkusativ", besuchen: "besuchen + Akkusativ (посещавам кого?)",
  lieben: "lieben + Akkusativ (обичам кого?)", kennen: "kennen + Akkusativ (познавам кого?)", sehen: "sehen + Akkusativ (виждам кого?)", fragen: "fragen + Akkusativ (питам кого?) — внимавай, не е Dativ!",
  finden: "finden + Akkusativ (намирам кого/какво за …)", abholen: "abholen + Akkusativ (вземам кого?)", verstehen: "verstehen + Akkusativ (разбирам кого?)", einladen: "einladen + Akkusativ (каня кого?)",
  stören: "stören + Akkusativ (притеснявам кого?)", interessieren: "interessieren + Akkusativ (интересува кого?)", hören: "hören + Akkusativ (чувам кого?)", treffen: "treffen + Akkusativ (срещам кого?)",
  vergessen: "vergessen + Akkusativ (забравям кого?)", brauchen: "brauchen + Akkusativ (трябва ми кой?)", suchen: "suchen + Akkusativ (търся кого?)", sich: "възвратен глагол: sich freuen / sich setzen → mich, dich (Akkusativ)" };
const MM_D = { helfen: "helfen + Dativ (помагам <b>на</b> кого?)", danken: "danken + Dativ (благодаря <b>на</b> кого?)", gefallen: "gefallen + Dativ (харесва <b>на</b> кого?)", schmecken: "schmecken + Dativ (вкусно е <b>на</b> кого?)",
  gehören: "gehören + Dativ (принадлежи <b>на</b> кого?)", antworten: "antworten + Dativ (отговарям <b>на</b> кого?)", gratulieren: "gratulieren + Dativ (честитя <b>на</b> кого?)",
  geben: "geben: <b>на кого</b> (Dativ) + какво (Akkusativ)", zeigen: "zeigen: <b>на кого</b> (Dativ) + какво (Akk.)", schenken: "schenken: <b>на кого</b> (Dativ) + какво (Akk.)",
  empfehlen: "empfehlen: <b>на кого</b> (Dativ) + какво (Akk.)", erklären: "erklären: <b>на кого</b> (Dativ) + какво (Akk.)", schreiben: "schreiben: <b>на кого</b> (Dativ) + какво (Akk.)",
  bringen: "bringen: <b>на кого</b> (Dativ) + какво (Akk.)", geht: "Wie geht es …? → Dativ (буквално „как върви <b>на</b> теб?“)", leid: "Es tut … leid → Dativ (жал ми е)", kalt: "Mir ist kalt → Dativ (студено <b>ми</b> е)" };
const MM_PA = { für: "für + Akkusativ — винаги", ohne: "ohne + Akkusativ — винаги", gegen: "gegen + Akkusativ — винаги", um: "um + Akkusativ — винаги" };
const MM_PD = { mit: "mit + Dativ — винаги", bei: "bei + Dativ — винаги", zu: "zu + Dativ — винаги", von: "von + Dativ — винаги", nach: "nach + Dativ — винаги", aus: "aus + Dativ — винаги", seit: "seit + Dativ — винаги" };
// [изречение с _, nom, ключ, превод]
const MM = [
  ["Ich rufe _ morgen an.", "du", "anrufen", "Ще ти се обадя утре."], ["Kannst du _ heute Abend anrufen?", "ich", "anrufen", "Можеш ли да ми се обадиш довечера?"],
  ["Ich rufe _ in fünf Minuten zurück.", "Sie", "zurückrufen", "Ще Ви се обадя пак след пет минути."], ["Wir rufen _ am Montag an.", "sie (тя)", "anrufen", "Ще ѝ се обадим в понеделник."],
  ["Meine Oma besucht _ am Sonntag.", "wir", "besuchen", "Баба ни идва на гости в неделя."], ["Besuchst du _ morgen?", "ich", "besuchen", "Ще ми дойдеш ли на гости утре?"],
  ["Ich besuche _ im Krankenhaus.", "er", "besuchen", "Ще го посетя в болницата."], ["Ich liebe _.", "du", "lieben", "Обичам те."], ["Liebst du _?", "ich", "lieben", "Обичаш ли ме?"],
  ["Kennst du _ noch?", "ich", "kennen", "Помниш ли ме още? (буквално „познаваш ли ме още“)"], ["Ich kenne _ nicht.", "er", "kennen", "Не го познавам."], ["Kennen Sie _?", "sie (те)", "kennen", "Познавате ли ги?"],
  ["Ich sehe _ morgen im Kurs.", "du", "sehen", "Ще те видя утре в курса."], ["Siehst du _? Ich bin hier!", "ich", "sehen", "Виждаш ли ме? Тук съм!"], ["Wir sehen _ am Wochenende.", "ihr", "sehen", "Ще се видим с вас през уикенда."],
  ["Darf ich _ etwas fragen?", "Sie", "fragen", "Може ли да Ви попитам нещо?"], ["Frag _ doch!", "er", "fragen", "Ами питай него!"], ["Der Lehrer fragt _.", "ich", "fragen", "Учителят ме пита."],
  ["Wie findest du _?", "sie (тя)", "finden", "Как ти се струва тя?"], ["Ich finde _ sehr nett.", "du", "finden", "Намирам те за много мил."], ["Ich hole _ vom Bahnhof ab.", "du", "abholen", "Ще те взема от гарата."],
  ["Holst du _ um acht Uhr ab?", "ich", "abholen", "Ще ме вземеш ли в осем?"], ["Ich verstehe _ nicht.", "Sie", "verstehen", "Не Ви разбирам."], ["Verstehst du _?", "ich", "verstehen", "Разбираш ли ме?"],
  ["Wir laden _ zum Essen ein.", "ihr", "einladen", "Каним ви на вечеря."], ["Peter lädt _ zur Party ein.", "ich", "einladen", "Петер ме кани на парти."], ["Die Musik stört _.", "ich", "stören", "Музиката ме притеснява."],
  ["Störe ich _?", "du", "stören", "Притеснявам ли те?"], ["Die Ausstellung interessiert _ nicht.", "ich", "interessieren", "Изложбата не ме интересува."], ["Interessiert _ Fußball?", "du", "interessieren", "Интересува ли те футбол?"],
  ["Hörst du _? – Ja, ich höre _ gut.", "ich", "hören", "Чуваш ли ме? – Да, чувам те добре.", "du"], ["Ich treffe _ um sieben Uhr.", "er", "treffen", "Ще се срещна с него в седем."],
  ["Vergiss _ nicht!", "ich", "vergessen", "Не ме забравяй!"], ["Wir brauchen _.", "du", "brauchen", "Трябваш ни."], ["Ich suche _ schon eine Stunde!", "du", "suchen", "Търся те вече цял час!"],
  ["Ich freue _ auf das Wochenende.", "ich", "sich", "Радвам се за уикенда."], ["Setz _ bitte!", "du", "sich", "Седни, моля!"], ["Freust du _?", "du", "sich", "Радваш ли се?"],
  ["Kannst du _ helfen?", "ich", "helfen", "Можеш ли да ми помогнеш?"], ["Ich helfe _ gern.", "du", "helfen", "С удоволствие ще ти помогна."], ["Wir helfen _.", "sie (те)", "helfen", "Помагаме им."],
  ["Hilf _ bitte!", "sie (тя)", "helfen", "Помогни ѝ, моля!"], ["Ich danke _.", "du", "danken", "Благодаря ти."], ["Wir danken _ für die Einladung.", "Sie", "danken", "Благодарим Ви за поканата."],
  ["Der Film gefällt _.", "ich", "gefallen", "Филмът ми харесва."], ["Gefällt _ die Stadt?", "du", "gefallen", "Харесва ли ти градът?"], ["Das Kleid gefällt _.", "sie (тя)", "gefallen", "Роклята ѝ харесва."],
  ["Berlin gefällt _ sehr.", "wir", "gefallen", "Берлин много ни харесва."], ["Die Suppe schmeckt _ nicht.", "er", "schmecken", "Супата не му харесва."], ["Schmeckt _ der Kuchen?", "ihr", "schmecken", "Харесва ли ви кексът?"],
  ["Schmeckt es _?", "Sie", "schmecken", "Харесва ли Ви яденето?"], ["Das Buch gehört _.", "ich", "gehören", "Книгата е моя."], ["Gehört das Auto _?", "du", "gehören", "Твоя ли е колата?"],
  ["Die Tasche gehört _.", "sie (тя)", "gehören", "Чантата е нейна."], ["Bitte antworte _ schnell!", "ich", "antworten", "Моля те, отговори ми бързо!"], ["Ich antworte _ morgen.", "Sie", "antworten", "Ще Ви отговоря утре."],
  ["Wir gratulieren _ zum Geburtstag!", "du", "gratulieren", "Честит рожден ден! (буквално „Честитим ти…“)"], ["Gib _ bitte das Salz!", "ich", "geben", "Подай ми солта, моля!"], ["Ich gebe _ das Buch.", "er", "geben", "Давам му книгата."],
  ["Ich zeige _ die Stadt.", "du", "zeigen", "Ще ти покажа града."], ["Zeig _ das Foto!", "wir", "zeigen", "Покажи ни снимката!"], ["Was schenkst du _?", "sie (тя)", "schenken", "Какво ще ѝ подариш?"],
  ["Ich schenke _ ein Buch.", "du", "schenken", "Ще ти подаря книга."], ["Der Kellner empfiehlt _ den Fisch.", "wir", "empfehlen", "Сервитьорът ни препоръчва рибата."], ["Kannst du _ das erklären?", "ich", "erklären", "Можеш ли да ми го обясниш?"],
  ["Ich schreibe _ eine E-Mail.", "Sie", "schreiben", "Ще Ви пиша имейл."], ["Bringst du _ einen Kaffee?", "ich", "bringen", "Ще ми донесеш ли кафе?"], ["Wie geht es _?", "du", "geht", "Как си?"],
  ["Wie geht es _?", "Sie", "geht", "Как сте?"], ["Danke, es geht _ gut.", "ich", "geht", "Благодаря, добре съм."], ["Wie geht es _?", "ihr", "geht", "Как сте (вие)?"],
  ["Es tut _ leid.", "ich", "leid", "Съжалявам."], ["_ ist kalt.", "ich", "kalt", "Студено ми е."],
  ["Das Geschenk ist für _.", "du", "für", "Подаръкът е за теб."], ["Ist der Kaffee für _?", "ich", "für", "За мен ли е кафето?"], ["Ohne _ gehe ich nicht!", "du", "ohne", "Без теб няма да отида!"],
  ["Was hast du gegen _?", "er", "gegen", "Какво имаш против него?"], ["Wir sitzen um _ herum.", "er", "um", "Седим около него."], ["Ich habe ein Geschenk für _.", "sie (тя)", "für", "Имам подарък за нея."],
  ["Kommst du mit _?", "ich", "mit", "Идваш ли с мен?"], ["Ich gehe mit _ ins Kino.", "du", "mit", "Ще отида с теб на кино."], ["Sprich mit _!", "er", "mit", "Говори с него!"],
  ["Er wohnt bei _.", "wir", "bei", "Той живее при нас."], ["Bist du heute bei _?", "sie (те)", "bei", "Днес при тях ли си?"], ["Komm zu _!", "ich", "zu", "Ела при мен!"],
  ["Ich komme morgen zu _.", "du", "zu", "Утре идвам у вас (при теб)."], ["Ist der Brief von _?", "du", "von", "От теб ли е писмото?"], ["Das ist ein Geschenk von _.", "ihr", "von", "Това е подарък от вас."],
  ["Nach _ kommt Peter.", "ich", "nach", "След мен идва Петер."],
];
function mmCase(key) { return MM_A[key] || MM_PA[key] ? "a" : "d"; }
function mmWhy(key) { return MM_A[key] || MM_D[key] || MM_PA[key] || MM_PD[key]; }
function genMM(mode) {
  const pool = MM.filter((m) => !mode || mmCase(m[2]) === mode);
  const [s, nom, key, bg, nom2] = rnd(pool), c = mmCase(key), [akk, dat, bA, bD] = PR14[nom], ans = c === "a" ? akk : dat, other = c === "a" ? dat : akk;
  let full = s.replace("_", ans), shown = s.replace("_", BLANK), ans2 = null;
  if (nom2) { ans2 = PR14[nom2][0]; full = full.replace("_", ans2); shown = shown.replace("_", ans2); }
  const cap0 = (x) => (s.startsWith("_") ? cap(x) : x);
  if (s.startsWith("_")) full = cap(full);
  const opts = [...new Set([ans, other, ...shuffle([...new Set(Object.values(PR14).flatMap((p) => p.slice(0, 2)))].filter((x) => x !== ans && x !== other)).slice(0, ans === other ? 3 : 2)])].slice(0, 4).map(cap0);
  const caseBG = c === "a" ? "<b>Akkusativ</b> (кого? → " + bA + ")" : "<b>Dativ</b> (на кого? → " + bD + ")";
  return { kind: "mc", task: mode === "a" ? "mich, dich, ihn… (Akkusativ)" : mode === "d" ? "mir, dir, ihm… (Dativ)" : "mich или mir? dich или dir?",
    prompt: `<div class="exs">${shown}</div><div class="exh">(${esc(nom)})</div>`, options: shuffle(opts), answer: cap0(ans), say: full, full, bg, keys: true,
    explain: `${mmWhy(key)} → ${caseBG}: ${esc(nom.split(" ")[0])} → <b>${ans}</b>.${akk !== dat ? ` Ако беше ${c === "a" ? "Dativ" : "Akkusativ"} → „${other}“.` : " (uns/euch са еднакви в двата падежа.)"}` };
}

// Perfekt: Partizip II → [инфинитив, h|s, правило, превод на инфинитива]
const PERF = {
  gemacht: ["machen", "h", "w"], gekauft: ["kaufen", "h", "w"], gekocht: ["kochen", "h", "w"], gearbeitet: ["arbeiten", "h", "wt"], gefrühstückt: ["frühstücken", "h", "w"], gespielt: ["spielen", "h", "w"],
  gelernt: ["lernen", "h", "w"], gewohnt: ["wohnen", "h", "w"], gehört: ["hören", "h", "w"], gebucht: ["buchen", "h", "w"], gewartet: ["warten", "h", "wt"], geduscht: ["duschen", "h", "w"], gereist: ["reisen", "s", "w"],
  gelesen: ["lesen", "h", "s"], geschrieben: ["schreiben", "h", "s"], geschlafen: ["schlafen", "h", "s"], gesehen: ["sehen", "h", "s"], gegessen: ["essen", "h", "s"], getrunken: ["trinken", "h", "s"], genommen: ["nehmen", "h", "s"],
  gegangen: ["gehen", "s", "s"], gekommen: ["kommen", "s", "s"], gefahren: ["fahren", "s", "s"], gelaufen: ["laufen", "s", "s"], geflogen: ["fliegen", "s", "s"], gestorben: ["sterben", "s", "s"], geblieben: ["bleiben", "s", "s"],
  angerufen: ["anrufen", "h", "sep"], aufgestanden: ["aufstehen", "s", "sep"], eingekauft: ["einkaufen", "h", "sep"], ferngesehen: ["fernsehen", "h", "sep"], eingeschlafen: ["einschlafen", "s", "sep"], angefangen: ["anfangen", "h", "sep"],
  angekommen: ["ankommen", "s", "sep"], zurückgefahren: ["zurückfahren", "s", "sep"], abgesagt: ["absagen", "h", "sep"], zurückgerufen: ["zurückrufen", "h", "sep"],
  begonnen: ["beginnen", "h", "ins"], vereinbart: ["vereinbaren", "h", "ins"], übersetzt: ["übersetzen", "h", "ins"], bezahlt: ["bezahlen", "h", "ins"], besucht: ["besuchen", "h", "ins"], ertrunken: ["ertrinken", "s", "ins"], beantwortet: ["beantworten", "h", "ins"],
  telefoniert: ["telefonieren", "h", "ier"], reserviert: ["reservieren", "h", "ier"], repariert: ["reparieren", "h", "ier"], studiert: ["studieren", "h", "ier"],
};
const PERF_RULE = { w: "слаб глагол: <b>ge-</b> + корен + <b>-t</b>", wt: "слаб глагол с корен на -t/-d: <b>ge-</b> + корен + <b>-et</b>", s: "силен глагол: <b>ge-</b> + корен + <b>-en</b> (често сменя гласната) — учи го наизуст",
  sep: "разделим глагол: <b>ge</b> влиза между представката и корена", ins: "неразделима представка (be-, ver-, er-, über-) → <b>без ge-</b>", ier: "глагол на -ieren → <b>без ge-</b>, окончание -t" };
const PERF_AUX = { s: "движение или промяна на състоянието → <b>sein</b>", h: "няма движение от А до Б и промяна → <b>haben</b>" };
const PERF_S = [
  ["Um acht Uhr ist Martin aufgestanden.", "Мартин стана в осем часа."], ["Um halb neun hat er gefrühstückt.", "В осем и половина закуси."], ["Um neun Uhr ist Martin mit dem Auto zur Arbeit gefahren.", "В девет Мартин отиде на работа с колата."],
  ["Um halb zehn hat er mit der Arbeit angefangen.", "В девет и половина започна работа."], ["Er hat viele E-Mails geschrieben.", "Написа много имейли."], ["Um 10.30 Uhr hat er Frau Körner angerufen.", "В 10:30 се обади на госпожа Кьорнер."],
  ["Er hat einen Termin vereinbart.", "Уговори си среща."], ["Martin hat Mittagspause gemacht.", "Мартин направи обедна почивка."], ["Er ist in die Kantine gegangen.", "Отиде в столовата."],
  ["Danach hat er zwei Briefe übersetzt.", "След това преведе две писма."], ["Er hat im Supermarkt eingekauft.", "Пазарува в супермаркета."], ["Zu Hause hat er Fisch gekocht.", "Вкъщи сготви риба."],
  ["Ab 19 Uhr hat Martin ferngesehen.", "От 19 ч. Мартин гледа телевизия."], ["Um 22.30 Uhr ist er ins Bett gegangen.", "В 22:30 си легна."], ["Zuerst habe ich meine E-Mails gelesen.", "Първо прочетох имейлите си."],
  ["Um elf Uhr bin ich zum Flughafen gefahren.", "В единайсет отидох до летището."], ["Ich bin nicht pünktlich angekommen.", "Не пристигнах навреме."], ["Ich bin zu einer Tankstelle gelaufen.", "Отидох пеша до една бензиностанция."],
  ["Ich habe Benzin gekauft.", "Купих бензин."], ["Dann bin ich wieder zurückgefahren.", "После се върнах обратно."], ["Um 14 Uhr hat die Besprechung angefangen.", "В 14 ч. срещата започна."],
  ["Hast du den ganzen Tag nichts gegessen?", "Цял ден ли не си ял нищо?"], ["Wie lange hast du geschlafen?", "Колко дълго спа?"], ["Ich habe acht Stunden geschlafen.", "Спах осем часа."],
  ["Das Kind ist schnell eingeschlafen.", "Детето заспа бързо."], ["Der Film hat um 20 Uhr begonnen.", "Филмът започна в 20 ч."], ["Wir haben einen Spielfilm gesehen.", "Гледахме игрален филм."],
  ["Habt ihr die Hausaufgaben gemacht?", "Направихте ли домашните?"], ["Hast du das Buch schon gelesen?", "Прочете ли вече книгата?"], ["Ist Paul schon zum Flughafen gefahren?", "Тръгна ли вече Паул за летището?"],
  ["Ist Otto schon aufgestanden?", "Стана ли вече Ото?"], ["Ich habe gestern Tennis gespielt.", "Вчера играх тенис."], ["Wir sind letztes Jahr nach Italien gereist.", "Миналата година пътувахме до Италия."],
  ["Sie haben in Berlin gewohnt.", "Живяха в Берлин."], ["Ich habe ein Hotelzimmer gebucht.", "Резервирах хотелска стая."], ["Wir haben einen Tisch reserviert.", "Резервирахме маса."],
  ["Otto hat den Computer repariert.", "Ото поправи компютъра."], ["Ich habe mit meiner Mutter telefoniert.", "Говорих по телефона с майка си."], ["Er hat Medizin studiert.", "Той е учил медицина."],
  ["Wir haben die Rechnung bezahlt.", "Платихме сметката."], ["Ich habe meine Oma besucht.", "Посетих баба си."], ["Mein Großvater ist 2020 gestorben.", "Дядо ми почина през 2020."],
  ["Im See ist ein Mann ertrunken.", "В езерото се удави един мъж."], ["Bist du gestern ins Kino gegangen?", "Ходи ли вчера на кино?"], ["Wann bist du nach Hause gekommen?", "Кога се прибра?"],
  ["Ich habe zwei Tassen Kaffee getrunken.", "Изпих две чаши кафе."], ["Wir haben eine Stunde gewartet.", "Чакахме един час."], ["Hast du den Termin abgesagt?", "Отмени ли срещата?"],
  ["Sie hat Deutsch gelernt.", "Тя учи немски."], ["Ich bin zwei Tage in München geblieben.", "Останах два дни в Мюнхен."], ["Das Flugzeug ist nach Madrid geflogen.", "Самолетът полетя за Мадрид."],
  ["Ich habe die E-Mail schon beantwortet.", "Вече отговорих на имейла."], ["Er hat mich nicht zurückgerufen.", "Той не ми се обади пак."], ["Habt ihr Musik gehört?", "Слушахте ли музика?"],
];
const AUXF = { h: ["habe", "hast", "hat", "haben", "habt", "haben"], s: ["bin", "bist", "ist", "sind", "seid", "sind"] };
function perfParse(de) {
  const w = de.replace(/[.?!]$/, "").split(" "), part = w[w.length - 1], AX = AUXF.h.concat(AUXF.s);
  const ai = w.findIndex((x) => AX.includes(x.toLowerCase())), aux = w[ai].toLowerCase(), P = PERF[part];
  return { w, part, aux, ai, P, idx: AUXF[P[1]].indexOf(aux) };
}
function perfExplain(p) {
  const [inf, hs, rule] = p.P;
  return `<b>${esc(inf)}</b> → ${p.aux} … <b>${esc(p.part)}</b>. ${PERF_AUX[hs]}. Partizip II: ${PERF_RULE[rule]}. Помощният глагол е на 2-ро място, Partizip II — в края.`;
}
function genPerfHS() {
  const [de, bg] = rnd(PERF_S), p = perfParse(de), hs = p.P[1], other = hs === "h" ? "s" : "h";
  const k = p.idx, opts = [...new Set([p.aux, AUXF[other][k], AUXF[hs][(k + 2) % 6], AUXF[other][(k + 3) % 6]])].slice(0, 4);
  const w = [...p.w]; w[p.ai] = "___";
  const shown = w.join(" ") + de.slice(-1);
  return { kind: "mc", task: "Perfekt: haben или sein?", prompt: `<div class="exs">${esc(shown)}</div><div class="exh">(${esc(p.P[0])})</div>`, options: shuffle(opts.map((o) => (p.ai === 0 ? cap(o) : o))), answer: p.ai === 0 ? cap(p.aux) : p.aux,
    say: de, full: de, bg, keys: true, explain: perfExplain(p) };
}
function wrongParts(part, inf, rule) {
  const st = inf.replace(/e?n$/, ""), sep = rule === "sep" ? (Object.keys(SEP_PRE14).find((x) => inf.startsWith(x)) || "") : "";
  const core = sep ? st.slice(sep.length) : st, coreInf = sep ? inf.slice(sep.length) : inf;
  const c = new Set([sep + "ge" + core + "t", sep + "ge" + coreInf, "ge" + inf, inf.replace(/en$/, "t"), "ge" + st + "en", sep + core + "t", "ge" + sep + core + "t"]);
  c.delete(part); return shuffle([...c].filter((x) => x && x !== inf)).slice(0, 3);
}
const SEP_PRE14 = { an: 1, auf: 1, ein: 1, fern: 1, zurück: 1, ab: 1, mit: 1, aus: 1 };
function genPartizip() {
  const [de, bg] = rnd(PERF_S), p = perfParse(de), [inf, , rule] = p.P;
  const w = [...p.w]; w[w.length - 1] = "___";
  const shown = w.join(" ") + de.slice(-1);
  if (Math.random() < 0.5) return { kind: "type", task: `Напиши Partizip II на <b>${esc(inf)}</b>`, prompt: `<div class="exs">${esc(shown)}</div><div class="meta">${esc(bg)}</div>`, answer: p.part, hint: "Partizip II…",
    accept: (v) => sameDe(v, p.part), say: de, full: de, bg, explain: perfExplain(p) };
  return { kind: "mc", task: `Partizip II на <b>${esc(inf)}</b>`, prompt: `<div class="exs">${esc(shown)}</div>`, options: shuffle([p.part, ...wrongParts(p.part, inf, rule)]), answer: p.part, say: de, full: de, bg, keys: true, explain: perfExplain(p) };
}
function genPerfOrder() {
  const [de, bg] = rnd(PERF_S), p = perfParse(de), toks = de.replace(/([.?!])$/, " $1").split(" ");
  const last = toks.pop(); toks[toks.length - 1] += last;
  const sentence = toks.join(" ");
  let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  return { kind: "order", task: "Подреди изречението в Perfekt", prompt: `<div class="meta" style="font-size:16px">${esc(bg)}</div>`, toks, sh, answer: sentence, say: de, full: de, bg, showAnat: true,
    explain: `${p.ai === 0 ? "Въпрос без въпросителна дума → помощният глагол е 1-ви." : "Помощният глагол (<b>" + esc(p.aux) + "</b>) е на 2-ро място."} Partizip II (<b>${esc(p.part)}</b>) е в самия край. ${PERF_AUX[p.P[1]]}.` };
}
// Präsens → Perfekt: кое е правилно?
function genPerfRight() {
  const [de, bg] = rnd(PERF_S), p = perfParse(de), [inf, hs, rule] = p.P, wrong = [];
  const swapAux = [...p.w]; swapAux[p.ai] = AUXF[hs === "h" ? "s" : "h"][p.idx]; if (p.ai === 0) swapAux[0] = cap(swapAux[0]); wrong.push(swapAux.join(" ") + de.slice(-1));
  const wp = wrongParts(p.part, inf, rule)[0]; const w2 = [...p.w]; w2[w2.length - 1] = wp; wrong.push(w2.join(" ") + de.slice(-1));
  if (p.w.length > p.ai + 3) { const w3 = [...p.w]; const part = w3.pop(); w3.splice(p.ai + 1, 0, part); wrong.push(w3.join(" ") + de.slice(-1)); }
  const opts = shuffle([de, ...wrong.filter((x) => x !== de)].slice(0, 4));
  return { kind: "mc", task: "Кое изречение е правилно (Perfekt)?", prompt: `<div class="meta" style="font-size:16px">${esc(bg)}</div>`, options: opts, answer: de, say: de, full: de, bg, explain: perfExplain(p) };
}

// часът
const H14 = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
function uhrText(h, m) {
  const n = H14[h % 12 || 12], n1 = H14[(h % 12) + 1];
  return m === 0 ? (h % 12 === 1 ? "ein Uhr" : n + " Uhr") : m === 15 ? "Viertel nach " + n : m === 30 ? "halb " + n1 : m === 45 ? "Viertel vor " + n1
    : m < 25 ? ["", "fünf", "zehn", "", "zwanzig"][m / 5] + " nach " + n : m === 25 ? "fünf vor halb " + n1 : m === 35 ? "fünf nach halb " + n1 : ["", "", "", "", "", "", "", "", "zwanzig", "", "zehn", "fünf"][m / 5] + " vor " + n1;
}
const uhrBG = (h, m) => { const hh = h % 12 || 12, n1 = (h % 12) + 1, BGH = ["", "един", "два", "три", "четири", "пет", "шест", "седем", "осем", "девет", "десет", "единайсет", "дванайсет"];
  return m === 0 ? `${BGH[hh]} часа` : m === 30 ? `${BGH[hh]} и половина` : m < 30 ? `${BGH[hh]} и ${m === 15 ? "петнайсет" : { 5: "пет", 10: "десет", 20: "двайсет", 25: "двайсет и пет" }[m]}` : `${BGH[n1]} без ${{ 35: "двайсет и пет", 40: "двайсет", 45: "петнайсет", 50: "десет", 55: "пет" }[m]}`; };
function clockSVG(h, m) {
  const a = (deg, len, w, c) => { const r = (deg - 90) * Math.PI / 180; return `<line x1="50" y1="50" x2="${50 + len * Math.cos(r)}" y2="${50 + len * Math.sin(r)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  const ticks = [...Array(12)].map((_, i) => { const r = (i * 30 - 90) * Math.PI / 180; return `<text x="${50 + 37 * Math.cos(r)}" y="${53.5 + 37 * Math.sin(r)}" font-size="9" text-anchor="middle" fill="currentColor">${i || 12}</text>`; }).join("");
  return `<svg class="clock" viewBox="0 0 100 100" width="150" height="150" style="display:block;margin:6px auto"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/>${ticks}${a((h % 12) * 30 + m * 0.5, 22, 4.5, "currentColor")}${a(m * 6, 33, 2.5, "#e5484d")}<circle cx="50" cy="50" r="3" fill="currentColor"/></svg>`;
}
function genUhr() {
  const h = 1 + ((Math.random() * 12) | 0), m = rnd([0, 5, 10, 15, 20, 30, 30, 45, 45, 40, 50, 55, 25, 35]), t = uhrText(h, m);
  const variants = new Set([t, uhrText(h, (m + 30) % 60), uhrText(h % 12 + 1, m), uhrText(h, 60 - m === 60 ? 0 : 60 - m), uhrText((h + 10) % 12 + 1, m)]);
  if (m === 30) variants.add("halb " + H14[h % 12 || 12]);
  if (m === 15 || m === 45) variants.add((m === 15 ? "Viertel vor " : "Viertel nach ") + H14[m === 15 ? h % 12 || 12 : (h % 12) + 1]);
  const opts = shuffle([t, ...shuffle([...variants].filter((x) => x !== t)).slice(0, 3)]), full = `Es ist ${t}.`, digital = `${h}.${String(m).padStart(2, "0")} Uhr`;
  const why = m === 30 ? `⚠️ <b>halb</b> гледа напред: ${h}:30 = половината до ${(h % 12) + 1} → <b>halb ${H14[(h % 12) + 1]}</b>.` : m === 45 ? `:45 = 15 минути преди следващия час → <b>Viertel vor</b>.` : m === 15 ? `:15 = четвърт след часа → <b>Viertel nach</b>.` : m === 0 ? "Точен час → … Uhr." : m === 25 || m === 35 ? "Около половината: fünf vor/nach halb + СЛЕДВАЩИЯ час." : m < 30 ? "До :20 → минутите + <b>nach</b> + този час." : "След :35 → минутите до следващия час + <b>vor</b>.";
  if (Math.random() < 0.6) return { kind: "mc", task: "Wie spät ist es? (разговорно)", prompt: clockSVG(h, m), options: opts, answer: t, say: full, full, bg: `Часът е ${uhrBG(h, m)}.`, keys: true, explain: `${digital} → <b>${t}</b>. ${why}` };
  const dopts = shuffle([...new Set([digital, `${h % 12 + 1}.${String(m).padStart(2, "0")} Uhr`, `${(h + 10) % 12 + 1}.${String(m).padStart(2, "0")} Uhr`, `${h}.${String((m + 30) % 60).padStart(2, "0")} Uhr`])]);
  return { kind: "mc", task: "Колко е часът? Избери часовника", prompt: `<div class="exs">Es ist ${esc(t)}.</div><button class="bigplay" data-say="${esc(full)}">${SPK}<span>чуй</span></button>`, options: dopts, answer: digital, say: full, full, bg: `Часът е ${uhrBG(h, m)}.`, keys: true, explain: `<b>${esc(t)}</b> = ${digital}. ${why}` };
}
const DAUER = [["eine halbe Stunde", 30, "половин час"], ["eine Stunde", 60, "един час"], ["anderthalb Stunden", 90, "час и половина"], ["zwei Stunden", 120, "два часа"], ["zweieinhalb Stunden", 150, "два часа и половина"], ["drei Stunden", 180, "три часа"]];
const DAUER_E = [["der Deutschkurs", "Deutschkurs", "18.30", "21.00"], ["das Konzert", "Konzert", "19.30", "22.00"], ["der Flug", "Flug", "16.30", "19.30"], ["der Film", "Film", "20.15", "21.45"], ["die Besprechung", "Besprechung", "14.00", "15.30"], ["die Mittagspause", "Mittagspause", "13.00", "13.30"], ["der Unterricht", "Unterricht", "9.00", "11.00"], ["das Fußballspiel", "Fußballspiel", "18.00", "19.30"]];
function genDauer() {
  if (Math.random() < 0.4) { const [d, min, dbg] = rnd(DAUER.slice(0, 5)), pl = d.includes("Stunden"), full = `${cap(d)} ${pl ? "dauern" : "dauert"} ${min} Minuten.`;
    const opts = shuffle([min, ...shuffle([30, 60, 90, 120, 150].filter((x) => x !== min)).slice(0, 3)]).map((x) => x + " Minuten");
    return { kind: "mc", task: "Wie lange dauert …? (минути)", prompt: `<div class="exs">Wie lange ${pl ? "dauern" : "dauert"} ${esc(d)}?</div>`, options: opts, answer: min + " Minuten", say: full, full, bg: `${cap(dbg)} ${pl ? "траят" : "трае"} ${min} минути.`, keys: true,
      explain: `½ = halbe Stunde (30) · 1½ = anderthalb Stunden (90) · 2½ = zweieinhalb Stunden (150). Над един час → мн.ч. Stunden${d.includes("Stunden") ? " → и глаголът е мн.ч.: dauern" : ""}.` }; }
  const [np, n, from, to] = rnd(DAUER_E), mins = ((t) => { const [a, b] = t.split(".").map(Number); return a * 60 + b; }), d = mins(to) - mins(from), right = DAUER.find((x) => x[1] === d);
  const full = `${cap(np)} dauert ${right[0]}.`, BGN = { Deutschkurs: "Курсът по немски", Konzert: "Концертът", Flug: "Полетът", Film: "Филмът", Besprechung: "Срещата", Mittagspause: "Обедната почивка", Unterricht: "Занятието", Fußballspiel: "Футболният мач" };
  return { kind: "mc", task: "Wie lange dauert …?", prompt: `<div class="exs">${esc(cap(np))}: ${from}–${to} Uhr</div><div class="exh">Wie lange dauert ${esc(np.replace(/^(der|die|das)/, (a) => a))}?</div>`, options: shuffle([right[0], ...shuffle(DAUER.filter((x) => x !== right).map((x) => x[0])).slice(0, 3)]), answer: right[0],
    say: full, full, bg: `${BGN[n]} трае ${right[2]}.`, keys: true, explain: `От ${from} до ${to} = ${d} минути = <b>${right[0]}</b>. Wann? → um ${from} Uhr · Wie lange? → ${right[0]}.` };
}
// денят на Мартин: разделими глаголи + глаголът на 2-ро място
const TAG14 = [["Um acht Uhr steht Martin auf.", "Мартин става в осем часа."], ["Um halb neun frühstückt er.", "В осем и половина закусва."], ["Um neun Uhr fährt Martin mit dem Auto zur Arbeit.", "В девет Мартин отива на работа с колата."],
  ["Um halb zehn fängt er mit der Arbeit an.", "В девет и половина започва работа."], ["Um 10.30 Uhr ruft er Frau Körner an.", "В 10:30 се обажда на госпожа Кьорнер."], ["Er vereinbart einen Termin.", "Уговаря си среща."],
  ["Von 13 bis 13.30 Uhr macht Martin Mittagspause.", "От 13 до 13:30 Мартин има обедна почивка."], ["Danach übersetzt er zwei Briefe.", "След това превежда две писма."], ["Um 17.30 Uhr hat Martin Feierabend.", "В 17:30 Мартин свършва работа."],
  ["Er kauft im Supermarkt ein.", "Пазарува в супермаркета."], ["Zu Hause kocht er Fisch.", "Вкъщи готви риба."], ["Ab 19 Uhr sieht Martin fern.", "От 19 ч. Мартин гледа телевизия."], ["Um 22.30 Uhr geht er ins Bett.", "В 22:30 си ляга."],
  ["Zuerst liest er seine E-Mails.", "Първо чете имейлите си."], ["Dann ruft er die Firma an.", "После се обажда на фирмата."], ["Zum Schluss bucht er einen Flug.", "Накрая резервира полет."],
  ["Ich rufe dich in fünf Minuten zurück.", "Ще ти се обадя пак след пет минути."], ["Wann stehst du auf?", "Кога ставаш?"], ["Wann fängt dein Unterricht an?", "Кога започват занятията ти?"], ["Ich schlafe vor dem Fernseher ein.", "Заспивам пред телевизора."],
  ["Martin muss heute 55 E-Mails beantworten.", "Мартин трябва днес да отговори на 55 имейла."], ["Ich muss einen Termin vereinbaren.", "Трябва да си уговоря среща."], ["Die Sekretärin soll ein Hotelzimmer buchen.", "Секретарката трябва да резервира хотелска стая."],
  ["Soll ich Spaghetti kochen?", "Да сготвя ли спагети?"], ["Ihr sollt den Termin absagen.", "Трябва да отмените срещата."]];
function genTag14() {
  const [de, bg] = rnd(TAG14), toks = de.replace(/([.?!])$/, " $1").split(" "), last = toks.pop(); toks[toks.length - 1] += last;
  const sentence = toks.join(" ");
  let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  const end = toks[toks.length - 1].replace(/[.?!]$/, ""), mod = /(^| )(muss|musst|müssen|soll|sollst|sollen|sollt)( |$)/.test(de), sep = ["auf", "an", "ein", "fern", "zurück", "ab"].includes(end);
  return { kind: "order", task: "Подреди: денят", prompt: `<div class="meta" style="font-size:16px">${esc(bg)}</div>`, toks, sh, answer: sentence, say: de, full: de, bg, showAnat: true,
    explain: `${de.endsWith("?") && /^Wann/.test(de) ? "W-въпрос: въпросителната дума е 1-ва, глаголът — 2-ри." : de.endsWith("?") ? "Въпрос без W-дума → глаголът е 1-ви." : "Глаголът е на 2-ро място; ако изречението започва с час/zuerst/dann, подлогът идва след глагола."}${sep ? ` Разделим глагол → „<b>${esc(end)}</b>“ отива в края.` : ""}${mod ? " Модален глагол на 2-ро място, инфинитивът — в края." : ""}` };
}
const MS14 = [["Martin", 2, "muss", "heute noch 55 E-Mails beantworten", "Мартин трябва днес да отговори на 55 имейла"], ["Ich", 0, "muss", "einen Termin mit Frau Kümmel vereinbaren", "Трябва да си уговоря среща с госпожа Кюмел"],
  ["Irina", 2, "muss", "zwei Kollegen in München anrufen", "Ирина трябва да се обади на двама колеги в Мюнхен"], ["Du", 1, "muss", "ein Gespräch mit dem Computerspezialisten führen", "Трябва да проведеш разговор с компютърния специалист"],
  ["Wir", 3, "muss", "ein Angebot schreiben", "Трябва да напишем оферта"], ["Ihr", 4, "muss", "Gäste begrüßen", "Трябва да посрещнете гости"], ["Die Sekretärin", 2, "soll", "ein Hotelzimmer buchen", "Секретарката трябва да резервира хотелска стая (шефът така каза)"],
  ["Du", 1, "soll", "einen Tisch reservieren", "Трябва да резервираш маса (така ти казаха)"], ["Ich", 0, "soll", "einen Blumenstrauß bestellen", "Трябва да поръчам букет (така ми казаха)"], ["Ihr", 4, "soll", "den Termin absagen", "Трябва да отмените срещата (така ви казаха)"],
  ["Hans", 2, "soll", "ein Computerproblem lösen", "Ханс трябва да реши проблем с компютъра (така му казаха)"], ["Peter und Maria", 5, "soll", "zwei Briefe übersetzen", "Петер и Мария трябва да преведат две писма (така им казаха)"]];
const MSF = { muss: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], soll: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"] };
function genMussSoll() {
  const [s, i, m, rest, bg] = rnd(MS14), ans = MSF[m][i], full = `${s} ${ans} ${rest}.`;
  return { kind: "mc", task: m === "muss" ? "müssen: коя форма?" : "sollen: коя форма?", prompt: `<div class="exs">${esc(s)} ___ ${esc(rest)}.</div>`, options: shuffle([...new Set(MSF[m])]), answer: ans, say: full, full, bg: bg + ".", keys: true,
    explain: `${m === "muss" ? "müssen" : "sollen"}: ich ${MSF[m][0]}, du ${MSF[m][1]}, er ${MSF[m][2]} (без -t!), wir ${MSF[m][3]}, ihr ${MSF[m][4]}, sie ${MSF[m][5]}. Инфинитивът (${esc(rest.split(" ").pop())}) е в края. ${m === "muss" ? "müssen = необходимо е." : "sollen = някой друг казва/иска."}` };
}
EX_TYPES.push(
  { k: "michmir", skill: "Граматика", ic: "🎯", t: "mich или mir? dich или dir?", d: "Ich rufe ___ an. (du) → dich", gen: () => genMM() },
  { k: "mmakk", skill: "Граматика", ic: "👉", t: "mich, dich, ihn… (Akkusativ)", d: "Er besucht ___. (ich) → mich", gen: () => genMM("a") },
  { k: "mmdat", skill: "Граматика", ic: "🙋", t: "mir, dir, ihm… (Dativ)", d: "Kannst du ___ helfen? (ich) → mir", gen: () => genMM("d") },
  { k: "perfhs", skill: "Глаголи и словоред", ic: "⏮️", t: "Perfekt: haben или sein?", d: "Er ___ nach Berlin gefahren. → ist", gen: genPerfHS },
  { k: "partizip", skill: "Глаголи и словоред", ic: "🔧", t: "Partizip II: gemacht, gefahren, angerufen", d: "Ich habe Frau Körner ___. (anrufen)", gen: genPartizip },
  { k: "perforder", skill: "Глаголи и словоред", ic: "🧩", t: "Perfekt: подреди изречението", d: "hat · er · gefrühstückt · um halb neun", gen: genPerfOrder },
  { k: "perfright", skill: "Глаголи и словоред", ic: "✅", t: "Perfekt: кое е правилно?", d: "Ich bin / habe … gegessen?", gen: genPerfRight },
  { k: "uhr", skill: "Думи", ic: "🕒", t: "Wie spät ist es? halb, Viertel", d: "🕝 → halb drei", gen: genUhr },
  { k: "dauer", skill: "Думи", ic: "⏳", t: "Wie lange dauert …?", d: "18.30–21.00 → zweieinhalb Stunden", gen: genDauer },
  { k: "tag14", skill: "Глаголи и словоред", ic: "☀️", t: "Денят: Um 8 Uhr steht er auf.", d: "разделими глаголи, zuerst/dann", gen: genTag14 },
  { k: "musssoll", skill: "Глаголи и словоред", ic: "📋", t: "müssen / sollen", d: "Martin ___ 55 E-Mails beantworten.", gen: genMussSoll },
);
// всички изречения от урок 14 (за свалянето на звука)
function ex14Texts() {
  const out = [];
  MM.forEach(([s, nom, key, , nom2]) => { const [akk, dat] = PR14[nom]; let f = s.replace("_", mmCase(key) === "a" ? akk : dat); if (nom2) f = f.replace("_", PR14[nom2][0]); out.push(s.startsWith("_") ? cap(f) : f); });
  PERF_S.forEach(([de]) => out.push(de)); TAG14.forEach(([de]) => out.push(de));
  MS14.forEach(([s, i, m, rest]) => out.push(`${s} ${MSF[m][i]} ${rest}.`));
  for (let h = 1; h <= 12; h++) [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].forEach((m) => out.push(`Es ist ${uhrText(h, m)}.`));
  DAUER.slice(0, 5).forEach(([d, min]) => out.push(`${cap(d)} ${d.includes("Stunden") ? "dauern" : "dauert"} ${min} Minuten.`));
  DAUER_E.forEach(([np, , from, to]) => { const m = (t) => { const [a, b] = t.split(".").map(Number); return a * 60 + b; }, r = DAUER.find((x) => x[1] === m(to) - m(from)); out.push(`${cap(np)} dauert ${r[0]}.`); });
  return out;
}

// ───────── урок 15: трите времена (Präsens · Präteritum · Perfekt), лош ден, компютър ─────────
// инфинитив → [Präteritum (er), помощен h|s, Partizip II, български]
const V3 = {
  sein: ["war", "s", "gewesen", "съм"], haben: ["hatte", "h", "gehabt", "имам"], tun: ["tat", "h", "getan", "правя"], gehen: ["ging", "s", "gegangen", "отивам"],
  lesen: ["las", "h", "gelesen", "чета"], anrufen: ["rief an", "h", "angerufen", "обаждам се"], fahren: ["fuhr", "s", "gefahren", "пътувам, карам"], ankommen: ["kam an", "s", "angekommen", "пристигам"],
  machen: ["machte", "h", "gemacht", "правя"], laufen: ["lief", "s", "gelaufen", "тичам, вървя"], kaufen: ["kaufte", "h", "gekauft", "купувам"], zurückfahren: ["fuhr zurück", "s", "zurückgefahren", "връщам се"],
  anfangen: ["fing an", "h", "angefangen", "започвам"], essen: ["aß", "h", "gegessen", "ям"], studieren: ["studierte", "h", "studiert", "следвам"], vergessen: ["vergaß", "h", "vergessen", "забравям"],
  aufstehen: ["stand auf", "s", "aufgestanden", "ставам"], frühstücken: ["frühstückte", "h", "gefrühstückt", "закусвам"], schreiben: ["schrieb", "h", "geschrieben", "пиша"], vereinbaren: ["vereinbarte", "h", "vereinbart", "уговарям"],
  einkaufen: ["kaufte ein", "h", "eingekauft", "пазарувам"], kochen: ["kochte", "h", "gekocht", "готвя"], fernsehen: ["sah fern", "h", "ferngesehen", "гледам телевизия"], sehen: ["sah", "h", "gesehen", "виждам"],
  arbeiten: ["arbeitete", "h", "gearbeitet", "работя"], übersetzen: ["übersetzte", "h", "übersetzt", "превеждам"], schlafen: ["schlief", "h", "geschlafen", "спя"], trinken: ["trank", "h", "getrunken", "пия"],
  kommen: ["kam", "s", "gekommen", "идвам"], speichern: ["speicherte", "h", "gespeichert", "запазвам"], löschen: ["löschte", "h", "gelöscht", "изтривам"], kopieren: ["kopierte", "h", "kopiert", "копирам"],
  einschalten: ["schaltete ein", "h", "eingeschaltet", "включвам"], ausschalten: ["schaltete aus", "h", "ausgeschaltet", "изключвам"], ausdrucken: ["druckte aus", "h", "ausgedruckt", "разпечатвам"],
  senden: ["sendete", "h", "gesendet", "изпращам"], erhalten: ["erhielt", "h", "erhalten", "получавам"], anschließen: ["schloss an", "h", "angeschlossen", "свързвам"], weiterleiten: ["leitete weiter", "h", "weitergeleitet", "препращам"],
  einfügen: ["fügte ein", "h", "eingefügt", "вмъквам"], ausschneiden: ["schnitt aus", "h", "ausgeschnitten", "изрязвам"], tanken: ["tankte", "h", "getankt", "зареждам"], lösen: ["löste", "h", "gelöst", "решавам"],
  anbieten: ["bot an", "h", "angeboten", "предлагам"], begrüßen: ["begrüßte", "h", "begrüßt", "поздравявам"], absagen: ["sagte ab", "h", "abgesagt", "отменям"], beginnen: ["begann", "h", "begonnen", "започвам"],
  schiefgehen: ["ging schief", "s", "schiefgegangen", "обърквам се"], nehmen: ["nahm", "h", "genommen", "вземам"], bleiben: ["blieb", "s", "geblieben", "оставам"], einschlafen: ["schlief ein", "s", "eingeschlafen", "заспивам"],
  telefonieren: ["telefonierte", "h", "telefoniert", "говоря по телефона"], spielen: ["spielte", "h", "gespielt", "играя"], lernen: ["lernte", "h", "gelernt", "уча"], warten: ["wartete", "h", "gewartet", "чакам"],
};
Object.assign(PERF, { gewesen: ["sein", "s", "s"], gehabt: ["haben", "h", "w"], getan: ["tun", "h", "s"], vergessen: ["vergessen", "h", "ins"], erhalten: ["erhalten", "h", "ins"], gespeichert: ["speichern", "h", "w"],
  gelöscht: ["löschen", "h", "w"], kopiert: ["kopieren", "h", "ier"], eingeschaltet: ["einschalten", "h", "sep"], ausgeschaltet: ["ausschalten", "h", "sep"], ausgedruckt: ["ausdrucken", "h", "sep"], gesendet: ["senden", "h", "wt"],
  angeschlossen: ["anschließen", "h", "sep"], weitergeleitet: ["weiterleiten", "h", "sep"], eingefügt: ["einfügen", "h", "sep"], ausgeschnitten: ["ausschneiden", "h", "sep"], getankt: ["tanken", "h", "w"], gelöst: ["lösen", "h", "w"],
  angeboten: ["anbieten", "h", "sep"], begrüßt: ["begrüßen", "h", "ins"], schiefgegangen: ["schiefgehen", "s", "sep"], übersetzt: ["übersetzen", "h", "ins"] });
Object.assign(SEP_PRE14, { weiter: 1, schief: 1 });
const PERS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
// Präteritum по лица: слаб (-te) → -te, -test, -te, -ten, -tet, -ten · силен → —, -st/-est, —, -en, -t/-et, -en
function praetF(inf, i) {
  const [s, part] = V3[inf][0].split(" "), weak = /te$/.test(s);
  const f = weak ? [s, s + "st", s, s + "n", s + "t", s + "n"][i] : [s, s + (/[sßzt]$/.test(s) ? "est" : "st"), s, s + "en", s + (/[td]$/.test(s) ? "et" : "t"), s + "en"][i];
  return part ? f + " " + part : f;
}
const isWeak3 = (inf) => /te$/.test(V3[inf][0].split(" ")[0]);
function presF(inf, i) { const v = ITEMS.find((x) => x.type === "verb" && x.de === inf && x.forms); return v ? v.forms[i] : null; }
function praetWhy(inf) {
  const [p] = V3[inf], s = p.split(" ")[0], part = p.split(" ")[1];
  const base = inf === "sein" || inf === "haben" ? `<b>${inf}</b> → <b>${s}</b> — неправилен, учи го наизуст (най-честото минало в говора!)`
    : isWeak3(inf) ? `<b>${esc(inf)}</b> е <b>слаб</b> глагол → корен + <b>-te</b>: ${esc(s)}${/ete$/.test(s) ? " (коренът свършва на -t/-d → -ete)" : ""}`
    : `<b>${esc(inf)}</b> е <b>силен</b> глагол → нова гласна, без -te: <b>${esc(s)}</b> (учи го наизуст)`;
  return base + (part ? `. Разделим: представката <b>${esc(part)}</b> отива в края, както в Präsens` : "") + ".";
}
const ENDS3 = "Окончания в Präteritum: ich ___ / er ___ (без окончание!), du -st, wir -en, ihr -t, sie -en.";
// изречения: [подлог, лице, инфинитив, среда, бг сегашно, бг минало]
const Z3 = [
  ["Martin", 2, "aufstehen", "um sieben Uhr", "Мартин става в седем.", "Мартин стана в седем."], ["Ich", 0, "frühstücken", "schnell", "Закусвам набързо.", "Закусих набързо."],
  ["Er", 2, "fahren", "mit dem Auto zur Arbeit", "Той отива на работа с колата.", "Той отиде на работа с колата."], ["Wir", 3, "anfangen", "um neun Uhr mit der Arbeit", "Започваме работа в девет.", "Започнахме работа в девет."],
  ["Sabine", 2, "lesen", "die Zeitung", "Сабине чете вестника.", "Сабине прочете вестника."], ["Du", 1, "schreiben", "viele E-Mails", "Пишеш много имейли.", "Писа много имейли."],
  ["Ich", 0, "anrufen", "Frau Kümmel", "Обаждам се на госпожа Кюмел.", "Обадих се на госпожа Кюмел."], ["Martin", 2, "vereinbaren", "einen Termin", "Мартин си уговаря среща.", "Мартин си уговори среща."],
  ["Wir", 3, "gehen", "einkaufen", "Отиваме да пазаруваме.", "Отидохме да пазаруваме."], ["Ihr", 4, "kochen", "Spaghetti", "Готвите спагети.", "Сготвихте спагети."],
  ["Die Kinder", 5, "fernsehen", "drei Stunden", "Децата гледат телевизия три часа.", "Децата гледаха телевизия три часа."], ["Ich", 0, "arbeiten", "bis 18 Uhr", "Работя до 18 ч.", "Работих до 18 ч."],
  ["Paul", 2, "ankommen", "nicht pünktlich", "Паул не пристига навреме.", "Паул не пристигна навреме."], ["Ich", 0, "sein", "auf dem Flughafen", "На летището съм.", "Бях на летището."],
  ["Wir", 3, "haben", "kein Benzin", "Нямаме бензин.", "Нямахме бензин."], ["Er", 2, "laufen", "zur Tankstelle", "Той отива пеша до бензиностанцията.", "Той отиде пеша до бензиностанцията."],
  ["Ich", 0, "tanken", "an der Tankstelle", "Зареждам на бензиностанцията.", "Заредих на бензиностанцията."], ["Martin", 2, "zurückfahren", "mit dem Bus", "Мартин се връща с автобуса.", "Мартин се върна с автобуса."],
  ["Du", 1, "essen", "den ganzen Tag nichts", "Цял ден не ядеш нищо.", "Цял ден не яде нищо."], ["Maria", 2, "studieren", "in Wien", "Мария следва във Виена.", "Мария следваше във Виена."],
  ["Ich", 0, "vergessen", "den Termin", "Забравям срещата.", "Забравих срещата."], ["Ihr", 4, "sehen", "einen Spielfilm", "Гледате игрален филм.", "Гледахте игрален филм."],
  ["Frau Klein", 2, "übersetzen", "zwei Briefe", "Госпожа Клайн превежда две писма.", "Госпожа Клайн преведе две писма."], ["Das Kind", 2, "schlafen", "zehn Stunden", "Детето спи десет часа.", "Детето спа десет часа."],
  ["Wir", 3, "trinken", "Kaffee", "Пием кафе.", "Пихме кафе."], ["Du", 1, "kommen", "zu spät", "Идваш твърде късно.", "Дойде твърде късно."],
  ["Ich", 0, "speichern", "den Text", "Запазвам текста.", "Запазих текста."], ["Vera", 2, "löschen", "die Daten", "Вера изтрива данните.", "Вера изтри данните."],
  ["Er", 2, "kopieren", "die Adressen", "Той копира адресите.", "Той копира адресите."], ["Ich", 0, "einschalten", "den Computer", "Включвам компютъра.", "Включих компютъра."],
  ["Wir", 3, "ausschalten", "den Drucker", "Изключваме принтера.", "Изключихме принтера."], ["Du", 1, "ausdrucken", "das Angebot", "Разпечатваш офертата.", "Разпечата офертата."],
  ["Martin", 2, "senden", "eine E-Mail an Frau Körner", "Мартин изпраща имейл на госпожа Кьорнер.", "Мартин изпрати имейл на госпожа Кьорнер."], ["Ich", 0, "erhalten", "eine Nachricht", "Получавам съобщение.", "Получих съобщение."],
  ["Otto", 2, "anschließen", "den Drucker", "Ото свързва принтера.", "Ото свърза принтера."], ["Ihr", 4, "weiterleiten", "die Information", "Препращате информацията.", "Препратихте информацията."],
  ["Die Kollegen", 5, "anbieten", "Kaffee", "Колегите предлагат кафе.", "Колегите предложиха кафе."], ["Ich", 0, "begrüßen", "die Gäste", "Посрещам гостите.", "Посрещнах гостите."],
  ["Hans", 2, "lösen", "das Problem", "Ханс решава проблема.", "Ханс реши проблема."], ["Wir", 3, "absagen", "den Termin", "Отменяме срещата.", "Отменихме срещата."],
  ["Der Film", 2, "beginnen", "um 20 Uhr", "Филмът започва в 20 ч.", "Филмът започна в 20 ч."], ["Alles", 2, "schiefgehen", "", "Всичко се обърква.", "Всичко се обърка."],
  ["Ich", 0, "tun", "nichts", "Не правя нищо.", "Не направих нищо."], ["Er", 2, "einschlafen", "vor dem Fernseher", "Той заспива пред телевизора.", "Той заспа пред телевизора."],
  ["Ich", 0, "bleiben", "zu Hause", "Оставам вкъщи.", "Останах вкъщи."], ["Peter und Maria", 5, "nehmen", "den Zug", "Петер и Мария вземат влака.", "Петер и Мария взеха влака."],
  ["Du", 1, "einkaufen", "im Supermarkt", "Пазаруваш в супермаркета.", "Пазарува в супермаркета."], ["Der Tag", 2, "sein", "schrecklich", "Денят е ужасен.", "Денят беше ужасен."],
  ["Niemand", 2, "sein", "da", "Няма никого.", "Нямаше никого."], ["Ich", 0, "haben", "viel zu tun", "Имам много работа.", "Имах много работа."],
  ["Wir", 3, "warten", "eine Stunde", "Чакаме един час.", "Чакахме един час."], ["Ich", 0, "ausschneiden", "den Text", "Изрязвам текста.", "Изрязах текста."],
  ["Du", 1, "einfügen", "den Text", "Поставяш текста.", "Постави текста."], ["Ich", 0, "telefonieren", "mit meiner Mutter", "Говоря по телефона с майка си.", "Говорих по телефона с майка си."],
  ["Martin", 2, "machen", "Mittagspause", "Мартин прави обедна почивка.", "Мартин направи обедна почивка."], ["Er", 2, "kaufen", "Brot", "Той купува хляб.", "Той купи хляб."],
  ["Susanne", 2, "arbeiten", "zu Hause", "Сузане работи вкъщи.", "Сузане работи вкъщи (вчера)."], ["Ihr", 4, "lernen", "Deutsch", "Учите немски.", "Учихте немски."],
  ["Du", 1, "sein", "müde", "Уморен си.", "Беше уморен."], ["Ihr", 4, "haben", "keine Zeit", "Нямате време.", "Нямахте време."], ["Die Kinder", 5, "spielen", "im Park", "Децата играят в парка.", "Децата играха в парка."],
  ["Ich", 0, "lesen", "ein Buch", "Чета книга.", "Четох книга."], ["Du", 1, "fahren", "nach Berlin", "Пътуваш за Берлин.", "Пътува за Берлин."], ["Ihr", 4, "essen", "Pizza", "Ядете пица.", "Ядохте пица."],
];
const PRON3 = new Set(["Ich", "Du", "Er", "Sie", "Es", "Wir", "Ihr"]);
const join3 = (a) => a.filter(Boolean).join(" ");
// три изречения от един запис; inv = начална дума (Gestern…) → инверсия
function z3(z, inv) {
  const [s0, i, inf, mid] = z, s = inv && PRON3.has(s0) ? s0.toLowerCase() : s0;
  const [pv, pp] = presF(inf, i).split(" "), [tv, tp] = praetF(inf, i).split(" "), aux = AUXF[V3[inf][1]][i], part = V3[inf][2];
  const mk = (v, end) => (inv ? join3([inv, v, s, mid, end]) : join3([s, v, mid, end])) + ".";
  return { pres: mk(pv, pp), praet: mk(tv, tp), perf: mk(aux, part), pv, tv, aux, part, sep: pp || tp, inf };
}
const ZNAME = { pres: "Präsens (сега)", praet: "Präteritum (минало — писмено/разказ)", perf: "Perfekt (минало — говоримо)", pqp: "Plusquamperfekt (минало преди миналото)" };
const ZWHY = { pres: "един спрегнат глагол, в сегашна форма", praet: "един спрегнат глагол в <b>минала</b> форма (‑te или нова гласна) — без помощен глагол", perf: "помощен глагол <b>haben/sein в сегашно</b> + Partizip II в края", pqp: "помощен глагол <b>hatte/war</b> (минало!) + Partizip II в края" };
const PQP = [["Vorher hatte ich gefrühstückt.", "Преди това бях закусил."], ["Er war schon nach Hause gegangen.", "Той вече се беше прибрал."], ["Wir hatten den Text nicht gespeichert.", "Не бяхме запазили текста."],
  ["Sie hatte den Termin vergessen.", "Тя беше забравила срещата."], ["Der Film hatte schon begonnen.", "Филмът вече беше започнал."], ["Paul war schon aufgestanden.", "Паул вече беше станал."]];
// 1) кое време е това?
function genZeitWas() {
  let de, bg, t;
  if (Math.random() < 0.15) { [de, bg] = rnd(PQP); t = "pqp"; }
  else { const z = rnd(Z3), r = z3(z); t = rnd(["pres", "praet", "perf", "praet", "perf"]); de = r[t]; bg = t === "pres" ? z[4] : z[5]; }
  return { kind: "mc", task: "Кое време е това?", prompt: `<div class="exs">${esc(de)}</div>`, options: Object.values(ZNAME), answer: ZNAME[t], say: de, full: de, bg, keys: true,
    explain: `${ZNAME[t]}: ${ZWHY[t]}.<br>Präsens = <i>ich gehe</i> · Präteritum = <i>ich ging</i> · Perfekt = <i>ich bin gegangen</i> · Plusquamperfekt = <i>ich war gegangen</i>.` };
}
// 2) Präteritum форма в изречение
function genPraet() {
  const z = rnd(Z3), r = z3(z), [, i, inf] = z, ans = r.tv, sh = r.praet.replace(new RegExp(`(^|\\s)${ans}(?=\\s|\\.)`), "$1___");
  const wrong = new Set([r.pv, praetF(inf, (i + 1) % 6).split(" ")[0], praetF(inf, (i + 3) % 6).split(" ")[0], isWeak3(inf) ? inf.replace(/en$|n$/, "") + "t" : V3[inf][0].split(" ")[0] + "te"]);
  wrong.delete(ans);
  const why = `${praetWhy(inf)} За <b>${PERS[i]}</b>: <b>${esc(ans)}</b>. ${ENDS3}`;
  if (Math.random() < 0.4) return { kind: "type", task: `Präteritum на <b>${esc(inf)}</b>`, prompt: `<div class="exs">${esc(sh)}</div><div class="meta">${esc(z[5])}</div>`, answer: ans, hint: "минало…", accept: (v) => sameDe(v, ans), say: r.praet, full: r.praet, bg: z[5], explain: why };
  return { kind: "mc", task: `Präteritum на <b>${esc(inf)}</b>`, prompt: `<div class="exs">${esc(sh)}</div>`, options: shuffle([ans, ...[...wrong].slice(0, 3)]), answer: ans, say: r.praet, full: r.praet, bg: z[5], keys: true, explain: why };
}
// 3) Präsens → минало: кое изречение е правилното минало?
function genZeitUm() {
  const z = rnd(Z3), r = z3(z), [, i, inf] = z, to = rnd(["praet", "perf"]);
  const other = V3[inf][1] === "h" ? "s" : "h", wrong = new Set();
  if (to === "perf") { wrong.add(z3(z).perf.replace(new RegExp(`(^|\\s)${r.aux}(\\s)`), `$1${AUXF[other][i]}$2`)); wrong.add(r.perf.replace(r.part, wrongParts(r.part, inf, (PERF[r.part] || [, , "w"])[2])[0] || inf));
    wrong.add(join3([z[0], r.aux, r.part, z[3]]) + "."); wrong.add(r.praet); }
  else { wrong.add(r.praet.replace(r.tv, praetF(inf, (i + 3) % 6).split(" ")[0])); wrong.add(r.pres); wrong.add(r.praet.replace(r.tv, praetF(inf, (i + 1) % 6).split(" ")[0])); if (r.sep) wrong.add(join3([z[0], r.tv + r.sep, z[3]]) + "."); }
  const ans = r[to]; wrong.delete(ans);
  return { kind: "mc", task: `Кажи го в <b>${to === "perf" ? "Perfekt" : "Präteritum"}</b>`, prompt: `<div class="exs">${esc(r.pres)}</div><div class="meta">${esc(z[4])} → ${esc(z[5])}</div>`, options: shuffle([ans, ...[...wrong].slice(0, 3)]), answer: ans,
    say: ans, full: ans, bg: z[5], explain: to === "perf" ? `Perfekt: <b>${esc(r.aux)}</b> на 2-ро място + <b>${esc(r.part)}</b> в края. ${PERF_AUX[V3[inf][1]]}.` : `Präteritum: само един глагол — <b>${esc(r.tv)}</b>. ${praetWhy(inf)}` };
}
// 4) трите форми: gehen – ging – ist gegangen
function genStamm() {
  const inf = rnd(Object.keys(V3)), [p, hs, part, bg] = V3[inf], aux = hs === "h" ? "hat" : "ist", slot = rnd([1, 1, 2, 2, 3]);
  const cells = [inf, p, aux, part], ans = cells[slot], shown = cells.map((c, k) => (k === slot ? "___" : c));
  const line = `${shown[0]} – ${shown[1]} – ${shown[2]} ${shown[3]}`, full = `${inf} – ${p} – ${aux} ${part}`;
  const why = `<b>${esc(full)}</b> (${esc(bg)}). ${praetWhy(inf)} Perfekt: ${PERF_AUX[hs]}${PERF[part] ? "; Partizip II: " + PERF_RULE[PERF[part][2]] : ""}.`;
  if (slot === 2) return { kind: "mc", task: "haben или sein?", prompt: `<div class="exs">${esc(line)}</div>`, options: ["hat", "ist"], answer: aux, say: full, full, bg, keys: true, explain: why };
  return { kind: "type", task: slot === 1 ? "Напиши Präteritum" : "Напиши Partizip II", prompt: `<div class="exs">${esc(line)}</div><div class="meta">${esc(bg)}</div>`, answer: ans, hint: "…", accept: (v) => sameDe(v, ans), say: full, full, bg, explain: why };
}
// 5) Präteritum по лица
function genPraetKonj() {
  const inf = rnd(Object.keys(V3)), i = (Math.random() * 6) | 0, ans = praetF(inf, i);
  const opts = new Set([ans]); for (let k = 0; k < 6 && opts.size < 4; k++) opts.add(praetF(inf, (i + 1 + k) % 6));
  if (opts.size < 4) opts.add(presF(inf, i) || inf);
  return { kind: "mc", task: `Präteritum: <b>${esc(PERS[i])}</b> + ${esc(inf)}`, prompt: `<div class="exs">${esc(PERS[i].split("/")[0])} ___</div><div class="meta">(${esc(inf)} – ${esc(V3[inf][0])})</div>`, options: shuffle([...opts]), answer: ans,
    say: `${PERS[i].split("/")[0]} ${ans}`, full: `${PERS[i].split("/")[0]} ${ans}`, keys: true, explain: `${praetWhy(inf)} ${ENDS3}<br>${PERS.map((p, k) => `${p.split("/")[0]} <b>${esc(praetF(inf, k))}</b>`).join(" · ")}` };
}
// 6) сигнални думи: gestern → минало, jetzt/jeden Tag → сегашно
const SIG = [["Gestern", "praet", "вчера"], ["Letzte Woche", "praet", "миналата седмица"], ["Vorgestern", "praet", "онзи ден"], ["Letztes Jahr", "praet", "миналата година"],
  ["Jetzt", "pres", "сега"], ["Heute", "pres", "днес"], ["Jeden Tag", "pres", "всеки ден"], ["Immer", "pres", "винаги"]];
function genSignal() {
  const z = rnd(Z3.filter((x) => !["Alles", "Niemand", "Der Film", "Der Tag"].includes(x[0]))), [sig, t, sbg] = rnd(SIG), r = z3(z, sig), [, i, inf] = z;
  const ans = t === "pres" ? r.pv : r.tv, full = r[t], sh = full.replace(new RegExp(`^${sig} ${ans}`), `${sig} ___`);
  const opts = new Set([r.pv, r.tv, praetF(inf, (i + 1) % 6).split(" ")[0], presF(inf, (i + 3) % 6).split(" ")[0]]);
  return { kind: "mc", task: "Сегашно или минало? Гледай първата дума!", prompt: `<div class="exs">${esc(sh)}</div><div class="meta">${esc(sig)} = ${esc(sbg)}</div>`, options: shuffle([...opts].slice(0, 4)), answer: ans,
    say: full, full, bg: `${cap(sbg)}: ${t === "pres" ? z[4] : z[5]}`, keys: true,
    explain: `<b>${esc(sig)}</b> (${esc(sbg)}) → ${t === "pres" ? "<b>Präsens</b>" : "<b>минало</b> → Präteritum <b>" + esc(r.tv) + "</b> (или в разговор Perfekt: " + esc(r.perf) + ")"}.<br>Времето е на 1-во място, затова глаголът е 2-ри, а подлогът идва <b>след</b> него.${r.sep ? ` Представката <b>${esc(r.sep)}</b> е в края.` : ""}` };
}
// 7) напиши Perfekt (помощен глагол + Partizip II)
function genPerfType() {
  const z = rnd(Z3), r = z3(z), [, , inf] = z, ans = `${r.aux} ${r.part}`, sh = join3([z[0], "___", z[3], "___"]) + ".";
  return { kind: "type", task: `Perfekt: напиши помощния глагол и Partizip II на <b>${esc(inf)}</b>`, prompt: `<div class="exs">${esc(sh)}</div><div class="meta">${esc(z[5])}</div>`, answer: ans, hint: "напр. hat gemacht",
    accept: (v) => sameDe(v, ans), say: r.perf, full: r.perf, bg: z[5], explain: `<b>${esc(r.perf)}</b><br>${PERF_AUX[V3[inf][1]]}. ${PERF[r.part] ? "Partizip II: " + PERF_RULE[PERF[r.part][2]] : ""}.` };
}
// 8) подреди изречение в Präteritum
function genPraetOrder() {
  const z = rnd(Z3), r = z3(z), de = r.praet, toks = de.replace(/\.$/, " .").split(" "); const last = toks.pop(); toks[toks.length - 1] += last;
  const sentence = toks.join(" "); let sh = shuffle(toks); for (let n = 0; n < 6 && sh.join(" ") === sentence; n++) sh = shuffle(toks);
  return { kind: "order", task: "Подреди изречението (Präteritum)", prompt: `<div class="meta" style="font-size:16px">${esc(z[5])}</div>`, toks, sh, answer: sentence, say: de, full: de, bg: z[5], showAnat: true,
    explain: `Глаголът в минало (<b>${esc(r.tv)}</b>) е на 2-ро място.${r.sep ? ` Представката <b>${esc(r.sep)}</b> отива в края — като в Präsens.` : ""} ${praetWhy(z[2])}` };
}
// 9) свържи инфинитив ↔ Präteritum
function genPraetMatch() {
  const ks = shuffle(Object.keys(V3)).slice(0, 5);
  return { kind: "match", task: "Свържи: инфинитив ↔ Präteritum", pairs: ks.map((k) => [k, V3[k][0]]), answer: ks.map((k) => `${k} → ${V3[k][0]}`).join(" · "), explain: ks.map((k) => `${esc(k)} – <b>${esc(V3[k][0])}</b> – ${V3[k][1] === "h" ? "hat" : "ist"} ${esc(V3[k][2])}`).join("<br>") };
}
// 10) компютър: кой глагол върви с това?
const COMP = [["den Computer", "компютъра", ["einschalten", "ausschalten"]], ["den Text", "текста", ["speichern", "kopieren", "ausschneiden", "einfügen", "löschen", "ausdrucken", "schreiben"]],
  ["eine E-Mail", "имейл", ["schreiben", "senden", "weiterleiten", "erhalten", "löschen", "ausdrucken"]], ["den Drucker", "принтера", ["einschalten", "ausschalten", "anschließen"]], ["die Daten", "данните", ["speichern", "löschen", "kopieren"]],
  ["das Kabel", "кабела", ["anschließen"]]];
const CVERB = ["speichern", "kopieren", "einschalten", "löschen", "ausdrucken", "ausschneiden", "weiterleiten", "einfügen", "senden", "ausschalten", "schreiben", "erhalten", "anschließen"];
function genComp() {
  const [o, obg, ok] = rnd(COMP), v = rnd(ok), wrong = shuffle(CVERB.filter((x) => !ok.includes(x))).slice(0, 3), modal = rnd([["Man muss", "Трябва да"], ["Soll ich", "Да"], ["Bitte", ""]]);
  const vit = ITEMS.find((x) => x.type === "verb" && x.de === v), full = modal[0] === "Bitte" ? `Bitte ${v} Sie ${o}!`.replace(/^Bitte (\w+) Sie/, (m, w) => m) : `${modal[0]} ${o} ${v}${modal[0] === "Soll ich" ? "?" : "."}`;
  const de = modal[0] === "Bitte" ? (() => { const [pv, pp] = vit.forms[5].split(" "); return `Bitte ${pv} Sie ${o}${pp ? " " + pp : ""}!`; })() : full;
  return { kind: "mc", task: `Кое върви с <b>${esc(o)}</b>?`, prompt: `<div class="exs">${esc(o)} ___</div>`, options: shuffle([v, ...wrong]), answer: v, item: vit, say: de, full: de, keys: true,
    explain: `<b>${esc(o)} ${esc(v)}</b> = ${esc(vit ? vit.bg : "")} ${esc(obg)}. С <b>${esc(o)}</b> вървят: ${ok.map(esc).join(", ")}.<br>В изречение: <i>${esc(de)}</i>${/^Bitte/.test(de) && /\s(ein|aus|an|weiter)!$/.test(de) ? " — разделим глагол: представката в края." : ""}` };
}
// 11) какво се обърка? (A23) — Perfekt с ihn/sie/es
const FAIL = [["Der Text ist weg.", "speichern", "ihn", "Текстът изчезна."], ["Die E-Mail ist nicht angekommen.", "senden", "sie", "Имейлът не пристигна."], ["Der Computer geht nicht.", "einschalten", "ihn", "Компютърът не работи."],
  ["Ich kann den Text nicht drucken.", "anschließen", "den Drucker", "Не мога да разпечатам текста."], ["Die Daten sind immer noch da.", "löschen", "sie", "Данните още са там."], ["Paul hat die Information nicht bekommen.", "weiterleiten", "sie", "Паул не получи информацията."],
  ["Der Drucker ist noch an.", "ausschalten", "ihn", "Принтерът още е включен."], ["Das Dokument ist nicht im Text.", "einfügen", "es", "Документът не е в текста."], ["Frau Klein hat kein Papier.", "ausdrucken", "den Brief", "Госпожа Клайн няма лист."]];
const FAILS = [["Du", 1], ["Martin", 2], ["Vera", 2], ["Ihr", 4], ["Wir", 3], ["Frau Klein", 2]];
function genFail() {
  const [s1, v, o, bg] = rnd(FAIL), [su, i] = rnd(FAILS), part = V3[v][2], de = `${s1} ${su} ${AUXF.h[i]} ${o} nicht ${part}.`;
  const wrong = shuffle(CVERB.filter((x) => x !== v && V3[x]).map((x) => V3[x][2])).slice(0, 3);
  return { kind: "mc", task: "Какво се обърка? Кой глагол пасва?", prompt: `<div class="exs">${esc(s1)} ${esc(su)} ${AUXF.h[i]} ${esc(o)} nicht ___.</div><div class="meta">${esc(bg)}</div>`, options: shuffle([part, ...wrong]), answer: part, say: de, full: de, keys: true,
    explain: `${esc(v)} → <b>${esc(part)}</b> (${esc(V3[v][3])}). Perfekt с <b>haben</b>; Partizip II: ${PERF_RULE[PERF[part][2]]}.${/^(ihn|sie|es)$/.test(o) ? ` <b>${o}</b> замества ${o === "ihn" ? "der-дума (Akkusativ)" : o === "es" ? "das-дума" : "die-дума"} от първото изречение.` : ""}` };
}
// 12) tun
const TUN = [["Was ___ du heute?", 1, "pres", "Какво правиш днес?"], ["Ich ___ das gern.", 0, "pres", "Правя го с удоволствие."], ["Es ___ mir leid.", 2, "pres", "Съжалявам."], ["Was ___ ihr am Wochenende?", 4, "pres", "Какво правите през уикенда?"],
  ["Wir ___ nichts.", 3, "pres", "Не правим нищо."], ["Die Kinder ___ ihre Hausaufgaben.", 5, "pres", "Децата си пишат домашните."], ["Gestern ___ ich nichts.", 0, "praet", "Вчера не направих нищо."], ["Was ___ er gestern?", 2, "praet", "Какво направи той вчера?"],
  ["Das ___ mir leid, sagte sie.", 2, "praet", "„Съжалявах“, каза тя."], ["Was ___ ihr gestern?", 4, "praet", "Какво правихте вчера?"]];
function genTun() {
  const [s, i, t, bg] = rnd(TUN), ans = t === "pres" ? presF("tun", i) : praetF("tun", i), full = s.replace("___", ans);
  const opts = new Set([ans, presF("tun", (i + 1) % 6), presF("tun", (i + 3) % 6), praetF("tun", (i + 2) % 6), "tuen"]); opts.delete(undefined);
  return { kind: "mc", task: "tun: коя форма?", prompt: `<div class="exs">${esc(s)}</div>`, options: shuffle([ans, ...[...opts].filter((x) => x !== ans).slice(0, 3)]), answer: ans, say: full, full, bg, keys: true,
    explain: `tun (правя): ich tue, du tust, er tut, wir tun, ihr tut, sie tun — wir/sie само <b>-n</b>. Минало: <b>tat</b> (ich tat, du tatest, er tat, wir taten). Perfekt: hat getan.${t === "praet" ? " Тук е минало (gestern) → Präteritum." : ""}` };
}
// 13) текстове с банка думи
const BANK15 = [
  { title: "Лош ден (Präteritum)", parts: ["Gestern {war} ein schrecklicher Tag.", "Ich {stand} zu spät {auf} und {hatte} keine Zeit für das Frühstück.", "Dann {fuhr} ich zum Flughafen, aber ich {hatte} kein Benzin.", "Ich {lief} zur Tankstelle und {kaufte} Benzin.", "Ich {kam} zu spät {an}, mein Kollege {war} schon weg.", "Am Abend {aß} ich nichts und {ging} früh ins Bett."] },
  { title: "Какво направи вчера? (Perfekt)", parts: ["Gestern {bin} ich um sieben Uhr {aufgestanden}.", "Ich {habe} schnell {gefrühstückt}.", "Dann bin ich mit dem Bus zur Arbeit {gefahren}.", "Ich habe viele E-Mails {geschrieben} und Frau Kümmel {angerufen}.", "Am Abend {habe} ich Spaghetti {gekocht} und {ferngesehen}."] },
  { title: "На компютъра (Präsens)", parts: ["Zuerst {schalte} ich den Computer {ein}.", "Ich {schreibe} einen Text und {speichere} ihn.", "Dann {drucke} ich den Text {aus}.", "Die E-Mail von Frau Klein {leite} ich an Paul {weiter}.", "Am Abend {schalte} ich den Computer {aus}."] },
  { title: "Какво се обърка? (Perfekt)", parts: ["Die E-Mail ist nicht angekommen. Du hast sie nicht {gesendet}.", "Der Drucker druckt nicht. Ich habe ihn nicht {angeschlossen}.", "Der Text ist weg. Er hat ihn nicht {gespeichert}.", "Der Computer geht nicht. Wir haben ihn nicht {eingeschaltet}.", "Die Daten sind noch da. Sie hat sie nicht {gelöscht}."] },
  { title: "Едно и също в три времена", parts: ["Heute {gehe} ich einkaufen.", "Gestern {ging} ich einkaufen.", "Gestern {bin} ich einkaufen {gegangen}.", "Vorher {hatte} ich {gefrühstückt}."] },
  { title: "Бях на летището (war / hatte)", parts: ["Wie {war} dein Tag?", "Furchtbar! Ich {war} den ganzen Tag auf dem Flughafen.", "Das Flugzeug {hatte} drei Stunden Verspätung.", "Ich {hatte} keinen Hunger, aber viel Arbeit.", "Du Armer! {Hattest} du auch keine Zeit für mich?"] },
];
let bank15 = 0;
function genBank15() {
  const t = BANK15[bank15++ % BANK15.length], blanks = [], sentences = [];
  t.parts.forEach((p) => { sentences.push(p.replace(/[{}]/g, "")); (p.match(/\{([^}]+)\}/g) || []).forEach((m) => blanks.push(m.slice(1, -1))); });
  return { kind: "bank", task: `Попълни текста: <b>${esc(t.title)}</b>`, parts: t.parts, blanks, bank: shuffle(blanks), sentences, answer: blanks.join(" · "), say: sentences.join(" ").length <= 200 ? sentences.join(" ") : undefined,
    explain: "Präsens = един глагол сега · Präteritum = един глагол в минала форма (war, ging, kaufte) · Perfekt = haben/sein + Partizip II в края. Цъкни дума в текста за „Защо?“." };
}
// 14) коя е грешката? (миксирани времена)
function genZeitFehler() {
  const z = rnd(Z3), r = z3(z), [, i, inf] = z, other = V3[inf][1] === "h" ? "s" : "h";
  const bads = [[r.perf.replace(new RegExp(`(^|\\s)${r.aux}(\\s)`), `$1${AUXF[other][i]}$2`), `Помощният глагол е грешен: ${PERF_AUX[V3[inf][1]]} → <b>${esc(r.aux)}</b>.`],
    [r.praet.replace(r.tv, praetF(inf, (i + 1) % 6).split(" ")[0]), `Грешно лице: за <b>${PERS[i]}</b> е <b>${esc(r.tv)}</b>.`]];
  if (r.sep) bads.push([join3([z[0], r.tv, r.sep, z[3]]) + ".", `Представката <b>${esc(r.sep)}</b> отива в <b>края</b>, не до глагола.`]);
  if (z[3]) bads.push([join3([z[0], r.aux, r.part, z[3]]) + ".", `Partizip II <b>${esc(r.part)}</b> отива в <b>самия край</b>.`]);
  const [bad, why] = rnd(bads), good = rnd([r.pres, r.praet, r.perf].filter((x) => x !== bad));
  const opts = shuffle([bad, good, ...shuffle([r.pres, r.praet, r.perf].filter((x) => x !== bad && x !== good)).slice(0, 1)]);
  return { kind: "mc", task: "Кое изречение е ГРЕШНО?", prompt: `<div class="meta">${esc(z[4])} / ${esc(z[5])}</div>`, options: opts, answer: bad, say: r.perf, full: r.perf, bg: z[5], explain: `${why}<br>Правилно: ${esc(r.pres)} · ${esc(r.praet)} · ${esc(r.perf)}` };
}
EX_TYPES.push(
  { k: "zeitwas", skill: "Глаголи и словоред", ic: "🕰️", t: "Кое време е? Präsens / Präteritum / Perfekt", d: "Ich ging einkaufen. → Präteritum", gen: genZeitWas },
  { k: "praet", skill: "Глаголи и словоред", ic: "⏪", t: "Präteritum: ging, las, kaufte", d: "Martin ___ um sieben Uhr auf. → stand", gen: genPraet },
  { k: "praetkonj", skill: "Глаголи и словоред", ic: "👥", t: "Präteritum по лица", d: "du ___ (fahren) → fuhrst", gen: genPraetKonj },
  { k: "stamm", skill: "Глаголи и словоред", ic: "📏", t: "Трите форми: gehen – ging – ist gegangen", d: "lesen – ___ – hat gelesen", gen: genStamm },
  { k: "zeitum", skill: "Глаголи и словоред", ic: "🔄", t: "Сегашно → минало", d: "Ich kaufe Brot. → Ich habe Brot gekauft.", gen: genZeitUm },
  { k: "signal", skill: "Глаголи и словоред", ic: "🚦", t: "Gestern / Jetzt: сегашно или минало?", d: "Gestern ___ ich lange. → arbeitete", gen: genSignal },
  { k: "perftype", skill: "Глаголи и словоред", ic: "⌨️", t: "Напиши Perfekt: hat … gemacht", d: "Ich ___ den Text ___. → habe gespeichert", gen: genPerfType },
  { k: "praetorder", skill: "Глаголи и словоред", ic: "🧱", t: "Подреди изречение в Präteritum", d: "stand · Martin · auf · um sieben Uhr", gen: genPraetOrder },
  { k: "praetmatch", skill: "Глаголи и словоред", ic: "🔗", t: "Свържи: gehen ↔ ging", d: "5 двойки", gen: genPraetMatch },
  { k: "zeitfehler", skill: "Глаголи и словоред", ic: "🔍", t: "Намери грешното изречение (времена)", d: "Ich habe gefahren? ✗", gen: genZeitFehler },
  { k: "comp", skill: "Думи", ic: "💻", t: "На компютъра: den Text speichern", d: "den Drucker ___ → anschließen", gen: genComp },
  { k: "fail", skill: "Глаголи и словоред", ic: "😩", t: "Какво се обърка? (A23)", d: "Der Text ist weg. Du hast ihn nicht ___.", gen: genFail },
  { k: "tun", skill: "Глаголи и словоред", ic: "🛠️", t: "tun: ich tue, du tust… tat", d: "Es ___ mir leid. → tut", gen: genTun },
  { k: "bank15", skill: "Четене", ic: "📝", t: "Текстове: лош ден, компютър, трите времена", d: "попълни с банка думи", gen: genBank15 },
);
// Perfekt-изреченията от урок 15 — и за старите Perfekt-упражнения
Z3.forEach((z) => { const r = z3(z); if (PERF[r.part]) PERF_S.push([r.perf, z[5]]); });
// Präteritum форма → [инфинитив, лице] (за „Защо?“)
const PRAETF = {};
Object.keys(V3).forEach((inf) => PERS.forEach((p, i) => { const f = praetF(inf, i).split(" ")[0].toLowerCase(), L = (PRAETF[f] = PRAETF[f] || []);
  let e = L.find((x) => x.inf === inf); if (!e) L.push((e = { inf, sep: V3[inf][0].split(" ")[1], p: [] })); if (!e.p.includes(p)) e.p.push(p); }));
function ex15Texts() {
  const out = [];
  Z3.forEach((z) => { const r = z3(z); out.push(r.pres, r.praet, r.perf); SIG.forEach(([s]) => { const q = z3(z, s); out.push(q.pres, q.praet); }); });
  PQP.forEach(([de]) => out.push(de)); BANK15.forEach((t) => { const ss = t.parts.map((p) => p.replace(/[{}]/g, "")); out.push(...ss); if (ss.join(" ").length <= 200) out.push(ss.join(" ")); });
  Object.keys(V3).forEach((k) => out.push(`${k} – ${V3[k][0]} – ${V3[k][1] === "h" ? "hat" : "ist"} ${V3[k][2]}`));
  FAIL.forEach(([s1, v, o]) => FAILS.forEach(([su, i]) => out.push(`${s1} ${su} ${AUXF.h[i]} ${o} nicht ${V3[v][2]}.`)));
  TUN.forEach(([s, i, t]) => out.push(s.replace("___", t === "pres" ? presF("tun", i) : praetF("tun", i))));
  return out;
}
