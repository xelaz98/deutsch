// ───────── ЛИСТОВЕ ЗА ВСИЧКИ УРОЦИ: Kapitel 3 и 4 (Teil C) + листове по думите на всеки урок ─────────
const AKKE = { der: ["einen", "en"], die: ["eine", "e"], das: ["ein", "es"] }; // ein + прилагателно в Akkusativ
const KEINA = { der: "keinen", die: "keine", das: "kein", pl: "keine" };
const nounOf = (de) => ITEMS.find((i) => i.type === "noun" && i.de === de && i.art);
// ── Kapitel 3, Teil C
const K3 = {};
K3.c1 = [["Niels Bohr ist ___. (dänisch, Physiker)", "ein dänischer Physiker"], ["IBM ist ___. (amerikanisch, Computerfirma)", "eine amerikanische Computerfirma"], ["Peugeot ist ___. (französisch, Auto)", "ein französisches Auto"],
  ["Plato ist ___. (griechisch, Philosoph)", "ein griechischer Philosoph"], ["Die Davidstatue von Michelangelo ist ___. (italienisch, Kunstwerk)", "ein italienisches Kunstwerk"], ["Die Ermitage ist ___. (russisch, Museum)", "ein russisches Museum"], ["Kyoto ist ___. (japanisch, Stadt)", "eine japanische Stadt"]];
const C2N = ["Wecker", "Radio", "Lampe", "Kugelschreiber", "Brille", "Drucker", "Zeitung", "Schlüssel", "Regal", "Faxgerät", "Kaffeemaschine", "Wörterbuch", "Terminkalender", "Eintrittskarte", "Computer", "Stuhl", "Tasse", "Handy"];
const C2S = [["Brauchst du", "ich brauche"], ["Braucht ihr", "wir brauchen"], ["Brauchen Sie", "ich brauche"], ["Braucht er", "er braucht"], ["Braucht sie", "sie braucht"], ["Braucht man", "man braucht"], ["Brauchen wir", "wir brauchen"]];
function genC2() { return shuffle(C2N).map(nounOf).filter(Boolean).slice(0, 10).map((it) => { const [q, a] = rnd(C2S), e = { der: "einen", die: "eine", das: "ein" }[it.art];
  return [`${q} ___ ${it.de}? – Nein, …`, `${e} – Nein, ${a} ${KEINA[it.art]} ${it.de}.`, [`${e}, Nein, ${a} ${KEINA[it.art]} ${it.de}.`]]; }); }
// по-простият вариант на C2: само отговорът
function genC2b() { return shuffle(C2N).map(nounOf).filter(Boolean).slice(0, 10).map((it) => { const [q, a] = rnd(C2S), e = { der: "einen", die: "eine", das: "ein" }[it.art];
  return [`${q} ${e} ${it.de}?`, `Nein, ${a} ${KEINA[it.art]} ${it.de}.`]; }); }
const C3P = [["Wecker", "klein"], ["Computer", "modern"], ["Zeitung", "alt"], ["Büro", "groß"], ["Computertisch", "praktisch"], ["Laptop", "preiswert"], ["Bleistift", "neu"], ["Bücherregal", "leer"], ["Wörterbuch", "neu"], ["Lampe", "schön"], ["Auto", "schnell"], ["Tasche", "groß"], ["Stuhl", "bequem"], ["Bett", "weich"], ["Fernseher", "modern"], ["Handy", "neu"]];
function genC3() { return shuffle(C3P).map(([n, a]) => [nounOf(n), a]).filter(([it]) => it && it.art !== "pl").slice(0, 10).map(([it, a]) => { const [e, end] = AKKE[it.art];
  return [`${it.de}, ${a} → Möchtest du …?`, `Möchtest du ${e} ${a}${end} ${it.de}?`]; }); }
const OPP = { neu: "alt", weich: "hart", voll: "leer", groß: "klein", interessant: "langweilig", bequem: "unbequem", schnell: "langsam", modern: "unmodern", schön: "hässlich", alt: "neu", klein: "groß", teuer: "billig" };
const C4P = [["neu", "Fernseher"], ["weich", "Bett"], ["voll", "Minibar"], ["groß", "Bad"], ["interessant", "Buch"], ["bequem", "Stuhl"], ["schnell", "Auto"], ["modern", "Lampe"], ["schön", "Zimmer"], ["klein", "Wohnung"], ["groß", "Tisch"], ["neu", "Handy"], ["modern", "Computer"], ["alt", "Fahrrad"]];
function genC4() { return shuffle(C4P).map(([a, n]) => [a, nounOf(n)]).filter(([, it]) => it && it.art !== "pl").slice(0, 8).map(([a, it]) => { const [e, end] = AKKE[it.art], k = KEINA[it.art], o = OPP[a], q = rnd(["Hast du", "Haben Sie"]);
  return [`${q} (${a}, ${it.de})? – Nein, … (${o})`, `Nein, ich habe ${k} ${a}${end} ${it.de}. Ich habe ${e} ${o}${end}.`]; }); }
const C5P = [["Sprachkurs", "interessant"], ["Zimmer", "zu klein"], ["Hotel", "unmodern"], ["Restaurant", "zu dunkel"], ["Museum", "sehr modern"], ["Frühstück", "sehr gut"], ["Bild", "sehr schön"], ["Stadt", "schön"], ["Wein", "gut"], ["Film", "langweilig"], ["Musik", "zu laut"], ["Lehrerin", "nett"], ["Wohnung", "teuer"], ["Buch", "spannend"]];
function genC5() { return shuffle(C5P).map(([n, a]) => [nounOf(n), a]).filter(([it]) => it && it.art !== "pl").slice(0, 8).map(([it, a]) => { const acc = { der: "den", die: "die", das: "das" }[it.art], nom = it.art;
  return [`Wie finden Sie ${nom} ${it.de}? (${a})`, `Ich finde ${acc} ${it.de} ${a}.`]; }); }
K3.c7 = [["das Zimmer + die Nummer", "die Zimmernummer"], ["das Zimmer + der Schlüssel", "der Zimmerschlüssel"], ["das Hotel + das Restaurant", "das Hotelrestaurant"], ["der Kredit + die Karte", "die Kreditkarte"], ["das Bier + der Garten", "der Biergarten"], ["die Musik + das Instrument", "das Musikinstrument"],
  ["die Industrie + der Roboter", "der Industrieroboter"], ["das Hotel + die Rezeption", "die Hotelrezeption"], ["die Stadt + das Zentrum", "das Stadtzentrum"], ["die Industrie + das Museum", "das Industriemuseum"], ["der Termin + der Kalender", "der Terminkalender"], ["das Telefon + die Nummer", "die Telefonnummer"], ["der Computer + das Programm", "das Computerprogramm"]];
K3.c8 = [["Theresa und ihr Mann ___ keine Kinder.", "haben"], ["Das Mozarthaus ___ bis 17 Uhr geöffnet.", "hat"], ["Viele Hotels ___ keine Zimmer mit Internetanschluss.", "haben"], ["___ ihr einen Terminkalender im Büro?", "Habt"], ["Wir ___ keine Probleme.", "haben"], ["___ Sie einen Euro?", "Haben"], ["___ du ein neues Auto?", "Hast"], ["Wo ___ du deinen Schlüssel?", "hast"], ["Ich ___ zwei Brüder.", "habe"]];
K3.c10 = [["Ich finde die Bilder sehr interessant. → die Bilder", "Akkusativ"], ["Das ist ein schöner Schreibtisch. → ein schöner Schreibtisch", "Nominativ"], ["Wir brauchen einen neuen Computer. → einen neuen Computer", "Akkusativ"], ["Besuchst du einen Deutschkurs? → einen Deutschkurs", "Akkusativ"],
  ["Mein Vater ist Arzt. → Arzt", "Nominativ"], ["Herr Müller liest die Zeitung. → die Zeitung", "Akkusativ"], ["Ich möchte ein Bier. → ein Bier", "Akkusativ"], ["Wir bezahlen das Zimmer morgen. → das Zimmer", "Akkusativ"], ["Das ist mein Radio! → mein Radio", "Nominativ"], ["Schreiben Sie eine E-Mail? → eine E-Mail", "Akkusativ"]];
K3.c10.forEach((r) => (r[2] = [r[1].slice(0, 3)]));
K3.c11 = [["trinken: ein kaltes Bier – einen Cappuccino – einen Kaffee – einen Internetanschluss – einen Tee", "einen Internetanschluss"], ["lesen: einen Fernseher – die Zeitung – ein interessantes Buch – einen Kriminalroman", "einen Fernseher"],
  ["schreiben: einen Brief – eine lange E-Mail – einen Deutschkurs – ein Computerprogramm", "einen Deutschkurs"], ["studieren: Architektur – Medizin – Informatiker – Physik – Chemie", "Informatiker"], ["bezahlen: das Hotelzimmer – eine Tasse Tee – die Eintrittskarte – das Kartoffelmuseum", "das Kartoffelmuseum"],
  ["besuchen: alte Kollegen – ein Museum – Frankfurt am Main – einen Sprachkurs – Musik", "Musik"]];
K3.c14 = [["zeigen – das Museum – viele Kunstwerke", "Das Museum zeigt viele Kunstwerke."], ["wann – das Kartoffelmuseum – öffnen? (въпрос)", "Wann öffnet das Kartoffelmuseum?"], ["einen Spaziergang – machen – wir – heute", "Wir machen heute einen Spaziergang.", ["Heute machen wir einen Spaziergang."]],
  ["das Hotel – im Zentrum – liegen", "Das Hotel liegt im Zentrum."], ["du – haben – noch etwas Zeit? (въпрос)", "Hast du noch etwas Zeit?"], ["Otto – die Erfindungen – im Deutschen Museum – bewundern", "Otto bewundert im Deutschen Museum die Erfindungen.", ["Otto bewundert die Erfindungen im Deutschen Museum."]],
  ["das Hotelzimmer – bezahlen – ich", "Ich bezahle das Hotelzimmer."]];
K3.c15 = [["Wann ___ du das Ägyptische Museum? (besuchen)", "besuchst"], ["___ dein Freund in München Medizin? (studieren)", "Studiert"], ["Ich ___ meine Brille nicht. (finden)", "finde"], ["Wo kann ich mein Auto ___? (parken)", "parken"], ["___ ihr einen Kaffee? (möchten)", "Möchtet"],
  ["___ du die Frau dort? (sehen)", "Siehst"], ["Ich ___ meine Hausaufgaben. (machen)", "mache"], ["___ du schon wieder ein Kochbuch? (lesen)", "Liest"], ["Ich ___ einen neuen Stuhl. (brauchen)", "brauche"], ["___ du die Musik? (hören)", "Hörst"], ["Wir ___ den Mann nicht. (kennen)", "kennen"],
  ["Kannst du bitte die Tür ___? (öffnen)", "öffnen"], ["___ du deinen Schlüssel? Hier ist er. (suchen)", "Suchst"], ["Marie ___ einen Tee. (trinken)", "trinkt"], ["Wo ___ es hier billige Radios? (geben)", "gibt"], ["___ du die Eintrittskarte für das Museum? (bezahlen)", "Bezahlst"]];
K3.c16 = [["noch – eine Tasse Kaffee – du", "Möchtest du noch eine Tasse Kaffee?"], ["heute – ihr – besuchen – das Kartoffelmuseum", "Möchtet ihr heute das Kartoffelmuseum besuchen?"], ["am Wochenende – fahren – Sie – nach München", "Möchten Sie am Wochenende nach München fahren?"],
  ["einen neuen Computer – du", "Möchtest du einen neuen Computer?"], ["klassische Musik – du – hören – jetzt", "Möchtest du jetzt klassische Musik hören?"], ["Sie – ein Doppelzimmer", "Möchten Sie ein Doppelzimmer?"]];
K3.c18 = [["Der Park schließt ___ neun Uhr abends.", "um"], ["Arbeiten Sie auch ___ siebzehn Uhr? (до)", "bis"], ["Das Kartoffelmuseum hat ___ 10.00 Uhr ___ 18 Uhr geöffnet.", "von bis"], ["Das Museum hat ___ Montag nicht geöffnet.", "am"], ["Unsere Mitarbeiter arbeiten täglich ___ 9.00 Uhr ___ 17.50 Uhr.", "von bis"],
  ["___ Wochenende ist niemand im Büro.", "Am"], ["Das Museum schließt ___ 19.00 Uhr.", "um"]];
K3.c19 = [["Fahrt ihr auch ___ München?", "nach"], ["Unser Hotel liegt ___ Stadtzentrum.", "im"], ["Das Museum ist nur wenige Minuten ___ Stadtzentrum entfernt.", "vom"], ["___ Deutschen Museum kann man viele technische Erfindungen bewundern.", "Im"],
  ["Unser Hotelzimmer kostet 80 Euro ___ Frühstück. (с или без)", "mit", ["ohne"]], ["Wir gehen am Nachmittag ___ Englischen Garten spazieren.", "im"], ["Der Drucker steht ___ Büro.", "im"], ["Fahren Sie morgen ___ Berlin?", "nach"]];
// ── Kapitel 4, Teil C
const K4 = {};
K4.c3 = [["Wo sind die ___? (das Weinglas)", "Weingläser"], ["Wie viele ___ brauchen wir? (die Zwiebel)", "Zwiebeln"], ["Ich nehme zum Kochen immer zwei ___. (das Küchenmesser)", "Küchenmesser"], ["Haben wir für so viele Gäste genug ___? (der Teller)", "Teller"],
  ["Für einen Obstsalat brauchen Sie zwei ___. (der Apfel)", "Äpfel"], ["… zwei ___ (die Banane)", "Bananen"], ["… und zwei ___. (die Orange)", "Orangen"], ["Er trinkt jeden Tag drei ___ Kaffee. (die Tasse)", "Tassen"], ["Ich nehme zwei ___ Schinken. (die Scheibe)", "Scheiben"],
  ["Für die Nachspeise brauchen wir vier kleine ___. (die Schüssel)", "Schüsseln"], ["Wie viele ___ isst du zum Frühstück? (das Ei)", "Eier"], ["Ich esse zum Frühstück zwei ___. (das Brötchen)", "Brötchen"], ["Ich hätte gern fünf ___ Kartoffeln. (das Kilo)", "Kilo", ["Pfund"]]];
K4.c4 = [["die Einwohner", "der Einwohner"], ["die Universitäten", "die Universität"], ["die Hochschulen", "die Hochschule"], ["die Elektrogeräte", "das Elektrogerät"], ["die Telefone", "das Telefon"], ["die Computer", "der Computer"], ["die Autos", "das Auto"], ["die Filme", "der Film"],
  ["die Jahre", "das Jahr"], ["die Theater", "das Theater"], ["die Museen", "das Museum"], ["die Bilder", "das Bild"], ["die Kunstwerke", "das Kunstwerk"], ["die Erfindungen", "die Erfindung"], ["die Städte", "die Stadt"], ["die Menschen", "der Mensch"]];
K4.c6 = [["___ Sie klassische Musik? (mögen)", "Mögen"], ["___ du gut Tennis spielen? (können)", "Kannst"], ["Ich ___ ein Pfund Erdbeeren. (möchte)", "möchte"], ["___ du noch eine Tasse Tee? (möchte)", "Möchtest"], ["Wo ___ man hier etwas essen? (können)", "kann"],
  ["Nein danke, ich ___ bitte keinen Wein mehr. (möchte)", "möchte"], ["___ ihr meinen Drucker reparieren? (können)", "Könnt"], ["Franz ___ die Rechnung nicht bezahlen. (können)", "kann"], ["Wir ___ bitte ein Zweibettzimmer. (möchte)", "möchten"], ["___ du Schokolade? (mögen)", "Magst"]];
const MOEG = ["mag", "magst", "mag", "mögen", "mögt", "mögen"], MOEG_S = [["Ich", 0, "kein Fleisch"], ["Paul", 2, "keinen Fisch"], ["Wir", 3, "Kartoffelsalat sehr"], ["Du", 1, "die neue Sekretärin"], ["Ihr", 4, "Krimis"], ["Herr Krüger", 2, "keine Tomatensuppe"], ["Fritz und Georg", 5, "Schokolade"], ["Oma", 2, "Kuchen"], ["Unsere Freunde", 5, "klassische Musik"], ["Sie (Вие)", 5, "Kaffee?"]];
function genMoegen() { return shuffle(MOEG_S).slice(0, 8).map(([s, i, r]) => { const q = /\?$/.test(r), ss = s.replace(" (Вие)", ""); return [`${s} ___ ${r.replace("?", "")}${q ? "?" : "."} (mögen)`, MOEG[i]]; }); }
K4.c10 = [["Obst – waschen", "Waschen Sie das Obst!"], ["Orangen – schälen", "Schälen Sie die Orangen!"], ["nicht mehr – rauchen", "Rauchen Sie nicht mehr!"], ["Tomaten – in kleine Stücke – schneiden", "Schneiden Sie die Tomaten in kleine Stücke!"], ["täglich – Vollkornbrot – essen", "Essen Sie täglich Vollkornbrot!"],
  ["viel Milch – trinken", "Trinken Sie viel Milch!"], ["die Suppe – mit Salz – würzen", "Würzen Sie die Suppe mit Salz!"], ["das Fenster – öffnen", "Öffnen Sie das Fenster!"], ["Kartoffeln – kochen", "Kochen Sie die Kartoffeln!"]];
K4.c12 = [["___ ihr schon mal in Italien? (sein)", "Wart"], ["Ich ___ ein sehr ruhiges Zimmer. (haben)", "hatte"], ["Wie lange ___ du in München? (sein)", "warst"], ["___ ihr einen Fernseher im Zimmer? (haben)", "Hattet"], ["Marie ___ kein Geld. (haben)", "hatte"], ["___ Sie im Deutschen Museum? (sein)", "Waren"],
  ["Ich ___ keine Zeit. (haben)", "hatte"], ["Johann ___ früher Taxifahrer. (sein)", "war"], ["Das Restaurant ___ eine große Auswahl an Fischgerichten. (haben)", "hatte"], ["Nein, wir ___ keinen Fernseher und kein Radio. (haben)", "hatten"], ["Wie viele Tage ___ Sie in London? (sein)", "waren"], ["Ich ___ Glück. (haben)", "hatte"]];
K4.c13 = [["Findest du Beate nett?", "Ja, ich finde sie nett."], ["Isst du den Fisch?", "Ja, ich esse ihn."], ["Findest du das Konzert interessant?", "Ja, ich finde es interessant."], ["Trinkst du den Kaffee noch?", "Ja, ich trinke ihn noch."], ["Kannst du den Lehrer hören?", "Ja, ich kann ihn hören."],
  ["Brauchen Sie die Dokumente noch?", "Ja, ich brauche sie noch."], ["Liest du deine E-Mails heute?", "Ja, ich lese sie heute."], ["Nehmt ihr das Zimmer?", "Ja, wir nehmen es."], ["Findest du den Salat lecker?", "Ja, ich finde ihn lecker."], ["Magst du deinen Chef?", "Ja, ich mag ihn."],
  ["Isst du deine Pommes frites noch?", "Ja, ich esse sie noch."], ["Trinkst du den Tee mit Zucker?", "Ja, ich trinke ihn mit Zucker."], ["Siehst du das alte Haus?", "Ja, ich sehe es."], ["Kennst du Frau Krause?", "Ja, ich kenne sie."], ["Hörst du die Musik?", "Ja, ich höre sie."], ["Kaufst du den Wein?", "Ja, ich kaufe ihn."], ["Besuchst du Peter heute Abend?", "Ja, ich besuche ihn heute Abend."]];
K4.c14 = [["Die Ausstellung interessiert ___ nicht.", "mich"], ["Kommt ihr ___ besuchen?", "mich"], ["___ fahre nach Italien.", "Ich"], ["Peter mag ___.", "mich"], ["Liebesromane lese ___ sehr gern.", "ich"], ["Findest du ___ schön?", "mich"], ["Hört ihr ___?", "mich"], ["Kennst du ___ nicht mehr?", "mich"], ["Brauchen Sie ___ noch?", "mich"], ["Liebst du ___?", "mich"], ["___ komme morgen.", "Ich"], ["___ esse gern Gemüse.", "Ich"]];
// ── листове по думите на всеки урок (всеки път други думи)
const lessonNouns = (id) => ITEMS.filter((i) => i.lessons.includes(id) && i.type === "noun" && ["der", "die", "das"].includes(i.art) && i.bg);
const lessonVerbs = (id) => ITEMS.filter((i) => i.lessons.includes(id) && i.type === "verb" && i.forms && !i.de.includes(" "));
const PERS6 = [["ich", 0], ["du", 1], ["er", 2], ["sie (тя)", 2], ["wir", 3], ["ihr", 4], ["sie (те)", 5], ["Sie", 5]];
const AKKV = [["Ich brauche", "Трябва ми"], ["Ich habe", "Имам"], ["Ich kaufe", "Купувам"], ["Ich suche", "Търся"], ["Ich sehe", "Виждам"], ["Wir möchten", "Искаме"]];
// n-Deklination: den Studenten, dem Herrn (Akk/Dat ед.ч.); See, Staat, Professor и Papagei не са
const NOWEAK = ["See", "Staat", "Papagei"];
function weakN(it) { return it.art !== "der" || !it.pl || NOWEAK.includes(it.de) || /or$/.test(it.de) ? it.de : it.de === "Herr" ? "Herrn" : it.pl === it.de + "n" || it.pl === it.de + "en" ? it.pl : it.de; }
function lessonSheets(id) {
  const out = [], L = LESSONS.find((l) => l.id === id), nm = id === 0 ? "Основи" : "урок " + id;
  if (lessonNouns(id).length >= 5) {
    out.push({ id: "art" + id, src: "∞", lesson: id, topic: "articles", title: `der, die или das? (${nm})`, instr: "Напиши члена: der, die или das.", auto: 1,
      gen: () => shuffle(lessonNouns(id)).slice(0, 12).map((it) => [`___ ${it.de} (${firstBg(it.bg)})`, it.art]), why: (p, a) => (typeof genderHint === "function" ? "" : "") });
    const pl = lessonNouns(id).filter((i) => i.pl && i.pl !== i.de);
    if (pl.length >= 5) out.push({ id: "pl" + id, src: "∞", lesson: id, topic: "articles", title: `Множествено число (${nm})`, instr: "Напиши мн.ч. (без члена — той е винаги die).", auto: 1, gen: () => shuffle(pl).slice(0, 10).map((it) => [`${it.art} ${it.de} → die ___`, it.pl]) });
    if (id >= 6) out.push({ id: "akk" + id, src: "∞", lesson: id, topic: "akk", title: `Akkusativ: einen, eine, ein (${nm})`, instr: "Напиши неопределителния член в Akkusativ.", auto: 1,
      gen: () => shuffle(lessonNouns(id)).slice(0, 10).map((it) => { const [v] = rnd(AKKV); return [`${v} ___ ${weakN(it)}. (${it.art})`, { der: "einen", die: "eine", das: "ein" }[it.art]]; }) });
    if (id >= 13) out.push({ id: "dat" + id, src: "∞", lesson: id, topic: "dativ", title: `Dativ: mit dem, mit der (${nm})`, instr: "Напиши члена в Dativ след mit.", auto: 1,
      gen: () => shuffle(lessonNouns(id)).slice(0, 10).map((it) => [`mit ___ ${weakN(it)} (${it.art})`, it.art === "die" ? "der" : "dem"]) });
  }
  if (lessonVerbs(id).length >= 4) out.push({ id: "konj" + id, src: "∞", lesson: id, topic: "verbs", title: `Спрежение на глаголите (${nm})`, instr: "Напиши глагола в правилната форма (Präsens).", auto: 1,
    gen: () => shuffle(lessonVerbs(id)).slice(0, 10).map((it) => { const [p, i] = rnd(PERS6), f = it.forms[i], [v, pre] = f.split(" "); return [`${p} ___ (${it.de})`, f, pre ? [v] : []]; }) });
  return out;
}
// ── уроци 1–7 (без PDF): листове по съдържанието
const L1_LAND = [["Bulgarien", "Ich komme aus Bulgarien."], ["Deutschland", "Ich komme aus Deutschland."], ["Italien", "Ich komme aus Italien."], ["Spanien", "Ich komme aus Spanien."], ["Frankreich", "Ich komme aus Frankreich."], ["der Schweiz", "Ich komme aus der Schweiz."], ["der Türkei", "Ich komme aus der Türkei."], ["Österreich", "Ich komme aus Österreich."], ["den USA", "Ich komme aus den USA."]];
const SEIN6 = ["bin", "bist", "ist", "sind", "seid", "sind"], HEISS6 = ["heiße", "heißt", "heißt", "heißen", "heißt", "heißen"], KOMM6 = ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"], WOHN6 = ["wohne", "wohnst", "wohnt", "wohnen", "wohnt", "wohnen"], HAB6 = ["habe", "hast", "hat", "haben", "habt", "haben"];
function genL1() { return [...Array(10)].map(() => { const [p, i] = rnd(PERS6), [v, f, r] = rnd([["sein", SEIN6, "aus Sofia"], ["heißen", HEISS6, "Anna"], ["kommen", KOMM6, "aus Bulgarien"], ["wohnen", WOHN6, "in Berlin"], ["sein", SEIN6, "Lehrer"]]);
  const P = p.replace(/ \(.+\)/, ""); return [`${cap(P)} ___ ${r}. (${v})`, f[i]]; }); }
const POSSL = { ich: "mein", du: "dein", er: "sein", "sie (тя)": "ihr", wir: "unser", ihr: "euer", "sie (те)": "ihr", Sie: "Ihr" };
const FAM = [["Vater", "der"], ["Mutter", "die"], ["Bruder", "der"], ["Schwester", "die"], ["Kind", "das"], ["Sohn", "der"], ["Tochter", "die"], ["Mann", "der"], ["Frau", "die"], ["Auto", "das"], ["Hund", "der"], ["Wohnung", "die"]];
function genPoss() { return [...Array(10)].map(() => { const [p] = rnd(PERS6), [n, g] = rnd(FAM), b = POSSL[p], f = g === "die" ? (b === "euer" ? "eure" : b + "e") : b; return [`___ ${n} (${p})`, f]; }); }
function genZahl() { return [...Array(10)].map(() => { const n = rnd([1 + ((Math.random() * 19) | 0), 20 + ((Math.random() * 80) | 0), 100 + ((Math.random() * 900) | 0)]); return [`${n}`, typeof num2de === "function" ? num2de(n) : String(n)]; }); }
const L5W = [["Ich bleibe zu Hause", "ich", "bin", "krank"], ["Wir gehen ins Kino", "der Film", "ist", "gut"], ["Er lernt Deutsch", "er", "will", "in Berlin arbeiten"], ["Ich trinke Kaffee", "ich", "bin", "müde"], ["Sie spielt Tennis", "sie", "hat", "heute Zeit"], ["Ich kaufe keinen Fisch", "ich", "mag", "keinen Fisch"]];
function genWeil() { return shuffle(L5W).map(([m, s, v, r]) => [`${m}. + ${cap(s)} ${v} ${r}. (weil)`, `${m}, weil ${s} ${r} ${v}.`]); }
const L6P = [["Ich komme ___ Bulgarien. (откъде?)", "aus"], ["Ich wohne ___ Berlin. (къде?)", "in"], ["Ich fahre ___ Berlin. (накъде?)", "nach"], ["Wir gehen ___ Hause. (накъде?)", "nach"], ["Wir sind ___ Hause. (къде?)", "zu"], ["Er kommt ___ der Arbeit. (откъде?)", "von"], ["Ich gehe ___ Arzt. (накъде?)", "zum"], ["Sie ist ___ Arzt. (къде?)", "beim"], ["Das Buch ist ___ dich. (за)", "für"], ["Ich trinke Kaffee ___ Zucker. (без)", "ohne"]];
const L7G = ["Fernseher", "Minibar", "Bad", "Schreibtisch", "Dusche", "Handtuch", "Telefon", "Bett", "Lampe", "Stuhl", "Radio", "Wecker", "Schrank", "Kühlschrank"];
function genGibt() { return shuffle(L7G).map(nounOf).filter(Boolean).slice(0, 10).map((it) => { const ok = Math.random() < 0.5, a = ok ? { der: "einen", die: "eine", das: "ein" }[it.art] : KEINA[it.art]; return [`Im Zimmer gibt es ___ ${it.de}. (${ok ? "+" : "−"} · ${it.art})`, a]; }); }
const MODS = [["können", ["kann", "kannst", "kann", "können", "könnt", "können"], "gut schwimmen"], ["müssen", ["muss", "musst", "muss", "müssen", "müsst", "müssen"], "heute arbeiten"], ["möchten", ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], "einen Kaffee trinken"], ["wollen", ["will", "willst", "will", "wollen", "wollt", "wollen"], "nach Italien fahren"], ["dürfen", ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"], "hier parken"], ["sollen", ["soll", "sollst", "soll", "sollen", "sollt", "sollen"], "den Chef anrufen"]];
function genModalSatz() { return [...Array(10)].map(() => { const [p, i] = rnd(PERS6), [m, f, r] = rnd(MODS), P = cap(p.replace(/ \(.+\)/, "")), parts = r.split(" "), inf = parts.pop();
  return [`${P} – ${m} – ${parts.join(" ")} – ${inf}`, `${P} ${f[i]} ${parts.join(" ")} ${inf}.`]; }); }
const WSALL = [
  { id: "l1sein", src: "∞", lesson: 1, topic: "verbs", title: "sein, heißen, kommen, wohnen", instr: "Напиши глагола в правилната форма.", ex: ["Ich ___ Anna. (heißen)", "heiße"], gen: genL1 },
  { id: "l1land", src: "∞", lesson: 1, topic: "questions", title: "Woher kommst du?", instr: "Отговори с цяло изречение: Ich komme aus …", items: L1_LAND.map(([l, a]) => [`Woher kommst du? (${l.replace(/^(der|den) /, "")})`, a]) },
  { id: "l2zahl", src: "∞", lesson: 2, topic: "numbers", title: "Числата с думи", instr: "Напиши числото с думи.", ex: ["21", "einundzwanzig"], gen: genZahl },
  { id: "l2haben", src: "∞", lesson: 2, topic: "verbs", title: "haben: ich habe, du hast …", instr: "Напиши формата на haben.", gen: () => [...Array(10)].map(() => { const [p, i] = rnd(PERS6), r = rnd(["ein Auto", "zwei Kinder", "keine Zeit", "einen Hund", "Hunger"]); return [`${cap(p.replace(/ \(.+\)/, ""))} ___ ${r}.`, HAB6[i]]; }) },
  { id: "l3poss", src: "∞", lesson: 3, topic: "pronouns", title: "mein, dein, sein, ihr … (семейство)", instr: "Напиши притежателното (Nominativ).", ex: ["___ Vater (ich)", "mein"], gen: genPoss },
  { id: "l4modal", src: "∞", lesson: 4, topic: "modal", title: "Модални глаголи: изречения", instr: "Напиши изречението: модалният глагол на 2-ро място, инфинитивът в края.", ex: ["Ich – können – gut – schwimmen", "Ich kann gut schwimmen."], gen: genModalSatz },
  { id: "l5weil", src: "∞", lesson: 5, topic: "conj", title: "weil: глаголът в края", instr: "Свържи двете изречения с weil.", gen: genWeil },
  { id: "l6praep", src: "∞", lesson: 6, topic: "praep", title: "aus, in, nach, zu, von, bei, für, ohne", instr: "Напиши предлога.", items: L6P },
  { id: "l7gibt", src: "∞", lesson: 7, topic: "hotel", title: "Im Zimmer gibt es … (Akkusativ)", instr: "+ = einen/eine/ein · − = keinen/keine/kein", gen: genGibt },
  { id: "k3c1", src: "C1", lesson: 9, topic: "adjectives", title: "Wer ist das? Was ist das? (ein + прилагателно)", instr: "Напиши ein/eine + прилагателно + съществително (Nominativ).", ex: ["Kyoto ist ___. (japanisch, Stadt)", "eine japanische Stadt"], items: K3.c1 },
  { id: "k3c2", src: "C2", lesson: 10, topic: "kein", title: "Was brauchst du? (kein …)", instr: "Отговори с „Nein, … kein…“.", ex: ["Brauchst du eine Eintrittskarte?", "Nein, ich brauche keine Eintrittskarte."], gen: genC2b },
  { id: "k3c3", src: "C3", lesson: 9, topic: "adjectives", title: "Was möchtest du? (ein + прилагателно, Akk.)", instr: "Напиши въпроса с „Möchtest du …?“.", ex: ["Wörterbuch, neu", "Möchtest du ein neues Wörterbuch?"], gen: genC3 },
  { id: "k3c4", src: "C4", lesson: 9, topic: "adjectives", title: "Was hast du? (не нов, а стар)", instr: "Отговори: Nein, ich habe kein… Ich habe ein… (противоположното).", ex: ["Hast du (neu, Fernseher)? (alt)", "Nein, ich habe keinen neuen Fernseher. Ich habe einen alten."], gen: genC4 },
  { id: "k3c5", src: "C5", lesson: 9, topic: "akk", title: "Wie finden Sie …? (den, die, das)", instr: "Отговори: Ich finde den/die/das … .", ex: ["Wie finden Sie das Bild? (sehr schön)", "Ich finde das Bild sehr schön."], gen: genC5 },
  { id: "k3c7", src: "C7", lesson: 7, topic: "komposita", title: "Сложни думи: das Hotel + das Zimmer", instr: "Напиши сложната дума с члена (членът е от последната дума).", items: K3.c7 },
  { id: "k3c8", src: "C8", lesson: 9, topic: "verbs", title: "Ergänzen Sie das Verb haben", instr: "Напиши формата на haben.", items: K3.c8 },
  { id: "k3c10", src: "C10", lesson: 9, topic: "akk", title: "Nominativ или Akkusativ?", instr: "Напиши Nominativ или Akkusativ (може и Nom/Akk).", items: K3.c10 },
  { id: "k3c11", src: "C11", lesson: 9, topic: "akk", title: "Какво НЕ може да се …?", instr: "Напиши думата, която не пасва на глагола.", ex: ["besuchen: alte Kollegen – ein Museum – Musik", "Musik"], items: K3.c11 },
  { id: "k3c14", src: "C14", lesson: 8, topic: "sentence", title: "Bilden Sie Sätze (словоред)", instr: "Подреди думите в изречение (глаголът на 2-ро място).", items: K3.c14 },
  { id: "k3c15", src: "C15", lesson: 9, topic: "stark", title: "Finden Sie das passende Verb", instr: "Напиши глагола в правилната форма.", items: K3.c15 },
  { id: "k3c16", src: "C16", lesson: 8, topic: "modal", title: "Въпроси с möchte(n)", instr: "Напиши въпроса с möchte(n).", ex: ["Sie – ein Doppelzimmer", "Möchten Sie ein Doppelzimmer?"], items: K3.c16 },
  { id: "k3c18", src: "C18", lesson: 8, topic: "zeit", title: "am, um, von … bis", instr: "Напиши предлога (два — с интервал).", items: K3.c18 },
  { id: "k3c19", src: "C19", lesson: 10, topic: "praep", title: "nach, im, vom, mit/ohne", instr: "Напиши предлога.", items: K3.c19 },
  { id: "k4c3", src: "C3", lesson: 12, topic: "articles", title: "Множествено число (кухня, храна)", instr: "Напиши мн.ч.", items: K4.c3 },
  { id: "k4c4", src: "C4", lesson: 12, topic: "articles", title: "От мн.ч. към ед.ч. (с члена)", instr: "Напиши единственото число с члена.", ex: ["die Menschen", "der Mensch"], items: K4.c4 },
  { id: "k4c5", src: "C5", lesson: 11, topic: "moegen", title: "mögen: ich mag, du magst …", instr: "Напиши формата на mögen.", gen: genMoegen },
  { id: "k4c6", src: "C6", lesson: 11, topic: "moegen", title: "mögen – können – möchte(n)", instr: "Напиши правилната форма на глагола в скобите.", items: K4.c6 },
  { id: "k4c10", src: "C10", lesson: 12, topic: "imperativ", title: "Formulieren Sie Aufforderungen (Sie)", instr: "Напиши повелително изречение със Sie.", ex: ["Kartoffeln – kochen", "Kochen Sie die Kartoffeln!"], items: K4.c10 },
  { id: "k4c12", src: "C12", lesson: 13, topic: "warhatte", title: "war или hatte? (Präteritum)", instr: "Напиши sein или haben в Präteritum.", ex: ["Wie viele Tage ___ Sie in London? (sein)", "waren"], items: K4.c12 },
  { id: "k4c13", src: "C13", lesson: 13, topic: "akkpron", title: "Замени съществителното: ihn, sie, es", instr: "Отговори с „Ja, …“ и местоимение в Akkusativ.", ex: ["Besuchst du Peter heute Abend?", "Ja, ich besuche ihn heute Abend."], items: K4.c13 },
  { id: "k4c14", src: "C14", lesson: 13, topic: "akkpron", title: "ich или mich?", instr: "Напиши ich или mich.", items: K4.c14 },
];
WS.push(...WSALL);
LESSONS.forEach((l) => WS.push(...lessonSheets(l.id)));
// всеки нов лист → и упражнение (една задача)
WS.forEach((W) => {
  const k = "ws-" + W.id; if (EX_TYPES.some((t) => t.k === k)) return;
  EX_TYPES.push({ k, skill: "Работни листове", ic: "📝", t: `${W.src} · ${W.title}`, d: W.instr, wsid: W.id, gen: () => { const its = W.gen ? W.gen() : W.items; const [p, a, alts] = rnd(its);
    return { kind: "type", mode: "use", exk: "ws:" + W.id, task: esc(W.instr), prompt: `<div class="exs">${esc(p)}</div>`, answer: a, long: a.split(" ").length > 2, check: (v) => CK.checkDe(v, a, { alts: alts || [], strict: W.strict }), say: a.split(" ").length > 2 ? a : undefined, explain: (typeof wsWhy === "function" ? wsWhy(a) : "") || "Сравни своя отговор с правилния." }; } });
});
if (typeof wrapGens === "function") wrapGens();
