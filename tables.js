// ───────── TABELLEN: всички таблици за A1–A2, по категории ─────────
// Всяка таблица: {cat, id, lvl: "A1"|"A2", t: заглавие, why: кога/защо, html: таблица, tip: капан}. Немските клетки се чуват с цъкане.
const e_ = (x) => `<b class="m-end">${x}</b>`, g_ = (x) => `<b class="m-ge">${x}</b>`, p_ = (x) => `<b class="m-pre">${x}</b>`, v_ = (x) => `<b class="m-vow">${x}</b>`;
const tb = (head, rows, cls = "") => `<table class="g tbx ${cls}"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<td class="rh">${c}</td>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</table>`;
const P6 = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
// спрежение: [инфинитив, [6 форми с маркировка]]
const conjT = (cols) => tb(["", ...cols.map((c) => c[0])], P6.map((p, i) => [p, ...cols.map((c) => c[1][i])]));
const end6 = (st, ends) => ends.map((x) => st + e_(x));
const CAT = [["artikel", "Членове и съществителни", "der"], ["pron", "Местоимения", "ich"], ["adj", "Прилагателни", "gut"], ["verb", "Глаголи: сегашно", "⚙"], ["vergangen", "Глаголи: минало", "⏮"],
  ["modi", "Модални, повелително, бъдеще, Konjunktiv", "≈"], ["praep", "Предлози", "→"], ["satz", "Словоред и изречения", "¶"], ["zeit", "Числа, дати, час", "#"], ["wort", "Словообразуване и род", "-ung"]];
const TABLES = [
// ═════ ЧЛЕНОВЕ ═════
{ cat: "artikel", id: "art-def", lvl: "A1", t: "Определителен член по падежи (der, die, das)",
  why: "Членът показва <b>рода</b> и <b>падежа</b>. Nominativ = кой/какво? (подлог) · Akkusativ = кого/какво? (пряко допълнение) · Dativ = на кого? и след mit, bei, zu… · Genitiv = чий? (A2, в говора рядко).",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nominativ", "de" + e_("r") + " Mann", "di" + e_("e") + " Frau", "da" + e_("s") + " Kind", "di" + e_("e") + " Kinder"], ["Akkusativ", "de" + e_("n") + " Mann", "di" + e_("e") + " Frau", "da" + e_("s") + " Kind", "di" + e_("e") + " Kinder"],
    ["Dativ", "de" + e_("m") + " Mann", "de" + e_("r") + " Frau", "de" + e_("m") + " Kind", "de" + e_("n") + " Kinder" + e_("n")], ["Genitiv (A2)", "de" + e_("s") + " Mann" + e_("es"), "de" + e_("r") + " Frau", "de" + e_("s") + " Kind" + e_("es"), "de" + e_("r") + " Kinder"]]),
  tip: "Само <b>мъжкият род</b> се променя в Akkusativ (der → den). В Dativ мн.ч. съществителното получава <b>-n</b>: mit den Kinder<b>n</b>." },
{ cat: "artikel", id: "art-indef", lvl: "A1", t: "Неопределителен член и kein",
  why: "ein = един/някакъв (неопределено, ново нещо) · kein = никакъв (отрицание на ein). kein има същите окончания като ein, но има и мн.ч.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nominativ", "ein · kein", "ein" + e_("e") + " · kein" + e_("e"), "ein · kein", "— · kein" + e_("e")], ["Akkusativ", "ein" + e_("en") + " · kein" + e_("en"), "ein" + e_("e") + " · kein" + e_("e"), "ein · kein", "— · kein" + e_("e")],
    ["Dativ", "ein" + e_("em") + " · kein" + e_("em"), "ein" + e_("er") + " · kein" + e_("er"), "ein" + e_("em") + " · kein" + e_("em"), "— · kein" + e_("en")], ["Genitiv (A2)", "ein" + e_("es") + " · kein" + e_("es"), "ein" + e_("er") + " · kein" + e_("er"), "ein" + e_("es") + " · kein" + e_("es"), "— · kein" + e_("er")]]),
  tip: "nicht или kein? Пред съществително с ein или без член → <b>kein</b> (Ich habe <b>kein</b> Auto). Всичко друго → <b>nicht</b> (Ich komme <b>nicht</b>)." },
{ cat: "artikel", id: "art-dies", lvl: "A2", t: "dieser, jeder, welcher (като der)",
  why: "Тези думи имат окончанията на определителния член: <b>der → dies<u>er</u></b>, <b>die → dies<u>e</u></b>, <b>das → dies<u>es</u></b>.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nominativ", "dies" + e_("er"), "dies" + e_("e"), "dies" + e_("es"), "dies" + e_("e")], ["Akkusativ", "dies" + e_("en"), "dies" + e_("e"), "dies" + e_("es"), "dies" + e_("e")], ["Dativ", "dies" + e_("em"), "dies" + e_("er"), "dies" + e_("em"), "dies" + e_("en")], ["Genitiv", "dies" + e_("es"), "dies" + e_("er"), "dies" + e_("es"), "dies" + e_("er")]]),
  tip: "Същото: jed<b>er</b> (всеки, само ед.ч.), welch<b>er</b>? (кой?): Welch<b>es</b> Datum haben wir heute?" },
{ cat: "artikel", id: "plural", lvl: "A1", t: "Множествено число: 7 типа",
  why: "Мн.ч. е непредвидимо — учи го заедно с думата. Но има чести модели по род и окончание. Членът в мн.ч. е винаги <b>die</b>.",
  html: tb(["тип", "пример", "кога най-често"], [["-e", "der Tisch → die Tisch" + e_("e"), "мъжки и среден, едносрични"], ["¨-e", "der Stuhl → die St" + v_("ü") + "hl" + e_("e"), "мъжки, едносрични"], ["-er", "das Kind → die Kind" + e_("er"), "среден род"], ["¨-er", "das Buch → die B" + v_("ü") + "ch" + e_("er"), "среден род, едносрични"],
    ["-(e)n", "die Frau → die Frau" + e_("en") + " · die Lampe → die Lampe" + e_("n"), "почти всички женски (-e, -ung, -heit, -keit, -ion)"], ["-s", "das Auto → die Auto" + e_("s"), "чуждици, думи на -a, -o, -i"], ["— / ¨", "der Lehrer → die Lehrer · die Mutter → die M" + v_("ü") + "tter", "мъжки и среден на -er, -el, -en; -chen"]]),
  tip: "Думите на -in правят <b>-nen</b>: die Lehrerin → die Lehrerin<b>nen</b>." },
{ cat: "artikel", id: "ndekl", lvl: "A2", t: "n-деклинация (der Junge → den Junge-n)",
  why: "Някои мъжки съществителни получават <b>-n/-en</b> във всички падежи освен Nominativ. Това са главно мъжки на -e (хора/животни) и някои чуждици.",
  html: tb(["", "der Junge", "der Kollege", "der Student", "der Herr"], [["Nom.", "der Junge", "der Kollege", "der Student", "der Herr"], ["Akk.", "den Junge" + e_("n"), "den Kollege" + e_("n"), "den Student" + e_("en"), "den Herr" + e_("n")], ["Dat.", "dem Junge" + e_("n"), "dem Kollege" + e_("n"), "dem Student" + e_("en"), "dem Herr" + e_("n")], ["Gen.", "des Junge" + e_("n"), "des Kollege" + e_("n"), "des Student" + e_("en"), "des Herr" + e_("n")]]),
  tip: "Затова в писмо: Sehr geehrter <b>Herr</b> Müller, но: Ich kenne <b>Herrn</b> Müller." },
// ═════ МЕСТОИМЕНИЯ ═════
{ cat: "pron", id: "perspron", lvl: "A1", t: "Лични местоимения по падежи",
  why: "Nominativ — кой върши действието · Akkusativ — кого? (sehen, besuchen, anrufen, für, ohne) · Dativ — на кого? (helfen, danken, gefallen, gehören, mit, bei, zu).",
  html: tb(["Nominativ", "Akkusativ", "Dativ", "български"], [["ich", "mi" + e_("ch"), "mi" + e_("r"), "аз · ме · ми"], ["du", "di" + e_("ch"), "di" + e_("r"), "ти · те · ти"], ["er", "ih" + e_("n"), "ih" + e_("m"), "той · го · му"], ["sie", "sie", "ih" + e_("r"), "тя · я · ѝ"], ["es", "es", "ih" + e_("m"), "то · го · му"],
    ["wir", "uns", "uns", "ние · ни · ни"], ["ihr", "euch", "euch", "вие · ви · ви"], ["sie", "sie", "ihn" + e_("en"), "те · ги · им"], ["Sie", "Sie", "Ihn" + e_("en"), "Вие · Ви · Ви"]]),
  tip: "Трик: <b>-ch</b> = Akkusativ (mich, dich), <b>-r</b> = Dativ (mir, dir). Капан: <i>Ich rufe <b>dich</b> an</i> (не dir!), но <i>Ich helfe <b>dir</b></i>." },
{ cat: "pron", id: "poss", lvl: "A1", t: "Притежателни: mein, dein, sein, ihr…",
  why: "Първо избираш <b>чий</b> е (mein, dein, sein…), после окончанието според <b>рода и падежа на нещото</b> — окончанията са като на ein/kein.",
  html: tb(["лице", "притежателно", "пример"], [["ich", "mein", "mein Vater, mein" + e_("e") + " Mutter"], ["du", "dein", "dein Auto"], ["er / es", "sein", "sein Hund"], ["sie (тя)", "ihr", "ihr Mann"], ["wir", "unser", "unser" + e_("e") + " Wohnung"], ["ihr", "euer", "eu" + e_("re") + " Kinder (e изпада)"], ["sie (те)", "ihr", "ihr Haus"], ["Sie", "Ihr", "Ihr Name"]]) +
    tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nominativ", "mein", "mein" + e_("e"), "mein", "mein" + e_("e")], ["Akkusativ", "mein" + e_("en"), "mein" + e_("e"), "mein", "mein" + e_("e")], ["Dativ", "mein" + e_("em"), "mein" + e_("er"), "mein" + e_("em"), "mein" + e_("en")], ["Genitiv", "mein" + e_("es"), "mein" + e_("er"), "mein" + e_("es"), "mein" + e_("er")]]),
  tip: "<b>ihr</b> = нейният и техният; <b>Ihr</b> (с главна) = Вашият. Родът на <b>притежателя</b> избира думата (sein/ihr), родът на <b>нещото</b> — окончанието: <i>Sie liebt ihr<b>en</b> Hund</i>." },
{ cat: "pron", id: "refl", lvl: "A2", t: "Възвратни местоимения (sich)",
  why: "Когато действието се връща към подлога (мия се, радвам се). Повечето възвратни глаголи искат Akkusativ; с допълнение (sich die Hände waschen) — Dativ.",
  html: tb(["", "Akkusativ", "Dativ", "пример"], [["ich", "mich", "mir", "Ich freue <b>mich</b>. · Ich wasche <b>mir</b> die Hände."], ["du", "dich", "dir", "Du setzt <b>dich</b>."], ["er/sie/es", e_("sich"), e_("sich"), "Er interessiert <b>sich</b> für Sport."], ["wir", "uns", "uns", "Wir treffen <b>uns</b>."], ["ihr", "euch", "euch", "Ihr beeilt <b>euch</b>."], ["sie/Sie", e_("sich"), e_("sich"), "Sie ziehen <b>sich</b> an."]]),
  tip: "<b>sich</b> е само за 3-то лице и Sie — за ich/du/wir/ihr се ползват обикновените mich, dich, uns, euch." },
{ cat: "pron", id: "fragew", lvl: "A1", t: "Въпросителни думи (W-Fragen)",
  why: "Въпросителната дума е на <b>1-во</b> място, глаголът на <b>2-ро</b>: <i>Wann kommst du?</i>",
  html: tb(["дума", "значение", "пример"], [["wer? · wen? · wem? · wessen?", "кой? · кого? · на кого? · чий?", "Wer kommt? Wen siehst du? Wem hilfst du?"], ["was?", "какво?", "Was machst du?"], ["wo? · wohin? · woher?", "къде? · накъде? · откъде?", "Wo wohnst du? Wohin fährst du? Woher kommst du?"], ["wann?", "кога?", "Wann beginnt der Kurs?"],
    ["wie? · wie lange? · wie oft? · wie viel(e)?", "как? · колко време? · колко често? · колко?", "Wie lange dauert das? Wie viele Kinder hast du?"], ["warum?", "защо?", "Warum lernst du Deutsch? – Weil …"], ["welcher/welche/welches?", "кой (от няколко)?", "Welches Datum haben wir heute?"], ["was für ein?", "какъв (вид)?", "Was für ein Auto hast du?"]]),
  tip: "<b>wo</b> = къде (Dativ: Ich bin <b>im</b> Kino) · <b>wohin</b> = накъде (Akkusativ: Ich gehe <b>ins</b> Kino)." },
{ cat: "pron", id: "relativ", lvl: "A2", t: "Относителни местоимения (der, die, das — „който“)",
  why: "Въвеждат подчинено изречение „който/която/което“. Родът и числото — от думата, за която се отнасят; падежът — от ролята в подчиненото изречение. Глаголът — в края.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nominativ", "der", "die", "das", "die"], ["Akkusativ", e_("den"), "die", "das", "die"], ["Dativ", e_("dem"), e_("der"), e_("dem"), e_("denen")], ["Genitiv", e_("dessen"), e_("deren"), e_("dessen"), e_("deren")]]),
  tip: "<i>Der Mann, <b>der</b> dort steht, ist mein Chef.</i> (той стои → Nom.) · <i>Der Mann, <b>den</b> ich kenne, …</i> (кого познавам → Akk.) · Различно от члена само в Dativ мн.ч. (<b>denen</b>) и Genitiv." },
// ═════ ПРИЛАГАТЕЛНИ ═════
{ cat: "adj", id: "adj-def", lvl: "A2", t: "Прилагателни след der/die/das (слабо склонение)",
  why: "Членът вече показва падежа, затова прилагателното има само <b>-e</b> или <b>-en</b>. Правило: 5 пъти -e (Nom. ед.ч. + Akk. женски/среден), навсякъде другаде -en.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nom.", "der gut" + e_("e") + " Wein", "die gut" + e_("e") + " Milch", "das gut" + e_("e") + " Brot", "die gut" + e_("en") + " Äpfel"], ["Akk.", "den gut" + e_("en") + " Wein", "die gut" + e_("e") + " Milch", "das gut" + e_("e") + " Brot", "die gut" + e_("en") + " Äpfel"],
    ["Dat.", "dem gut" + e_("en") + " Wein", "der gut" + e_("en") + " Milch", "dem gut" + e_("en") + " Brot", "den gut" + e_("en") + " Äpfeln"], ["Gen.", "des gut" + e_("en") + " Weines", "der gut" + e_("en") + " Milch", "des gut" + e_("en") + " Brotes", "der gut" + e_("en") + " Äpfel"]]),
  tip: "Същите окончания след dieser, jeder, welcher и в мн.ч. след keine, meine: <i>meine gut<b>en</b> Freunde</i>." },
{ cat: "adj", id: "adj-indef", lvl: "A1", t: "Прилагателни след ein/kein/mein (смесено склонение)",
  why: "Където ein „не казва“ рода (мъжки и среден Nominativ, среден Akkusativ), прилагателното го казва: ein gut<b>er</b> Wein, ein gut<b>es</b> Brot. Иначе — като след der.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч. (keine)"], [["Nom.", "ein gut" + e_("er") + " Wein", "eine gut" + e_("e") + " Milch", "ein gut" + e_("es") + " Brot", "keine gut" + e_("en") + " Äpfel"], ["Akk.", "einen gut" + e_("en") + " Wein", "eine gut" + e_("e") + " Milch", "ein gut" + e_("es") + " Brot", "keine gut" + e_("en") + " Äpfel"],
    ["Dat.", "einem gut" + e_("en") + " Wein", "einer gut" + e_("en") + " Milch", "einem gut" + e_("en") + " Brot", "keinen gut" + e_("en") + " Äpfeln"], ["Gen.", "eines gut" + e_("en") + " Weines", "einer gut" + e_("en") + " Milch", "eines gut" + e_("en") + " Brotes", "keiner gut" + e_("en") + " Äpfel"]]),
  tip: "Ако прилагателното е след глагола (Der Wein ist <b>gut</b>), то <b>няма окончание</b>." },
{ cat: "adj", id: "adj-null", lvl: "A2", t: "Прилагателни без член (силно склонение)",
  why: "Няма член → прилагателното поема окончанието на члена: der → gut<b>er</b>, die → gut<b>e</b>, das → gut<b>es</b>, dem → gut<b>em</b>. Изключение: Genitiv мъжки/среден → -en.",
  html: tb(["", "мъжки", "женски", "среден", "мн.ч."], [["Nom.", "gut" + e_("er") + " Wein", "gut" + e_("e") + " Milch", "gut" + e_("es") + " Brot", "gut" + e_("e") + " Äpfel"], ["Akk.", "gut" + e_("en") + " Wein", "gut" + e_("e") + " Milch", "gut" + e_("es") + " Brot", "gut" + e_("e") + " Äpfel"],
    ["Dat.", "gut" + e_("em") + " Wein", "gut" + e_("er") + " Milch", "gut" + e_("em") + " Brot", "gut" + e_("en") + " Äpfeln"], ["Gen.", "gut" + e_("en") + " Weines", "gut" + e_("er") + " Milch", "gut" + e_("en") + " Brotes", "gut" + e_("er") + " Äpfel"]]),
  tip: "Често в менюта и обяви: <i>frisch<b>er</b> Fisch, kalt<b>es</b> Bier, mit frisch<b>em</b> Brot</i>." },
{ cat: "adj", id: "kompar", lvl: "A1", t: "Сравнение: groß – größer – am größten",
  why: "Сравнителна степен = <b>-er</b> (+ als): <i>Er ist größer <b>als</b> ich.</i> Превъзходна = <b>am …-sten</b> или <b>der/die/das …-ste</b>. Еднакво: <b>so … wie</b>.",
  html: tb(["", "основна", "сравнителна", "превъзходна"], [["правилни", "klein", "klein" + e_("er"), "am klein" + e_("sten")], ["с умлаут", "alt · groß · jung · kalt · warm", v_("ä") + "lt" + e_("er") + " · gr" + v_("ö") + "ß" + e_("er") + " · j" + v_("ü") + "ng" + e_("er"), "am " + v_("ä") + "lt" + e_("esten") + " · am gr" + v_("ö") + e_("ßten") + " · am j" + v_("ü") + "ng" + e_("sten")],
    ["на -t, -d, -s, -z", "alt · heiß · kurz", "älter · heißer · kürzer", "am ält" + e_("esten") + " · am heiß" + e_("esten") + " · am kürz" + e_("esten")], ["неправилни", "gut · viel · gern · bald · oft · hoch · nah", "besser · mehr · lieber · eher · häufiger (öfter) · höher · näher", "am besten · am meisten · am liebsten · am ehesten · am häufigsten (öftesten) · am höchsten · am nächsten"]]),
  tip: "<i>Ich trinke <b>gern</b> Tee, <b>lieber</b> Kaffee und <b>am liebsten</b> Wasser.</i>" },
{ cat: "adj", id: "steig", lvl: "A2", t: "Списък: dick – dicker – am dicksten (урок 30)",
  why: "Първо без умлаут, после с умлаут (къси думи с a, o, u), накрая неправилните.",
  html: tb(["основна", "по-", "най-", "значение"], [["dick", "dicker", "am dicksten", "дебел"],["schnell", "schneller", "am schnellsten", "бърз"],["gefährlich", "gefährlicher", "am gefährlichsten", "опасен"],["schwer", "schwerer", "am schwersten", "тежък"],["hell", "heller", "am hellsten", "светъл"],["billig", "billiger", "am billigsten", "евтин"],["schwierig", "schwieriger", "am schwierigsten", "труден"],["nett", "netter", "am nettesten", "мил"],["schlau", "schlauer", "am schlauesten", "хитър"],["modern", "moderner", "am modernsten", "модерен"],["reich", "reicher", "am reichsten", "богат"],["alt", "älter", "am ältesten", "стар"],["arm", "ärmer", "am ärmsten", "беден"],["hart", "härter", "am härtesten", "твърд"],["krank", "kränker", "am kränksten", "болен"],["lang", "länger", "am längsten", "дълъг"],["nah", "näher", "am nächsten", "близък"],["scharf", "schärfer", "am schärfsten", "лют; остър"],["stark", "stärker", "am stärksten", "силен"],["warm", "wärmer", "am wärmsten", "топъл"],["groß", "größer", "am größten", "голям"],["hoch", "höher", "am höchsten", "висок"],["dumm", "dümmer", "am dümmsten", "глупав"],["klug", "klüger", "am klügsten", "умен"],["kurz", "kürzer", "am kürzesten", "къс"],["gern", "lieber", "am liebsten", "с удоволствие"],["oft", "häufiger", "am häufigsten", "често"],["bald", "eher", "am ehesten", "скоро"],["viel", "mehr", "am meisten", "много"]]),
  tip: "Пред съществително: <i>das schönste Gebirge</i>. Без него: <i>am schönsten</i>." },
// ═════ ГЛАГОЛИ: СЕГАШНО ═════
{ cat: "verb", id: "praesens", lvl: "A1", t: "Präsens: правилни глаголи + особености",
  why: "Корен (инфинитив без -en) + окончание. Ако коренът свършва на <b>-t/-d</b> → вмъква се e (du arbeit<b>e</b>st). Ако свършва на <b>-s/-ß/-z</b> → du само <b>-t</b> (du heißt).",
  html: conjT([["machen", end6("mach", ["e", "st", "t", "en", "t", "en"])], ["arbeiten", end6("arbeit", ["e", "est", "et", "en", "et", "en"])], ["heißen", end6("heiß", ["e", "t", "t", "en", "t", "en"])], ["wandern", ["wand" + e_("re"), "wander" + e_("st"), "wander" + e_("t"), "wander" + e_("n"), "wander" + e_("t"), "wander" + e_("n")]]]),
  tip: "Окончанията: <b>-e, -st, -t, -en, -t, -en</b>. er и ihr имат еднакво окончание (-t), wir и sie — също (-en)." },
{ cat: "verb", id: "vokal", lvl: "A1", t: "Глаголи със смяна на гласната (du, er)",
  why: "Някои силни глаголи сменят гласната <b>само при du и er/sie/es</b>. ich, wir, ihr, sie остават като инфинитива.",
  html: conjT([["sprechen (e→i)", ["spreche", "spr" + v_("i") + "chst", "spr" + v_("i") + "cht", "sprechen", "sprecht", "sprechen"]], ["lesen (e→ie)", ["lese", "l" + v_("ie") + "st", "l" + v_("ie") + "st", "lesen", "lest", "lesen"]], ["fahren (a→ä)", ["fahre", "f" + v_("ä") + "hrst", "f" + v_("ä") + "hrt", "fahren", "fahrt", "fahren"]], ["laufen (au→äu)", ["laufe", "l" + v_("äu") + "fst", "l" + v_("äu") + "ft", "laufen", "lauft", "laufen"]]]) +
    tb(["смяна", "глаголи"], [["e → i", "essen (isst), geben, helfen, nehmen (nimmst!), sprechen, treffen (triffst), vergessen, sterben"], ["e → ie", "lesen, sehen, empfehlen (empfiehlst), stehlen"], ["a → ä", "fahren, schlafen, tragen, waschen, fallen, halten (hältst, hält), lassen"], ["au → äu", "laufen"]]),
  tip: "Повелителното при e→i/ie също сменя: <i>Sprich! Lies! Nimm! Iss!</i> (но a→ä не: <i>Fahr!</i>)." },
{ cat: "verb", id: "seinhaben", lvl: "A1", t: "sein, haben, werden — сегашно и минало",
  why: "Трите най-важни неправилни глагола: sein (съм), haben (имам), werden (ставам; за бъдеще и пасив). В говора минало на sein/haben е Präteritum: war, hatte.",
  html: conjT([["sein", ["bin", "bist", "ist", "sind", "seid", "sind"]], ["haben", ["habe", "hast", "hat", "haben", "habt", "haben"]], ["werden", ["werde", "wirst", "wird", "werden", "werdet", "werden"]], ["war (минало)", end6("war", ["", "st", "", "en", "t", "en"])], ["hatte (минало)", end6("hatte", ["", "st", "", "n", "t", "n"])], ["wurde (минало)", end6("wurde", ["", "st", "", "n", "t", "n"])]]),
  tip: "Perfekt: ist gewesen · hat gehabt · ist geworden — но в разговор почти винаги war / hatte." },
{ cat: "verb", id: "trennbar", lvl: "A1", t: "Разделими и неразделими представки",
  why: "Разделимите представки (ударени) отиват <b>в края</b> на изречението. Неразделимите (неударени) остават до глагола и нямат ge- в Perfekt.",
  html: tb(["", "представки", "Präsens", "Perfekt"], [["разделими", "ab, an, auf, aus, ein, mit, nach, vor, weg, zu, zurück, fern, vorbei, weiter", "Ich " + "stehe um 7 Uhr " + p_("auf") + ".", "Ich bin " + p_("auf") + g_("ge") + "standen."], ["неразделими", "be, emp, ent, er, ge, miss, ver, zer", "Ich " + "bezahle die Rechnung.", "Ich habe bezahl" + e_("t") + ". (без ge-)"], ["и двете (A2)", "über, unter, um, wieder, durch", "übersetzen (неразд.) · umziehen (разд.)", "hat übersetzt · ist " + p_("um") + g_("ge") + "zogen"]]) +
    tb(["", "Präsens", "с модален глагол", "Perfekt", "zu + инф."], [["aufstehen", "Er steht früh " + p_("auf") + ".", "Er muss früh " + p_("auf") + "stehen.", "Er ist früh " + p_("auf") + g_("ge") + "standen.", "früh " + p_("auf") + g_("zu") + "stehen"]]),
  tip: "Как да разбереш? Ударението: <b>AN</b>rufen (разделим), be<b>ZAH</b>len (неразделим)." },
{ cat: "verb", id: "reflverb", lvl: "A2", t: "Глаголи с предлог (warten auf, sich freuen über…)",
  why: "Много глаголи вървят с определен предлог и падеж — учи ги като едно цяло. Въпрос за неща: <b>wo(r) + предлог</b> (Worauf wartest du?), за хора: предлог + wen/wem (Auf wen wartest du?).",
  html: tb(["глагол", "падеж", "пример"], [["warten auf", "Akk", "Ich warte auf den Bus."], ["sich freuen auf (бъдеще)", "Akk", "Ich freue mich auf den Urlaub."], ["sich freuen über (сега/минало)", "Akk", "Ich freue mich über das Geschenk."], ["denken an", "Akk", "Ich denke an dich."], ["sich interessieren für", "Akk", "Er interessiert sich für Sport."],
    ["sich kümmern um", "Akk", "Sie kümmert sich um die Kinder."], ["sprechen über", "Akk", "Wir sprechen über das Problem."], ["fragen nach", "Dat", "Er fragt nach dem Weg."], ["telefonieren mit", "Dat", "Ich telefoniere mit meiner Mutter."], ["teilnehmen an", "Dat", "Ich nehme an dem Kurs teil."], ["Angst haben vor", "Dat", "Sie hat Angst vor dem Hund."], ["träumen von", "Dat", "Ich träume von einem Haus."]]),
  tip: "<i>Worauf wartest du? – Darauf, dass …</i> (wo/da + r + гласна: wo<b>r</b>auf, da<b>r</b>über)." },
// ═════ МИНАЛО ═════
{ cat: "vergangen", id: "zeiten3", lvl: "A1", t: "Трите времена: кога кое",
  why: "Präteritum и Perfekt означават <b>едно и също</b> минало. Разликата е стилова: говор → Perfekt, писмен разказ → Präteritum. sein, haben и модалните — и в говора Präteritum.",
  html: tb(["време", "строеж", "пример", "кога"], [["Präsens", "1 глагол", "Ich <b>gehe</b> einkaufen.", "сега, всеки ден, бъдеще"], ["Präteritum", "1 глагол в минала форма", "Ich <b>ging</b> einkaufen.", "книги, новини, разказ · war, hatte, musste"], ["Perfekt", "haben/sein + Partizip II", "Ich <b>bin</b> einkaufen <b>gegangen</b>.", "разговор"], ["Plusquamperfekt", "hatte/war + Partizip II", "Vorher <b>hatte</b> ich <b>gefrühstückt</b>.", "минало преди миналото"], ["Futur I", "werden + инфинитив", "Ich <b>werde</b> einkaufen <b>gehen</b>.", "бъдеще, предположение"]]) },
{ cat: "vergangen", id: "perfekt-t", lvl: "A1", t: "Perfekt: Partizip II по видове",
  why: "Partizip II никога не се променя. Пет случая — виж колоната „правило“.",
  html: tb(["вид", "правило", "примери"], [["слаб глагол", g_("ge") + " + корен + " + e_("t"), g_("ge") + "mach" + e_("t") + ", " + g_("ge") + "kauf" + e_("t") + ", " + g_("ge") + "wohn" + e_("t")], ["корен на -t/-d", g_("ge") + " + корен + " + e_("et"), g_("ge") + "arbeit" + e_("et") + ", " + g_("ge") + "land" + e_("et")], ["силен глагол", g_("ge") + " + (нова гласна) + " + e_("en"), g_("ge") + "schr" + v_("ie") + "b" + e_("en") + ", " + g_("ge") + "tr" + v_("u") + "nk" + e_("en") + ", " + g_("ge") + "fahr" + e_("en")],
    ["смесен глагол", g_("ge") + " + нов корен + " + e_("t"), g_("ge") + "br" + v_("ach") + e_("t") + ", " + g_("ge") + "d" + v_("ach") + e_("t") + ", " + g_("ge") + "k" + v_("a") + "nn" + e_("t") + ", " + g_("ge") + "r" + v_("a") + "nn" + e_("t")], ["разделим", "представка + " + g_("ge") + " + …", p_("ein") + g_("ge") + "kauf" + e_("t") + ", " + p_("an") + g_("ge") + "ruf" + e_("en")], ["неразделим / -ieren", "<b>без ge-</b>", "bezahl" + e_("t") + ", vereinbar" + e_("t") + ", studier" + e_("t") + ", verg" + v_("e") + "ss" + e_("en")]]),
  tip: "haben или sein? sein = движение от А до Б, промяна на състоянието, sein, bleiben. Всичко друго — haben." },
{ cat: "vergangen", id: "praet-t", lvl: "A2", t: "Präteritum: окончания",
  why: "Слабите глаголи вмъкват <b>-te-</b>; силните сменят гласната. ich и er са <b>еднакви</b> и без окончание.",
  html: conjT([["machen (слаб)", ["mach" + g_("te"), "mach" + g_("te") + e_("st"), "mach" + g_("te"), "mach" + g_("te") + e_("n"), "mach" + g_("te") + e_("t"), "mach" + g_("te") + e_("n")]], ["arbeiten", ["arbeit" + g_("ete"), "arbeit" + g_("ete") + e_("st"), "arbeit" + g_("ete"), "arbeit" + g_("ete") + e_("n"), "arbeit" + g_("ete") + e_("t"), "arbeit" + g_("ete") + e_("n")]], ["gehen (силен)", [v_("ging"), v_("ging") + e_("st"), v_("ging"), v_("ging") + e_("en"), v_("ging") + e_("t"), v_("ging") + e_("en")]], ["bringen (смесен)", ["br" + v_("ach") + g_("te"), "br" + v_("ach") + g_("te") + e_("st"), "br" + v_("ach") + g_("te"), "br" + v_("ach") + g_("te") + e_("n"), "br" + v_("ach") + g_("te") + e_("t"), "br" + v_("ach") + g_("te") + e_("n")]]]) },
{ cat: "vergangen", id: "unregel", lvl: "A1", t: "Неправилни глаголи A1–A2 (трите форми)",
  why: "Учи ги наизуст по три. <b>ist</b> = Perfekt със sein. Смесените (bringen, denken, kennen, nennen, rennen, wissen) имат -te и -t като слабите.",
  get html() { const L = [["beginnen", "begann", "hat begonnen"], ["bitten", "bat", "hat gebeten"], ["bleiben", "blieb", "ist geblieben"], ["bringen", "brachte", "hat gebracht"], ["denken", "dachte", "hat gedacht"], ["dürfen", "durfte", "hat gedurft"], ["empfehlen", "empfahl", "hat empfohlen"], ["essen", "aß", "hat gegessen"], ["fahren", "fuhr", "ist gefahren"], ["fallen", "fiel", "ist gefallen"],
    ["finden", "fand", "hat gefunden"], ["fliegen", "flog", "ist geflogen"], ["geben", "gab", "hat gegeben"], ["gefallen", "gefiel", "hat gefallen"], ["gehen", "ging", "ist gegangen"], ["gewinnen", "gewann", "hat gewonnen"], ["haben", "hatte", "hat gehabt"], ["halten", "hielt", "hat gehalten"], ["heißen", "hieß", "hat geheißen"], ["helfen", "half", "hat geholfen"],
    ["kennen", "kannte", "hat gekannt"], ["kommen", "kam", "ist gekommen"], ["können", "konnte", "hat gekonnt"], ["laufen", "lief", "ist gelaufen"], ["lesen", "las", "hat gelesen"], ["liegen", "lag", "hat gelegen"], ["mögen", "mochte", "hat gemocht"], ["müssen", "musste", "hat gemusst"], ["nehmen", "nahm", "hat genommen"], ["nennen", "nannte", "hat genannt"],
    ["rennen", "rannte", "ist gerannt"], ["rufen", "rief", "hat gerufen"], ["schlafen", "schlief", "hat geschlafen"], ["schließen", "schloss", "hat geschlossen"], ["schneiden", "schnitt", "hat geschnitten"], ["schreiben", "schrieb", "hat geschrieben"], ["schwimmen", "schwamm", "ist geschwommen"], ["sehen", "sah", "hat gesehen"], ["sein", "war", "ist gewesen"], ["senden", "sandte / sendete", "hat gesandt / gesendet"],
    ["singen", "sang", "hat gesungen"], ["sitzen", "saß", "hat gesessen"], ["sprechen", "sprach", "hat gesprochen"], ["stehen", "stand", "hat gestanden"], ["sterben", "starb", "ist gestorben"], ["tragen", "trug", "hat getragen"], ["treffen", "traf", "hat getroffen"], ["trinken", "trank", "hat getrunken"], ["tun", "tat", "hat getan"], ["vergessen", "vergaß", "hat vergessen"],
    ["verlieren", "verlor", "hat verloren"], ["verstehen", "verstand", "hat verstanden"], ["waschen", "wusch", "hat gewaschen"], ["werden", "wurde", "ist geworden"], ["wissen", "wusste", "hat gewusst"], ["ziehen", "zog", "hat gezogen"]];
    return tb(["инфинитив", "Präteritum", "Perfekt"], L.map(([a, b, c]) => [a, b, c.replace(/^ist/, "<b class='bad'>ist</b>")]), "long"); } },
// ═════ МОДАЛНИ И ДР. ═════
{ cat: "modi", id: "modal", lvl: "A1", t: "Модални глаголи",
  why: "Модалният глагол е спрегнат на 2-ро място, вторият глагол — <b>инфинитив в края</b>. ich и er са еднакви и <b>без -t</b>. Гласната се сменя в ед.ч.",
  html: conjT([["können", ["kann", "kannst", "kann", "können", "könnt", "können"]], ["müssen", ["muss", "musst", "muss", "müssen", "müsst", "müssen"]], ["dürfen", ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"]], ["wollen", ["will", "willst", "will", "wollen", "wollt", "wollen"]], ["sollen", ["soll", "sollst", "soll", "sollen", "sollt", "sollen"]], ["mögen", ["mag", "magst", "mag", "mögen", "mögt", "mögen"]], ["möchten", ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"]]]) +
    tb(["глагол", "значение", "пример", "Präteritum"], [["können", "мога, умея", "Ich kann schwimmen.", "konnte"], ["müssen", "трябва (необходимо)", "Ich muss arbeiten.", "musste"], ["dürfen", "може (позволено)", "Darf ich rauchen?", "durfte"], ["wollen", "искам (твърдо)", "Ich will Arzt werden.", "wollte"], ["sollen", "трябва (някой казва)", "Der Arzt sagt, ich soll …", "sollte"], ["mögen / möchten", "харесвам / бих искал", "Ich möchte einen Kaffee.", "mochte / wollte"]]),
  tip: "<b>nicht müssen</b> = не е нужно (Du musst nicht kommen) · <b>nicht dürfen</b> = забранено (Du darfst nicht rauchen)." },
{ cat: "modi", id: "imperativ", lvl: "A1", t: "Повелително наклонение (Imperativ)",
  why: "du-форма: du-формата без du и без -st (du kommst → Komm!). ihr-форма = ihr kommt → Kommt! Sie-форма: Kommen Sie!",
  html: tb(["", "du", "ihr", "Sie"], [["kommen", "Komm!", "Kommt!", "Kommen Sie!"], ["geben (e→i)", "G" + v_("i") + "b!", "Gebt!", "Geben Sie!"], ["schneiden (-d)", "Schneid" + e_("e") + "!", "Schneidet!", "Schneiden Sie!"], ["stehen bleiben", "Bleib " + p_("stehen") + "!", "Bleibt " + p_("stehen") + "!", "Bleiben Sie " + p_("stehen") + "!"], ["arbeiten", "Arbeit" + e_("e") + "!", "Arbeitet!", "Arbeiten Sie!"], ["sprechen (e→i)", "Spr" + v_("i") + "ch!", "Sprecht!", "Sprechen Sie!"], ["lesen (e→ie)", "L" + v_("ie") + "s!", "Lest!", "Lesen Sie!"], ["fahren (a→ä)", "Fahr! (без ä)", "Fahrt!", "Fahren Sie!"], ["aufstehen", "Steh " + p_("auf") + "!", "Steht " + p_("auf") + "!", "Stehen Sie " + p_("auf") + "!"], ["sein", "Sei ruhig!", "Seid ruhig!", "Seien Sie ruhig!"], ["haben", "Hab keine Angst!", "Habt …!", "Haben Sie …!"]]),
  tip: "Учтиво: добави <b>bitte</b>: <i>Komm bitte!</i>" },
{ cat: "modi", id: "futur", lvl: "A2", t: "Бъдеще време (Futur I) и пасив (Passiv)",
  why: "Futur I = <b>werden</b> + инфинитив (в края). В говора бъдеще често се казва с Präsens + време (Morgen fahre ich). Passiv = <b>werden</b> + Partizip II — важно е действието, не кой го прави.",
  html: tb(["", "строеж", "пример"], [["Futur I", "werden + инфинитив", "Ich <b>werde</b> morgen <b>arbeiten</b>."], ["предположение", "werden + wohl + инф.", "Er <b>wird</b> wohl krank <b>sein</b>."], ["Passiv Präsens", "werden + Partizip II", "Das Auto <b>wird</b> <b>repariert</b>."], ["Passiv Präteritum", "wurde + Partizip II", "Das Haus <b>wurde</b> 1900 <b>gebaut</b>."], ["кой го прави", "von + Dativ", "Der Brief wird <b>von</b> der Sekretärin geschrieben."]]) },
{ cat: "modi", id: "konj2", lvl: "A2", t: "Konjunktiv II: würde, hätte, wäre, könnte",
  why: "За <b>желания</b> (Ich hätte gern …), <b>учтивост</b> (Könnten Sie …?), <b>съвети</b> (Du solltest …) и нереални неща (Wenn ich Zeit hätte, …).",
  html: conjT([["würde", end6("würde", ["", "st", "", "n", "t", "n"])], ["hätte", end6("hätte", ["", "st", "", "n", "t", "n"])], ["wäre", ["wäre", "wär" + e_("st"), "wäre", "wäre" + e_("n"), "wär" + e_("t"), "wäre" + e_("n")]], ["könnte", end6("könnte", ["", "st", "", "n", "t", "n"])], ["sollte", end6("sollte", ["", "st", "", "n", "t", "n"])]]) +
    tb(["цел", "пример"], [["желание", "Ich <b>hätte</b> gern einen Kaffee. · Ich <b>würde</b> gern reisen."], ["учтива молба", "<b>Könnten</b> Sie mir helfen? · <b>Würden</b> Sie das Fenster aufmachen?"], ["съвет", "Du <b>solltest</b> mehr schlafen."], ["нереално", "Wenn ich reich <b>wäre</b>, <b>würde</b> ich ein Haus kaufen."]]) },
// ═════ ПРЕДЛОЗИ ═════
{ cat: "praep", id: "praep-akk", lvl: "A1", t: "Предлози с Akkusativ и с Dativ",
  why: "Тези предлози <b>винаги</b> искат един и същ падеж. Научи ги като стихче: <b>durch, für, gegen, ohne, um</b> (Akk) · <b>aus, bei, mit, nach, seit, von, zu</b> (Dat).",
  html: tb(["Akkusativ", "значение", "пример"], [["durch", "през", "durch den Park"], ["für", "за", "für meinen Vater"], ["gegen", "срещу; към (час)", "gegen den Wind · gegen 8 Uhr"], ["ohne", "без", "ohne mich"], ["um", "около; в (час)", "um den Tisch · um 8 Uhr"], ["bis", "до", "bis Montag"]]) +
    tb(["Dativ", "значение", "пример"], [["aus", "от (вътре); родом от", "aus dem Haus · aus Bulgarien"], ["bei", "при, у", "beim Arzt · bei meiner Oma"], ["mit", "с", "mit dem Bus · mit mir"], ["nach", "след; към (град/държава); вкъщи", "nach dem Essen · nach Berlin · nach Hause"], ["seit", "от (досега)", "seit einem Jahr"], ["von", "от", "von der Arbeit · von Montag bis Freitag"], ["zu", "към, до (човек/място)", "zum Arzt · zur Arbeit · zu Hause"], ["gegenüber", "срещу", "gegenüber dem Bahnhof"]]) },
{ cat: "praep", id: "wechsel", lvl: "A1", t: "Предлози с два падежа: wo? (Dat) / wohin? (Akk)",
  why: "<b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>: <b>wo?</b> (място, покой) → Dativ · <b>wohin?</b> (посока, движение към) → Akkusativ.",
  html: tb(["", "wohin? → Akkusativ", "wo? → Dativ"], [["in", "Ich gehe in <b>den</b> Park / <b>ins</b> Kino.", "Ich bin in <b>dem</b> (im) Park / <b>im</b> Kino."], ["auf", "Ich lege das Buch auf <b>den</b> Tisch.", "Das Buch liegt auf <b>dem</b> Tisch."], ["an", "Ich hänge das Bild an <b>die</b> Wand.", "Das Bild hängt an <b>der</b> Wand."], ["unter", "Die Katze läuft unter <b>das</b> Bett.", "Die Katze schläft unter <b>dem</b> Bett."], ["zwischen", "Ich stelle den Stuhl zwischen <b>die</b> Tische.", "Der Stuhl steht zwischen <b>den</b> Tischen."]]) +
    tb(["движение (Akk) — слаб глагол", "резултат (Dat) — силен глагол"], [["stellen — слагам изправено", "stehen — стои"], ["legen — слагам легнало", "liegen — лежи"], ["setzen — слагам седнало", "sitzen — седи"], ["hängen (hängte)", "hängen (hing)"]]),
  tip: "Двойката: <i>Ich <b>stelle</b> die Flasche auf den Tisch. → Die Flasche <b>steht</b> auf dem Tisch.</i>" },
{ cat: "praep", id: "kontrakt", lvl: "A1", t: "Слети форми: am, im, ins, zum, zur…",
  why: "Предлог + член се сливат в говора и писмото.",
  html: tb(["слято", "=", "пример"], [["am", "an dem", "am Montag, am Bahnhof"], ["ans", "an das", "ans Meer"], ["im", "in dem", "im Kino, im Mai"], ["ins", "in das", "ins Kino"], ["beim", "bei dem", "beim Arzt"], ["vom", "von dem", "vom Bahnhof"], ["zum", "zu dem", "zum Arzt"], ["zur", "zu der", "zur Arbeit, zur Post"]]) },
{ cat: "praep", id: "temporal", lvl: "A1", t: "Предлози за време (Wann? Wie lange?)",
  why: "Кога? и колко дълго? — всеки вид време има свой предлог.",
  html: tb(["предлог", "с какво", "пример"], [["um", "час", "um 8 Uhr"], ["am", "ден, дата, част от деня", "am Montag, am 3. März, am Abend (но: in der Nacht)"], ["im", "месец, сезон", "im Mai, im Winter"], ["— / im Jahr", "година", "2026 · im Jahr 2026 (не „in 2026“)"], ["von … bis", "от … до", "von 9 bis 17 Uhr"], ["ab", "от … нататък", "ab Montag"], ["seit + Dat", "от (миналото досега)", "seit zwei Jahren"], ["vor + Dat", "преди", "vor dem Essen · vor einer Woche"], ["nach + Dat", "след", "nach der Arbeit"], ["in + Dat", "след (бъдеще)", "in 5 Minuten"], ["gegen", "около (час)", "gegen 8 Uhr"], ["bis", "до", "bis morgen"]]) },
{ cat: "artikel", id: "ndekl", lvl: "A2", t: "n-Deklination: den Jungen, dem Herrn, des Bären",
  why: "Мъжки думи на <b>-e, -ist, -ent, -ant, -at</b> (+ Mensch, Bär, Herr, Nachbar, Bauer) вземат <b>-(e)n</b> навсякъде освен в Nominativ ед.ч. В Genitiv — <b>без -s</b>.",
  html: tb(["", "der Junge", "der Student", "der Nachbar", "der Herr", "das Herz"], [["Nominativ", "der Junge", "der Student", "der Nachbar", "der Herr", "das Herz"], ["Akkusativ", "den Junge" + e_("n"), "den Student" + e_("en"), "den Nachbar" + e_("n"), "den Herr" + e_("n"), "das Herz"], ["Dativ", "dem Junge" + e_("n"), "dem Student" + e_("en"), "dem Nachbar" + e_("n"), "dem Herr" + e_("n"), "dem Herz" + e_("en")], ["Genitiv", "des Junge" + e_("n"), "des Student" + e_("en"), "des Nachbar" + e_("n"), "des Herr" + e_("n"), "des Herz" + e_("ens")], ["мн.ч.", "die Junge" + e_("n"), "die Student" + e_("en"), "die Nachbar" + e_("n"), "die Herr" + e_("en"), "die Herz" + e_("en")]]) },
{ cat: "praep", id: "genitiv", lvl: "A2", t: "Предлози с Genitiv (A2)",
  why: "В писмен език: wegen (заради), trotz (въпреки), während (по време на), statt (вместо). В говора често с Dativ.",
  html: tb(["предлог", "значение", "пример"], [["wegen", "заради", "wegen des Wetters"], ["trotz", "въпреки", "trotz des Regens"], ["während", "по време на", "während der Arbeit"], ["statt", "вместо", "statt eines Autos"]]) },
// ═════ СЛОВОРЕД ═════
{ cat: "satz", id: "v2", lvl: "A1", t: "Главно изречение: глаголът е на 2-ро място",
  why: "Спрегнатият глагол е <b>винаги</b> на 2-ро място. На 1-во може да е подлогът или нещо друго — тогава подлогът минава веднага след глагола.",
  html: tb(["1-во място", "2-ро: глагол", "…", "край"], [["Ich", "<b>fahre</b>", "morgen nach Berlin.", ""], ["Morgen", "<b>fahre</b>", "ich nach Berlin.", ""], ["Ich", "<b>muss</b>", "morgen nach Berlin", "<b>fahren</b>."], ["Ich", "<b>bin</b>", "gestern nach Berlin", "<b>gefahren</b>."], ["Ich", "<b>stehe</b>", "um 7 Uhr", "<b>auf</b>."], ["Wann", "<b>fährst</b>", "du nach Berlin?", ""], ["—", "<b>Fährst</b> (1-во!)", "du nach Berlin?", ""]]),
  tip: "„Скобата“ (Satzklammer): модален / haben-sein / разделим глагол на 2-ро място — втората част в края." },
{ cat: "satz", id: "neben", lvl: "A2", t: "Подчинени изречения: weil, dass, wenn, ob, als",
  why: "След тези съюзи спрегнатият глагол отива <b>в самия край</b>. Ако подчиненото е първо, главното започва с глагола.",
  html: tb(["съюз", "значение", "пример"], [["weil", "защото", "Ich bleibe zu Hause, weil ich krank <b>bin</b>."], ["dass", "че", "Ich glaube, dass er morgen <b>kommt</b>."], ["wenn", "ако; когато (всеки път / бъдеще)", "Wenn ich Zeit <b>habe</b>, <b>komme</b> ich."], ["falls", "ако, в случай че", "Falls es <b>regnet</b>, <b>gehen</b> wir nicht in den Zoo."], ["als", "когато (веднъж в миналото)", "Als ich Kind <b>war</b>, …"], ["ob", "дали", "Ich weiß nicht, ob er <b>kommt</b>."], ["obwohl", "въпреки че", "Er arbeitet, obwohl er krank <b>ist</b>."], ["damit", "за да", "Ich lerne, damit ich die Prüfung <b>bestehe</b>."], ["W-дума", "непряк въпрос", "Weißt du, wann der Zug <b>kommt</b>?"]]),
  tip: "С Perfekt и модални: …, weil ich krank <b>gewesen bin</b> · …, dass ich kommen <b>kann</b> — спрегнатият е най-последен." },
{ cat: "satz", id: "konnekt", lvl: "A1", t: "Съюзи на позиция 0 и наречия, които обръщат реда",
  why: "<b>und, aber, oder, denn, sondern</b> не заемат място — след тях нормален ред. <b>deshalb, trotzdem, dann, danach, zuerst</b> заемат 1-во място — глаголът е веднага след тях.",
  html: tb(["позиция 0 (нормален ред)", "позиция 1 (глаголът след тях)"], [["…, <b>und</b> ich komme.", "…, <b>dann</b> komme ich."], ["…, <b>aber</b> ich habe keine Zeit.", "…, <b>trotzdem</b> komme ich."], ["…, <b>denn</b> ich bin krank.", "…, <b>deshalb</b> bleibe ich zu Hause."], ["…, <b>oder</b> wir gehen ins Kino.", "<b>Zuerst</b> frühstücke ich, <b>danach</b> gehe ich."]]),
  tip: "<b>denn</b> (защото, нормален ред) ≠ <b>weil</b> (защото, глаголът в края)." },
{ cat: "satz", id: "neg", lvl: "A1", t: "Отрицание: nicht или kein",
  why: "<b>kein</b> — пред съществително с ein или без член. <b>nicht</b> — всичко останало: глагол, прилагателно, наречие, съществително с der/die/das, име.",
  html: tb(["", "отрицание", "пример"], [["ein Auto", "kein", "Ich habe <b>kein</b> Auto."], ["Zeit (без член)", "kein", "Ich habe <b>keine</b> Zeit."], ["глагол", "nicht", "Ich komme <b>nicht</b>."], ["das Auto", "nicht", "Das ist <b>nicht</b> das Auto von Peter."], ["прилагателно", "nicht", "Das ist <b>nicht</b> teuer."], ["място/посока", "nicht (преди тях)", "Ich fahre <b>nicht</b> nach Berlin."]]),
  tip: "nicht стои <b>преди</b> втората част в края: Ich kann <b>nicht</b> kommen · Ich rufe dich <b>nicht</b> an." },
{ cat: "satz", id: "tekamolo", lvl: "A2", t: "Редът в средата: TeKaMoLo",
  why: "Когато има няколко пояснения, обичайният ред е: <b>Te</b>mporal (кога) → <b>Ka</b>usal (защо) → <b>Mo</b>dal (как) → <b>Lo</b>kal (къде).",
  html: tb(["кога?", "защо?", "как?", "къде?"], [["Ich fahre <b>morgen</b>", "<b>wegen der Arbeit</b>", "<b>mit dem Zug</b>", "<b>nach Berlin</b>."]]),
  tip: "Местоименията са преди съществителните: Ich gebe <b>es dir</b> · Ich gebe <b>dir das Buch</b>." },
// ═════ ЧИСЛА, ДАТИ, ЧАС ═════
{ cat: "zeit", id: "zahlen", lvl: "A1", t: "Числа",
  why: "От 21 до 99: <b>единици + und + десетици</b> в една дума (einundzwanzig = 1 и 20).",
  html: tb(["", "", "", ""], [["0 null", "10 zehn", "20 zwanzig", "100 (ein)hundert"], ["1 eins", "11 elf", "21 einundzwanzig", "101 hunderteins"], ["2 zwei", "12 zwölf", "30 dreißig (ß!)", "200 zweihundert"], ["3 drei", "13 dreizehn", "40 vierzig", "1 000 (ein)tausend"], ["4 vier", "14 vierzehn", "50 fünfzig", "10 000 zehntausend"], ["5 fünf", "15 fünfzehn", "60 sechzig (без s)", "1 000 000 eine Million"], ["6 sechs", "16 sechzehn (без s)", "70 siebzig (без en)", "1999 neunzehnhundertneunundneunzig"], ["7 sieben", "17 siebzehn (без en)", "80 achtzig", "2026 zweitausendsechsundzwanzig"], ["8 acht", "18 achtzehn", "90 neunzig", "3,5 drei Komma fünf"], ["9 neun", "19 neunzehn", "99 neunundneunzig", ""]]),
  tip: "Годините до 1999 се казват в стотици (neunzehnhundert…), от 2000 — в хиляди (zweitausend…)." },
{ cat: "zeit", id: "ordinal", lvl: "A1", t: "Поредни числа и дата",
  why: "1–19: число + <b>-te</b> · от 20: число + <b>-ste</b>. Неправилни: der <b>erste</b>, <b>dritte</b>, <b>siebte</b>, <b>achte</b>. След am / в Dativ: <b>-ten</b>.",
  html: tb(["", "der … (Nom.)", "am … (Dat.)", "пише се"], [["1", "der erste", "am ersten", "1."], ["2", "der zweite", "am zweiten", "2."], ["3", "der dritte", "am dritten", "3."], ["7", "der siebte", "am siebten", "7."], ["8", "der achte", "am achten", "8."], ["19", "der neunzehnte", "am neunzehnten", "19."], ["20", "der zwanzigste", "am zwanzigsten", "20."], ["31", "der einunddreißigste", "am einunddreißigsten", "31."]]) +
    tb(["въпрос", "отговор"], [["Welches Datum haben wir heute? / Der Wievielte ist heute?", "Heute ist der vierundzwanzigste Elfte (24.11.)."], ["Wann hast du Geburtstag?", "Am dritten März. / Am dritten Dritten."], ["Писмо", "Sofia, den 24.11.2026 (Akkusativ: den)"]]) },
{ cat: "zeit", id: "uhr-t", lvl: "A1", t: "Часът: официално и разговорно",
  why: "Официално (гари, радио): часът + минутите (14.30 = vierzehn Uhr dreißig). Разговорно: 12-часово, с nach/vor/Viertel/halb.",
  html: tb(["час", "официално", "разговорно"], [["8.00", "acht Uhr", "acht (Uhr)"], ["8.05", "acht Uhr fünf", "fünf nach acht"], ["8.15", "acht Uhr fünfzehn", "Viertel nach acht"], ["8.30", "acht Uhr dreißig", "<b>halb neun</b> (!)"], ["8.40", "acht Uhr vierzig", "zwanzig vor neun"], ["8.45", "acht Uhr fünfundvierzig", "Viertel vor neun"], ["8.25", "acht Uhr fünfundzwanzig", "fünf vor halb neun"], ["20.00", "zwanzig Uhr", "acht (Uhr abends)"]]),
  tip: "⚠️ <b>halb neun = 8:30</b> — „половината към девет“, не 9:30." },
{ cat: "zeit", id: "tage", lvl: "A1", t: "Дни, месеци, сезони, части от деня, честота",
  why: "Всички дни, месеци, сезони и части от деня са от <b>мъжки род</b> (der Montag, der Mai, der Winter, der Morgen) — освен <b>die Nacht</b>.",
  html: tb(["дни (am …)", "месеци (im …)", "сезони (im …)", "части от деня", "колко често?"], [["Montag", "Januar · Juli", "Frühling", "am Morgen · morgens", "immer (винаги)"], ["Dienstag", "Februar · August", "Sommer", "am Vormittag · vormittags", "meistens (обикновено)"], ["Mittwoch", "März · September", "Herbst", "am Mittag · mittags", "oft (често)"], ["Donnerstag", "April · Oktober", "Winter", "am Nachmittag · nachmittags", "manchmal (понякога)"], ["Freitag", "Mai · November", "", "am Abend · abends", "selten (рядко)"], ["Samstag", "Juni · Dezember", "", "in der Nacht · nachts", "nie (никога)"], ["Sonntag", "", "", "", "jeden Tag · einmal pro Woche"]]),
  tip: "<b>am Montag</b> = в (този) понеделник · <b>montags</b> = всеки понеделник (с малка буква и -s)." },
{ cat: "praep", id: "wohin-t", lvl: "A1", t: "Накъде? / Къде? — държави, море, острови, планини",
  why: "Предлогът зависи от вида на мястото. <b>Wohin?</b> → Akkusativ (движение) · <b>Wo?</b> → Dativ (място).",
  html: tb(["място", "Wohin? (Akk)", "Wo? (Dat)", "Woher?"], [["държава/град без член", "<b>nach</b> Italien", "<b>in</b> Italien", "<b>aus</b> Italien"], ["държава с член", "<b>in die</b> Schweiz / <b>in die</b> USA", "<b>in der</b> Schweiz / <b>in den</b> USA", "<b>aus der</b> Schweiz / aus den USA"],
    ["море, бряг, езеро", "<b>an die</b> Nordsee · <b>ans</b> Meer", "<b>an der</b> Nordsee · <b>am</b> Meer", "<b>von der</b> Nordsee"], ["плаж", "<b>an den</b> Strand", "<b>am</b> Strand", "vom Strand"], ["остров", "<b>auf</b> eine Insel", "<b>auf</b> einer Insel", "von der Insel"],
    ["планина", "<b>in die</b> Berge", "<b>in den</b> Berge<b>n</b>", "aus den Bergen"], ["човек", "<b>zu</b> meiner Oma · <b>zum</b> Arzt", "<b>bei</b> meiner Oma · <b>beim</b> Arzt", "<b>von</b> meiner Oma · vom Arzt"], ["вкъщи", "<b>nach</b> Hause", "<b>zu</b> Hause", "von zu Hause"]]),
  tip: "Държави с член: <b>die</b> Schweiz, <b>die</b> Türkei, <b>die</b> Ukraine, <b>die</b> USA, <b>die</b> Niederlande, <b>der</b> Iran, <b>der</b> Irak." },
{ cat: "zeit", id: "wetter-t", lvl: "A1", t: "Времето: съществително → прилагателно / глагол",
  why: "За времето подлогът винаги е <b>es</b>: Es ist kalt. Es regnet. Es gibt ein Gewitter.",
  html: tb(["съществително", "прилагателно / глагол", "изречение"], [["die Sonne", "sonn" + e_("ig"), "Es ist sonnig. / Die Sonne scheint."], ["die Wolke", g_("be") + "wölk" + e_("t"), "Es ist bewölkt."], ["der Nebel", "nebl" + e_("ig"), "Es ist neblig."], ["der Wind", "wind" + e_("ig"), "Es ist windig."], ["der Sturm", "stürm" + e_("isch"), "Es ist stürmisch."],
    ["der Regen", "regn" + e_("en"), "Es regnet."], ["der Schnee", "schnei" + e_("en"), "Es schneit."], ["die K" + v_("ä") + "lte", "kalt", "Es ist kalt."], ["die W" + v_("ä") + "rme", "warm", "Es ist warm."], ["die Hitze", "heiß", "Es ist heiß."], ["das Gewitter", "—", "Es gibt ein Gewitter."]]),
  tip: "Пред глагола друго → es след него: <i>Heute <b>regnet es</b>. In Athen <b>ist es</b> heiß.</i> · Температура: <i>Die Temperaturen liegen bei 20 Grad.</i>" },
// ═════ СЛОВООБРАЗУВАНЕ ═════
{ cat: "wort", id: "genus", lvl: "A1", t: "Род по окончание и значение",
  why: "Родът често се познава по края на думата. Тези правила са почти без изключения.",
  html: tb(["der", "die", "das"], [["-er (хора, уреди): der Lehrer, der Drucker", "-ung: die Zeitung, die Werbung", "-chen, -lein: das Mädchen, das Brötchen"], ["-ling: der Frühling", "-heit, -keit: die Freiheit, die Möglichkeit", "-ment, -um: das Dokument, das Datum"], ["-ismus: der Tourismus", "-ion: die Information", "инфинитив като дума: das Essen, das Leben"], ["-eur, -ist: der Monteur, der Polizist", "-schaft: die Weltmeisterschaft", "Ge-…: das Gespräch, das Gemüse (често)"], ["дни, месеци, сезони, посоки", "-tät, -ur, -ik: die Universität, die Tastatur, die Musik", "-o (чуждици): das Auto, das Kino"], ["алкохол: der Wein (но das Bier)", "-in (жени): die Lehrerin", "метали, цветове: das Gold, das Rot"]]),
  tip: "Сложни думи вземат рода на <b>последната</b> дума: das Haus + <b>die</b> Tür → <b>die</b> Haustür." },
{ cat: "wort", id: "bildung", lvl: "A2", t: "Как се правят нови думи",
  why: "С няколко окончания и представки удвояваш речника си.",
  html: tb(["модел", "значение", "примери"], [["глагол + -ung → die", "действието", "wohnen → die Wohnung · bestellen → die Bestellung · werben → die Werbung"], ["прилаг. + -heit/-keit → die", "качество", "frei → die Freiheit · möglich → die Möglichkeit"], ["глагол + -er → der", "който го прави / уред", "lehren → der Lehrer · drucken → der Drucker · senden → der Sender"], ["+ -in → die", "жена", "der Lehrer → die Lehrerin · der Arzt → die Ärztin"], ["+ -chen → das (+ умлаут)", "умалително", "das Brot → das Brötchen · die Katze → das Kätzchen"], ["un- + прилаг.", "противоположно", "bequem → unbequem · pünktlich → unpünktlich"], ["прилаг. + -lich/-ig/-bar", "прилагателни от думи", "der Freund → freundlich · die Sonne → sonnig · die Furcht → furchtbar"], ["съществително + съществително", "сложна дума", "der Kühlschrank (kühl + der Schrank) · die Waschmaschine"]]) },
];
// ═════ ЕКРАН ═════
let tabCat = LSget("tabCat", "artikel"), tabLvl = "all", tabQ = "";
function renderTabellen() {
  const list = TABLES.filter((x) => (tabLvl === "all" || x.lvl === tabLvl) && (tabQ ? canon(x.t + " " + (x.why || "") + " " + String(x.html).replace(/<[^>]+>/g, " ")).includes(canon(tabQ)) : x.cat === tabCat));
  view.innerHTML = `<div class="tbw">
    <aside class="tbnav">${CAT.map(([k, t, ic]) => { const n = TABLES.filter((x) => x.cat === k && (tabLvl === "all" || x.lvl === tabLvl)).length; return `<button data-cat="${k}" class="${!tabQ && tabCat === k ? "on" : ""}"><span class="tbic">${ic}</span><span>${t}</span><em>${n}</em></button>`; }).join("")}</aside>
    <main class="tbmain">
      <div class="tbtop"><h1 class="hx-h1" style="margin:0">Tabellen</h1>
        <div class="tblvl">${["all", "A1", "A2"].map((l) => `<button data-lvl="${l}" class="${tabLvl === l ? "on" : ""}">${l === "all" ? "A1 + A2" : l}</button>`).join("")}</div></div>
      <input class="search" id="tq" placeholder="Търси в таблиците (напр. Dativ, weil, halb, -ung)…" value="${esc(tabQ)}">
      <div class="tbjump">${list.map((x) => `<a href="#tb-${x.id}" data-jump="${x.id}">${esc(x.t.split(/[:(]/)[0])}</a>`).join("")}</div>
      ${list.map((x) => `<section class="tbcard" id="tb-${x.id}"><div class="tbh"><h2>${esc(x.t)}</h2><span class="lvl ${x.lvl}">${x.lvl}</span></div>
        ${x.why ? `<p class="tbwhy">${x.why}</p>` : ""}${x.act ? (typeof x.act === "function" ? x.act() : x.act) : ""}<div class="tbscroll">${x.html}</div>${x.tip ? `<p class="tbtip">💡 ${x.tip}</p>` : ""}</section>`).join("") || `<p class="muted">Нищо не намерих.</p>`}
      <p class="muted tbleg"><b class="m-end">зелено</b> окончание · <b class="m-ge">синьо</b> ge-/-te- · <b class="m-pre">лилаво</b> представка · <b class="m-vow">жълто</b> сменена гласна · цъкни немска клетка, за да я чуеш</p>
    </main></div>`;
  const q = $("#tq"); q.oninput = () => { tabQ = q.value; const p = q.selectionStart; renderTabellen(); const n = $("#tq"); n.focus(); n.setSelectionRange(p, p); };
  view.onclick = (e) => {
    const c = e.target.closest("[data-cat]"); if (c) { tabCat = c.dataset.cat; tabQ = ""; LSset("tabCat", tabCat); renderTabellen(); window.scrollTo(0, 0); return; }
    const l = e.target.closest("[data-lvl]"); if (l) { tabLvl = l.dataset.lvl; renderTabellen(); return; }
    const j = e.target.closest("[data-jump]"); if (j) { e.preventDefault(); document.getElementById("tb-" + j.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const ir = e.target.closest("[data-irr]"); if (ir) { irrOpen(ir.dataset.irr); return; }
    const td = e.target.closest(".tbx td:not(.rh)"); if (td) { const t = td.textContent.replace(/\([^)]*\)/g, "").replace(/[Ѐ-ӿ]+[^·,]*/g, "").replace(/[→=·]/g, ",").trim(); if (/[a-zäöüß]{2}/i.test(t)) speak(t); }
  };
}

// ───────── 127 неправилни глагола от листа на курса (A–B–A, A–B–B, A–B–C) ─────────
// [група, инфинитив, Präteritum, Perfekt (с ist/hat), превод]
const IRR127 = [];
[["A–B–A · a – u – a", "fahren|fuhr|ist/hat gefahren|карам, пътувам;graben|grub|hat gegraben|копая;laden|lud|hat geladen|товаря, каня;schaffen|schuf|hat geschaffen|създавам;schlagen|schlug|hat geschlagen|бия, удрям;tragen|trug|hat getragen|нося;wachsen|wuchs|ist gewachsen|раста;waschen|wusch|hat gewaschen|мия, пера"],
 ["A–B–A · a – ie – a", "blasen|blies|hat geblasen|духам;braten|briet|hat gebraten|пържа, пека;fallen|fiel|ist gefallen|падам;geraten|geriet|ist geraten|попадам (в);halten|hielt|hat gehalten|държа, спирам;lassen|ließ|hat gelassen|оставям;raten|riet|hat geraten|съветвам, отгатвам;schlafen|schlief|hat geschlafen|спя"],
 ["A–B–A · a – i – a", "fangen|fing|hat gefangen|ловя;gehen|ging|ist gegangen|отивам, вървя;hängen|hing|hat gehangen|вися"],
 ["A–B–A · e – a – e", "essen|aß|hat gegessen|ям;fressen|fraß|hat gefressen|ям (за животни);geben|gab|hat gegeben|давам;genesen|genas|ist genesen|оздравявам;geschehen|geschah|ist geschehen|случва се;lesen|las|hat gelesen|чета;messen|maß|hat gemessen|меря;sehen|sah|hat gesehen|виждам;treten|trat|ist/hat getreten|стъпвам, ритам;vergessen|vergaß|hat vergessen|забравям"],
 ["A–B–B · ei – i – i", "beißen|biss|hat gebissen|хапя;bleichen|blich|hat geblichen|избелявам;gleichen|glich|hat geglichen|приличам;gleiten|glitt|ist geglitten|плъзгам се;greifen|griff|hat gegriffen|хващам;leiden|litt|hat gelitten|страдам;kneifen|kniff|hat gekniffen|щипя;pfeifen|pfiff|hat gepfiffen|свиря (с уста);reißen|riss|hat gerissen|късам;reiten|ritt|ist/hat geritten|яздя;schleichen|schlich|ist geschlichen|промъквам се;schleifen|schliff|hat geschliffen|точа, шлифовам;schmeißen|schmiss|hat geschmissen|хвърлям;schneiden|schnitt|hat geschnitten|режа;schreiten|schritt|ist geschritten|крача;streichen|strich|hat gestrichen|боядисвам, мажа;streiten|stritt|hat gestritten|карам се, споря;weichen|wich|ist gewichen|отстъпвам"],
 ["A–B–B · ei – ie – ie", "beweisen|bewies|hat bewiesen|доказвам;bleiben|blieb|ist geblieben|оставам;entscheiden|entschied|hat entschieden|решавам;gedeihen|gedieh|ist gediehen|процъфтявам;leihen|lieh|hat geliehen|давам/вземам назаем;meiden|mied|hat gemieden|избягвам;preisen|pries|hat gepriesen|възхвалявам;reiben|rieb|hat gerieben|трия;scheiden|schied|ist/hat geschieden|разделям, развеждам;scheinen|schien|hat geschienen|грея, изглеждам;schreiben|schrieb|hat geschrieben|пиша;schreien|schrie|hat geschrien|викам, крещя;schweigen|schwieg|hat geschwiegen|мълча;speien|spie|hat gespien|плюя;steigen|stieg|ist gestiegen|качвам се;treiben|trieb|ist/hat getrieben|карам, тласкам;verbleichen|verblich|ist verblichen|избледнявам;verzeihen|verzieh|hat verziehen|прощавам;weisen|wies|hat gewiesen|посочвам"],
 ["A–B–B · ie – o – o", "biegen|bog|hat gebogen|завивам, огъвам;bieten|bot|hat geboten|предлагам;fliegen|flog|ist/hat geflogen|летя;fliehen|floh|ist geflohen|бягам;fließen|floss|ist geflossen|тека;frieren|fror|hat gefroren|мръзна;gießen|goss|hat gegossen|поливам, изливам;genießen|genoss|hat genossen|наслаждавам се;kriechen|kroch|ist gekrochen|пълзя;riechen|roch|hat gerochen|мириша;schieben|schob|hat geschoben|бутам;schießen|schoss|hat geschossen|стрелям;schließen|schloss|hat geschlossen|затварям;sprießen|spross|ist gesprossen|никна;verlieren|verlor|hat verloren|губя;wiegen|wog|hat gewogen|тежа, меря;ziehen|zog|ist/hat gezogen|дърпам, местя се (ist)"],
 ["A–B–B · e – o – o", "fechten|focht|hat gefochten|фехтувам се;flechten|flocht|hat geflochten|плета;heben|hob|hat gehoben|вдигам;melken|molk|hat gemolken|доя;quellen|quoll|ist gequollen|бликам, набъбвам;scheren|schor|hat geschoren|стрижа;schmelzen|schmolz|ist/hat geschmolzen|топя (се);schwellen|schwoll|ist geschwollen|подувам се"],
 ["A–B–C · i – a – u", "binden|band|hat gebunden|връзвам;dringen|drang|ist gedrungen|прониквам;finden|fand|hat gefunden|намирам;gelingen|gelang|ist gelungen|удава се;klingen|klang|hat geklungen|звуча;ringen|rang|hat gerungen|боря се;schlingen|schlang|hat geschlungen|увивам;schwingen|schwang|hat geschwungen|люлея, размахвам;singen|sang|hat gesungen|пея;sinken|sank|ist gesunken|потъвам, спадам;springen|sprang|ist gesprungen|скачам;stinken|stank|hat gestunken|воня;verschwinden|verschwand|ist verschwunden|изчезвам;winden|wand|hat gewunden|вия, навивам;zwingen|zwang|hat gezwungen|принуждавам"],
 ["A–B–C · i – a – o", "beginnen|begann|hat begonnen|започвам;gewinnen|gewann|hat gewonnen|печеля (награда);rinnen|rann|ist geronnen|тека;schwimmen|schwamm|ist geschwommen|плувам;sinnen|sann|hat gesonnen|размишлявам;spinnen|spann|hat gesponnen|преда, говоря глупости"],
 ["A–B–C · e – a – o", "befehlen|befahl|hat befohlen|заповядвам;bergen|barg|hat geborgen|спасявам, крия;bersten|barst|ist geborsten|пуквам се;bewegen|bewog|hat bewogen|подтиквам (bewegen = движа е правилен);brechen|brach|ist/hat gebrochen|чупя;empfehlen|empfahl|hat empfohlen|препоръчвам;erschrecken|erschrak|ist erschrocken|уплашвам се;gelten|galt|hat gegolten|важа;helfen|half|hat geholfen|помагам;nehmen|nahm|hat genommen|вземам;schelten|schalt|hat gescholten|карам се на;sprechen|sprach|hat gesprochen|говоря;stechen|stach|hat gestochen|убождам;stehlen|stahl|hat gestohlen|крада;sterben|starb|ist gestorben|умирам"]].forEach(([g, s]) => s.split(";").forEach((r) => IRR127.push([g, ...r.split("|")])));
const irrGroups = [...new Set(IRR127.map((r) => r[0]))];
TABLES.push({ cat: "vergangen", id: "irr127", lvl: "A1", t: `${IRR127.length} неправилни глагола (листа от курса)`, act: () => irrBar(), why: "За наизустяване: инфинитив – Präteritum – Perfekt. Учи ги по групи — в една група гласната се сменя по един и същи начин (A–B–A: fahren – fuhr – gefahren; A–B–B: bleiben – blieb – geblieben; A–B–C: singen – sang – gesungen).",
  html: irrGroups.map((g) => `<h4>${g}</h4>` + tb(["Infinitiv", "Präteritum", "Perfekt", "превод"], IRR127.filter((r) => r[0] === g).map((r) => r.slice(1)))).join(""),
  tip: "ist = движение/промяна на състоянието (gehen, fallen, sterben, bleiben). ist/hat: ist без допълнение (Ich bin nach Rom geflogen), hat с допълнение (Ich habe das Flugzeug geflogen). Поправки спрямо листа: genesen = оздравявам, nehmen = вземам, schwingen → hat, bewegen = движа е правилен (bewegte – bewegt)." });
const irrWhy = (r) => `<b>${r[1]}</b> – ${r[2]} – ${r[3]} (${r[4]}) · група <b>${r[0]}</b>${/ist/.test(r[3]) ? " · <b>ist</b>: движение/промяна" : ""}.`;
const irrPick = (g) => shuffle(g ? IRR127.filter((r) => r[0].startsWith(g)) : IRR127).slice(0, 10);
WS.push(
  { id: "irr127p", src: "∞", lesson: 24, topic: "verbs", title: "Неправилни глаголи: Präteritum", instr: "Напиши Präteritum (er/sie/es).", ex: ["fahren →", "fuhr"], gen: () => irrPick().map((r) => [`${r[1]} (${r[4]}) →`, r[2], [], irrWhy(r)]) },
  { id: "irr127pp", src: "∞", lesson: 24, topic: "verbs", title: "Неправилни глаголи: Perfekt", instr: "Напиши Perfekt с er: hat/ist + Partizip II.", ex: ["schreiben →", "er hat geschrieben"], gen: () => irrPick().map((r) => { const f = r[3].split(" "), aux = f[0].split("/").map((a) => (a === "ist" ? "ist" : "hat")); return [`${r[1]} (${r[4]}) → er …`, `er ${aux[0]} ${f[1]}`, aux.slice(1).map((a) => `er ${a} ${f[1]}`), irrWhy(r)]; }) },
  { id: "irr127all", src: "∞", lesson: 24, topic: "verbs", title: "Неправилни глаголи: и трите форми", instr: "Напиши Infinitiv – Präteritum – Partizip II (напр. fahren – fuhr – gefahren).", ex: ["карам", "fahren – fuhr – gefahren"], gen: () => irrPick().map((r) => { const p = r[3].split(" ")[1]; return [`${r[4]}`, `${r[1]} – ${r[2]} – ${p}`, [`${r[1]} ${r[2]} ${p}`, `${r[1]}, ${r[2]}, ${p}`], irrWhy(r)]; }) },
  ...["A–B–A", "A–B–B", "A–B–C"].map((g) => ({ id: "irr" + g.replace(/–/g, ""), src: "∞", lesson: 24, topic: "verbs", title: `Неправилни глаголи по група ${g}`, instr: "Напиши Präteritum и Partizip II (напр. fuhr – gefahren).", ex: ["fahren", "fuhr – gefahren"], gen: () => irrPick(g).map((r) => { const p = r[3].split(" ")[1]; return [`${r[1]} (${r[4]})`, `${r[2]} – ${p}`, [`${r[2]} ${p}`, `${r[2]}, ${p}`], irrWhy(r)]; }) })),
);
IRR127.forEach((r) => { const k = r[1], f = r[3].split(" "); if (typeof V3 !== "undefined" && !V3[k]) V3[k] = [r[2], f[0].startsWith("ist") ? "s" : "h", f[1], r[4]]; });

// ───────── Къде е? Предлози и наречия за място (значение) ─────────
const ORT = [["auf", "върху, на (хоризонтално, с допир)", "Das Buch liegt auf dem Tisch."], ["über", "над (без допир)", "Die Lampe hängt über dem Tisch."], ["unter", "под", "Die Katze liegt unter dem Sessel."], ["neben", "до, редом с", "Der Stuhl steht neben dem Schrank."], ["zwischen", "между", "Die Maus sitzt zwischen den Flaschen."], ["vor", "пред", "Das Auto steht vor dem Haus."], ["hinter", "зад", "Der Garten liegt hinter dem Haus."], ["in", "в, вътре в", "Die Milch ist im Kühlschrank."], ["an", "на, до (вертикално: стена, прозорец, врата)", "Das Bild hängt an der Wand."]];
const ORTADV = [["oben", "горе", "Das Bad ist oben."], ["unten", "долу", "Die Küche ist unten."], ["links", "вляво", "Die Tür ist links."], ["rechts", "вдясно", "Das Fenster ist rechts."], ["vorne", "отпред", "Wir sitzen vorne."], ["hinten", "отзад", "Der Parkplatz ist hinten."], ["in der Mitte", "в средата", "Der Tisch steht in der Mitte."], ["drinnen", "вътре", "Die Kinder spielen drinnen."], ["draußen", "навън", "Es ist kalt draußen."], ["gegenüber", "срещу, отсреща", "Die Bank ist gegenüber."], ["in der Nähe von + Dat", "близо до", "Ich wohne in der Nähe vom Bahnhof."], ["weit weg / entfernt von + Dat", "далеч от", "Das Dorf ist weit weg von der Stadt."], ["um die Ecke", "зад ъгъла", "Der Supermarkt ist gleich um die Ecke."], ["geradeaus", "направо", "Gehen Sie geradeaus."], ["hier / dort", "тук / там", "Das Buch liegt dort."]];
TABLES.push({ cat: "praep", id: "ort", lvl: "A1", t: "Къде е? auf, unter, neben … oben, unten, in der Nähe", why: "Местоположение на предмет. 9-те предлога (auf, über, unter, neben, zwischen, vor, hinter, in, an) + член: <b>Wo?</b> (стои) → Dativ: auf <b>dem</b> Tisch · <b>Wohin?</b> (слагам) → Akkusativ: auf <b>den</b> Tisch. Наречията (oben, unten, links…) са без член.",
  html: tb(["предлог", "значение", "пример (Wo? → Dativ)"], ORT) + tb(["наречие / израз", "значение", "пример"], ORTADV),
  tip: "auf = върху (масата, пода) · an = на вертикално (стената, прозореца) · über = над, без да се допира. in dem = im, an dem = am, von dem = vom." });
const ORTALL = [...ORT, ...ORTADV];
WS.push({ id: "ort", src: "∞", lesson: 23, topic: "wohnen7", title: "Къде е? Значение: върху, под, до, близо до, горе…", instr: "Напиши немския предлог/израз за значението.", ex: ["под", "unter"],
  gen: () => shuffle(ORTALL).slice(0, 10).map(([de, bg, ex]) => { const ans = de.replace(/ \+ Dat$/, "").split(" / ")[0]; return [bg, ans, de.includes(" / ") ? de.split(" / ").slice(1).map((x) => x.replace(/ \+ Dat$/, "")) : [], `<b>${de}</b> = ${bg}. Пример: <i>${ex}</i>`]; }) });

// ───────── Тренажор за 127-те глагола: карти + тест (3 форми + значение) ─────────
// прогрес: dl:irr127 = { инфинитив: брой верни поредни (≥2 = знам) }
const irrProg = () => LSget("irr127", {});
const irrKnown = (r, p = irrProg()) => (p[r[1]] || 0) >= 2;
let irrGrp = "all";
function irrBar() { const p = irrProg(), n = IRR127.filter((r) => irrKnown(r, p)).length, pc = Math.round((100 * n) / IRR127.length);
  return `<div class="irrbar"><div class="irrprog"><div style="width:${pc}%"></div></div><span>Знаеш <b>${n}</b> от ${IRR127.length}</span>
    <button class="btn" data-irr="cards">🃏 Учи с карти</button><button class="btn primary" data-irr="test">✍️ Тествай се</button></div>`; }
const irrNorm = (s) => String(s).toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-zа-яёäöüß ]/gi, " ").replace(/\s+/g, " ").trim();
function irrBgOk(given, bg) { const g = irrNorm(given); if (!g) return false; const ms = bg.split(/[,;/]/).map(irrNorm).filter(Boolean);
  if (ms.some((m) => m === g || g.includes(m) || (m.length > 3 && m.includes(g) && g.length > 3))) return true;
  const gw = g.split(" ").filter((w) => w.length > 3), mw = ms.join(" ").split(" ").filter((w) => w.length > 3 && !["като", "за", "със"].includes(w));
  return gw.some((w) => mw.some((m) => m.slice(0, 4) === w.slice(0, 4))); }
function irrPool(onlyNew) { const p = irrProg(); let L = IRR127.filter((r) => irrGrp === "all" || r[0].startsWith(irrGrp)); if (onlyNew) { const u = L.filter((r) => !irrKnown(r, p)); if (u.length) L = u; } return shuffle(L.slice()); }
function irrSet(r, ok) { const p = irrProg(); p[r[1]] = ok ? Math.min((p[r[1]] || 0) + 1, 5) : 0; LSset("irr127", p); }
const irrForms = (r) => `${r[1]} – ${r[2]} – ${r[3]}`;
function irrOpen(mode) {
  let ov = document.getElementById("irrov"); if (!ov) { ov = document.createElement("div"); ov.id = "irrov"; document.body.appendChild(ov); }
  ov.className = "irrov"; document.body.style.overflow = "hidden";
  const close = () => { ov.remove(); document.body.style.overflow = ""; document.onkeydown = null; if (S.tab === "tabellen") { const y = scrollY; renderTabellen(); scrollTo(0, y); } };
  const head = (t) => `<div class="irrhead"><b>${t}</b><select id="irrg">${[["all", "Всички 127"], ["A–B–A", "A–B–A (fahren – fuhr – gefahren)"], ["A–B–B", "A–B–B (bleiben – blieb – geblieben)"], ["A–B–C", "A–B–C (singen – sang – gesungen)"]].map(([v, l]) => `<option value="${v}" ${irrGrp === v ? "selected" : ""}>${l}</option>`).join("")}</select><button class="irrx" id="irrclose">✕</button></div>`;
  const wire = (restart) => { ov.querySelector("#irrclose").onclick = close; ov.querySelector("#irrg").onchange = (e) => { irrGrp = e.target.value; restart(); }; };
  if (mode === "cards") {
    let q = irrPool(true), i = 0, flip = false, rev = false, done = 0;
    const draw = () => { const r = q[i]; if (!r) { ov.innerHTML = `<div class="irrbox">${head("🃏 Карти")}<div class="irrend"><div class="big">🎉</div><p>Мина всички карти (${done}).</p><button class="btn primary" id="irragain">Още веднъж</button> <button class="btn" id="irrt">✍️ Сега се тествай</button></div></div>`; wire(start); ov.querySelector("#irragain").onclick = start; ov.querySelector("#irrt").onclick = () => irrOpen("test"); return; }
      const p = irrProg()[r[1]] || 0;
      ov.innerHTML = `<div class="irrbox">${head("🃏 Карти")}<div class="irrmeta">${i + 1} / ${q.length} · <label><input type="checkbox" id="irrrev" ${rev ? "checked" : ""}> започвай от българския</label></div>
        <div class="irrcard ${flip ? "flip" : ""}" id="irrcard"><div class="grp">${r[0]}</div>
        ${flip ? `<div class="f3">${r[1]} <i>–</i> ${r[2]} <i>–</i> ${r[3]}</div><div class="bgm">${esc(r[4])}</div><button class="btn" id="irrsay">🔊 Чуй</button>` : `<div class="q">${rev ? esc(r[4]) : r[1]}</div><div class="hint">${rev ? "Кажи си на ум: инфинитив – Präteritum – Perfekt" : "Кажи си: Präteritum, Perfekt и какво значи"}</div><div class="tap">цъкни, за да обърнеш (интервал)</div>`}
        ${p >= 2 ? `<div class="known">✓ знаеш го</div>` : ""}</div>
        ${flip ? `<div class="irrbtns"><button class="btn bad" id="irrno">✗ Не го знаех</button><button class="btn ok" id="irryes">✓ Знаех го</button></div>` : ""}</div>`;
      wire(start); ov.querySelector("#irrrev").onchange = (e) => { rev = e.target.checked; draw(); };
      ov.querySelector("#irrcard").onclick = (e) => { if (e.target.id === "irrsay") return; if (!flip) { flip = true; draw(); speak(irrForms(r).replace(/ist\/hat/, "hat")); } };
      if (flip) { ov.querySelector("#irrsay").onclick = () => speak(irrForms(r).replace(/ist\/hat/, "hat"));
        ov.querySelector("#irryes").onclick = () => ans(true); ov.querySelector("#irrno").onclick = () => ans(false); } };
    const ans = (ok) => { const r = q[i]; irrSet(r, ok); if (!ok) q.splice(Math.min(i + 4, q.length), 0, r); else done++; i++; flip = false; draw(); };
    const start = () => { q = irrPool(true); i = 0; flip = false; done = 0; draw(); };
    document.onkeydown = (e) => { if (e.key === "Escape") close(); else if (e.key === " " && !flip && q[i]) { e.preventDefault(); flip = true; draw(); speak(irrForms(q[i]).replace(/ist\/hat/, "hat")); } else if (flip && (e.key === "1" || e.key === "ArrowLeft")) ans(false); else if (flip && (e.key === "2" || e.key === "ArrowRight")) ans(true); };
    draw(); return;
  }
  // ТЕСТ: всичко трябва да е вярно — Präteritum, Perfekt (hat/ist + Partizip), значение (или инфинитив)
  let n = 10, q = [], i = 0, score = 0, wrong = [], checked = null;
  const setup = () => { document.onkeydown = (e) => { if (e.key === "Escape") close(); };
    const p = irrProg(), all = IRR127.filter((r) => irrGrp === "all" || r[0].startsWith(irrGrp)), kn = all.filter((r) => irrKnown(r, p)).length;
    ov.innerHTML = `<div class="irrbox">${head("✍️ Тест")}<div class="irrend"><p>Във всеки въпрос пишеш <b>Präteritum</b>, <b>Perfekt</b> (hat/ist + Partizip II) и <b>значението на български</b>. Понякога ти давам българското — тогава пишеш и инфинитива.</p>
      <p>Знаеш <b>${kn}</b> от ${all.length} в тази група (глагол е „научен“ след 2 верни поред).</p>
      <div class="irrn">${[10, 20, 40, "all"].map((v) => `<button class="btn ${v === n ? "primary" : ""}" data-n="${v}">${v === "all" ? "Всички (" + all.length + ")" : v + " въпроса"}</button>`).join("")}</div>
      <button class="btn" data-n="new">Само тези, които още не знам</button></div></div>`;
    wire(setup); ov.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { const v = b.dataset.n; q = v === "new" ? irrPool(true) : irrPool(false); if (v !== "all" && v !== "new") q = q.slice(0, +v); begin(); })); };
  const begin = () => { i = 0; score = 0; wrong = []; q = q.map((r) => [r, Math.random() < 0.3]); draw(); };
  const draw = () => { if (i >= q.length) return end(); const [r, fromBg] = q[i]; checked = null;
    ov.innerHTML = `<div class="irrbox">${head("✍️ Тест")}<div class="irrmeta">${i + 1} / ${q.length} · верни ${score}</div>
      <div class="irrq"><div class="q">${fromBg ? esc(r[4]) : r[1]}</div><div class="hint">${fromBg ? "Какъв е глаголът на немски и трите му форми?" : "Präteritum, Perfekt и значение"}</div></div>
      <div class="irrform">${fromBg ? `<label>Infinitiv<input id="f-inf" autocomplete="off" autocapitalize="off" spellcheck="false"></label>` : ""}
      <label>Präteritum (er …)<input id="f-pr" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      <label>Perfekt (er …) — напр. <i>hat gegessen</i><input id="f-pf" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
      ${fromBg ? "" : `<label>Значение на български<input id="f-bg" autocomplete="off"></label>`}</div>
      <div id="irrres"></div><div class="irrbtns"><button class="btn primary" id="irrgo">Провери (Enter)</button></div></div>`;
    wire(setup); const ins = [...ov.querySelectorAll(".irrform input")]; ins[0].focus();
    ins.forEach((el, k) => (el.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); if (checked) next(); else if (k < ins.length - 1 && !el.value.trim()) ins[k + 1].focus(); else if (k < ins.length - 1 && !ins[k + 1].value) ins[k + 1].focus(); else check(); } }));
    ov.querySelector("#irrgo").onclick = () => (checked ? next() : check()); };
  const check = () => { const [r, fromBg] = q[i], v = (id) => (ov.querySelector(id)?.value || "").trim();
    const part = r[3].split(" ")[1], aux = r[3].split(" ")[0].split("/");
    const pf = v("#f-pf").replace(/^(er|sie|es)\s+/i, ""), pr = v("#f-pr").replace(/^(er|sie|es)\s+/i, "");
    const res = [];
    if (fromBg) res.push(["Infinitiv", CK.checkDe(v("#f-inf"), r[1]).ok, r[1]]);
    res.push(["Präteritum", CK.checkDe(pr, r[2]).ok, r[2]]);
    res.push(["Perfekt", aux.some((a) => CK.checkDe(pf, `${a} ${part}`).ok), aux.join("/") + " " + part]);
    if (!fromBg) res.push(["Значение", irrBgOk(v("#f-bg"), r[4]), r[4]]);
    const ok = res.every((x) => x[1]); checked = { ok, res }; if (ok) score++; else wrong.push(r); irrSet(r, ok);
    ov.querySelectorAll(".irrform input").forEach((el, k) => { el.classList.add(res[k][1] ? "good" : "badf"); el.readOnly = true; });
    ov.querySelector("#irrres").innerHTML = `<div class="irrfb ${ok ? "ok" : "no"}">${ok ? "✓ Браво — всичко е вярно!" : "✗ Почти. Ето правилното:"}
      <div class="f3">${r[1]} – ${r[2]} – ${r[3]}</div><div>${esc(r[4])} · <span class="muted">${r[0]}</span></div>
      ${ok ? "" : `<ul>${res.filter((x) => !x[1]).map((x) => `<li>${x[0]}: <b>${esc(x[2])}</b></li>`).join("")}</ul>${res.some((x) => x[0] === "Значение" && !x[1]) && res.filter((x) => !x[1]).length === 1 ? `<button class="btn" id="irrown">Значението ми е вярно (друга дума)</button>` : ""}`}</div>`;
    const own = ov.querySelector("#irrown"); if (own) own.onclick = () => { score++; wrong.pop(); irrSet(r, true); own.outerHTML = "<span class='muted'>✓ зачетено</span>"; };
    ov.querySelector("#irrgo").textContent = "Напред (Enter)"; ov.querySelector("#irrgo").focus(); speak(`${r[1]}, ${r[2]}, ${aux[0]} ${part}`); };
  const next = () => { i++; draw(); };
  const end = () => { const pc = Math.round((100 * score) / q.length);
    ov.innerHTML = `<div class="irrbox">${head("✍️ Тест")}<div class="irrend"><div class="big">${pc >= 90 ? "🏆" : pc >= 60 ? "👍" : "💪"}</div><p><b>${score} от ${q.length}</b> (${pc}%)</p>
      ${wrong.length ? `<p>Сгреши тези — повтори ги:</p><table class="g tbx">${wrong.map((r) => `<tr><td>${r[1]} – ${r[2]} – ${r[3]}</td><td>${esc(r[4])}</td></tr>`).join("")}</table><button class="btn primary" id="irrrep">Повтори само грешките</button>` : `<p>Без грешка! 🎉</p>`}
      <button class="btn" id="irrnew">Нов тест</button> <button class="btn" id="irrcl">Затвори</button></div></div>`;
    wire(setup); const rp = ov.querySelector("#irrrep"); if (rp) rp.onclick = () => { q = shuffle(wrong.slice()); begin(); };
    ov.querySelector("#irrnew").onclick = setup; ov.querySelector("#irrcl").onclick = close; };
  setup();
}
