// ───────── урок 22: Wechselpräpositionen с обяснение ЗАЩО dem / den / der при всеки отговор ─────────
const ART_DAT = { der: "dem", die: "der", das: "dem", pl: "den" }, ART_AKK = { der: "den", die: "die", das: "das", pl: "die" };
const CTR = (p, a) => ({ "in dem": "im", "an dem": "am", "in das": "ins", "an das": "ans" }[`${p} ${a}`] || `${p} ${a}`);
const GNAME = { der: "мъжки род", die: "женски род", das: "среден род", pl: "мн.ч." };
// обяснението: защо точно този член
function whyWW(kind, p, g, noun, verb) {
  const dat = kind === "wo", a = dat ? ART_DAT[g] : ART_AKK[g], c = CTR(p, a);
  const base = `${g === "pl" ? "die" : g} ${noun}`;
  const head = dat ? `<b>Wo?</b> — нищо не се движи (<i>${verb}</i> = стои/лежи/виси) → <b>Dativ</b>.` : `<b>Wohin?</b> — има движение, някой слага нещо (<i>${verb}</i>) → <b>Akkusativ</b>.`;
  const change = dat ? { der: "der → <b>dem</b>", die: "die → <b>der</b>", das: "das → <b>dem</b>", pl: "die → <b>den</b> (+n)" }[g] : { der: "der → <b>den</b> (само мъжкият се променя)", die: "die → <b>die</b> (не се променя)", das: "das → <b>das</b> (не се променя)", pl: "die → <b>die</b>" }[g];
  return `${head} ${base} (${GNAME[g]}): ${change} → <b>${c} ${noun}</b>.${c !== `${p} ${a}` ? ` (${p} ${a} = <b>${c}</b>)` : ""}`;
}
// листът от учебника (снимката): ляво wo?, дясно wohin? с местоимение
const MARIE = [
  ["Teppich", "der", "liegt", "auf", "Fußboden", "der", "hängt", "an", "Wand", "die"], ["Stehlampe", "die", "steht", "neben", "Bett", "das", "stellt", "neben", "Sofa", "das"],
  ["Zeitung", "die", "liegt", "auf", "Küchentisch", "der", "legt", "auf", "Fußboden", "der"], ["Spiegel", "der", "hängt", "in", "Bad", "das", "hängt", "in", "Flur", "der"],
  ["Telefon", "das", "steht", "in", "Wohnzimmer", "das", "stellt", "neben", "Bett", "das"], ["Sessel", "der", "steht", "neben", "Fenster", "das", "stellt", "vor", "Fernseher", "der"],
  ["Kleid", "das", "liegt", "auf", "Bett", "das", "hängt", "in", "Schrank", "der"], ["Bild", "das", "hängt", "über", "Sofa", "das", "hängt", "über", "Schreibtisch", "der"],
  ["Blumentopf", "der", "steht", "neben", "Tür", "die", "stellt", "vor", "Fenster", "das"], ["Hocker", "der", "steht", "neben", "Sofa", "das", "stellt", "vor", "Sessel", "der"],
  ["Kühlschrank", "der", "steht", "in", "Küche", "die", "stellt", "in", "Wohnzimmer", "das"], ["Computer", "der", "steht", "auf", "Schreibtisch", "der", "stellt", "auf", "Kommode", "die"]];
const PR22 = { der: "ihn", die: "sie", das: "es", pl: "sie" };
const marieItems = () => MARIE.flatMap(([o, g, v1, p1, n1, g1, v2, p2, n2, g2]) => [
  [`${cap(g)} ${o} ${v1} (${p1}, ${n1}).`, `${cap(g)} ${o} ${v1} ${CTR(p1, ART_DAT[g1])} ${n1}.`, [], whyWW("wo", p1, g1, n1, v1)],
  [`Marie ${v2} (${p2}, ${n2}). (${g} ${o} → местоимение)`, `Marie ${v2} ${PR22[g]} ${CTR(p2, ART_AKK[g2])} ${n2}.`, [`Marie ${v2} ${PR22[g]} ${p2} ${ART_AKK[g2]} ${n2}.`], whyWW("wohin", p2, g2, n2, v2) + ` ${g} ${o} → <b>${PR22[g]}</b> (Akkusativ).`]]);
// безкраен генератор: предмет × предлог × място, wo? или wohin?
const OBJ22 = [["Buch", "das", "l"], ["Flasche", "die", "s"], ["Lampe", "die", "h"], ["Bild", "das", "h"], ["Teppich", "der", "l"], ["Vase", "die", "s"], ["Brief", "der", "l"], ["Stuhl", "der", "s"], ["Spiegel", "der", "h"], ["Tasse", "die", "s"],
  ["Socken", "pl", "l"], ["Schlüssel", "der", "l"], ["Handy", "das", "l"], ["Pflanze", "die", "s"], ["Uhr", "die", "h"], ["Kleid", "das", "h"], ["Laptop", "der", "s"], ["Tennisschläger", "der", "l"], ["Käfig", "der", "h"], ["Pfanne", "die", "s"]];
const PLC22 = [["Tisch", "der"], ["Schrank", "der"], ["Regal", "das"], ["Sofa", "das"], ["Bett", "das"], ["Fenster", "das"], ["Wand", "die"], ["Tür", "die"], ["Kommode", "die"], ["Schreibtisch", "der"], ["Kühlschrank", "der"], ["Schublade", "die"], ["Sessel", "der"], ["Fußboden", "der"], ["Küche", "die"], ["Flur", "der"], ["Mikrowelle", "die"], ["Spiegel", "der"]];
const VB22 = { s: ["steht", "stelle"], l: ["liegt", "lege"], h: ["hängt", "hänge"] };
function prepFor(t, plc) { if (t === "h") return rnd(["an", "über", "neben"]); if (["Schrank", "Kühlschrank", "Schublade", "Küche", "Flur", "Mikrowelle", "Regal"].includes(plc)) return rnd(["in", "in", "neben", "vor"]); if (["Wand", "Tür", "Fenster"].includes(plc)) return rnd(["an", "vor", "neben"]); return rnd(["auf", "unter", "neben", "vor", "hinter"]); }
function genWW22() { return [...Array(10)].map(() => { const [o, g, t] = rnd(OBJ22); let [n, gn] = rnd(PLC22); if (n === o) [n, gn] = ["Tisch", "der"]; const p = prepFor(t, n), wo = Math.random() < 0.5, pl = g === "pl", sg = pl ? "die" : g;
  if (wo) { const v = VB22[t][0].replace(/t$/, pl ? "en" : "t").replace(/ngen$/, "ngen"), vv = pl ? { s: "stehen", l: "liegen", h: "hängen" }[t] : VB22[t][0];
    return [`${cap(sg)} ${o} ${vv} ___ ${n}. (wo? · ${p} · ${gn} ${n})`, `${CTR(p, ART_DAT[gn])}`, [`${p} ${ART_DAT[gn]}`], whyWW("wo", p, gn, n, vv)]; }
  const v = VB22[t][1]; return [`Ich ${v} ${ART_AKK[g]} ${o} ___ ${n}. (wohin? · ${p} · ${gn} ${n})`, `${CTR(p, ART_AKK[gn])}`, [`${p} ${ART_AKK[gn]}`], whyWW("wohin", p, gn, n, v)]; }); }
// цели изречения (по-трудно)
function genWW22s() { return [...Array(8)].map(() => { const [o, g, t] = OBJ22.filter((x) => x[1] !== "pl")[Math.floor(Math.random() * 19)] || OBJ22[0]; let [n, gn] = rnd(PLC22); if (n === o) [n, gn] = ["Tisch", "der"]; const p = prepFor(t, n), wo = Math.random() < 0.5;
  if (wo) { const v = VB22[t][0]; return [`${o} – ${p} – ${n} (wo? · ${g} ${o}, ${gn} ${n})`, `${cap(g)} ${o} ${v} ${CTR(p, ART_DAT[gn])} ${n}.`, [], whyWW("wo", p, gn, n, v)]; }
  const v = VB22[t][1]; return [`ich – ${o} – ${p} – ${n} (wohin? · ${g} ${o}, ${gn} ${n})`, `Ich ${v} ${ART_AKK[g]} ${o} ${CTR(p, ART_AKK[gn])} ${n}.`, [`Ich ${v} ${ART_AKK[g]} ${o} ${p} ${ART_AKK[gn]} ${n}.`], whyWW("wohin", p, gn, n, v)]; }); }
// упътване
const WEG = [["Gehen Sie ___! (направо)", "geradeaus"], ["An der Kreuzung gehen Sie nach ___. (наляво)", "links"], ["An der Ampel biegen Sie ___ ab. (надясно)", "rechts"], ["Nehmen Sie die zweite ___ links. (пресечка)", "Querstraße"],
  ["Am ___ gehen Sie nach rechts. (фонтан)", "Brunnen"], ["Fahren Sie bis zum ___. (кръгово)", "Kreisverkehr"], ["___ Sie die Straße! (пресечете)", "Überqueren"], ["Wie komme ich ___? (дотам)", "dorthin"], ["Ist es ___? (далеч)", "weit"], ["Sie sind ___ fünf Minuten da. (след)", "in"],
  ["Gehen Sie ___ Fuß. (пеша)", "zu"], ["An der Kreuzung biegen Sie links ___. (abbiegen)", "ab"], ["Der Bahnhof ist ___ der Ampel. (до/при, Dativ)", "an"], ["Das Rathaus ist ___ Hauptbahnhof. (до, an dem)", "am"], ["Wir treffen uns am ___. (главен вход)", "Haupteingang"]];
const WS22 = [
  { id: "k7marie", src: "A", lesson: 22, topic: "wohnen7", title: "Der Teppich liegt … / Marie hängt ihn … (wo? / wohin?)", instr: "Ляво: wo? → Dativ (auf dem …). Дясно: wohin? → Akkusativ + местоимение (Marie hängt ihn an die Wand).", ex: ["Der Teppich liegt (auf, Fußboden).", "Der Teppich liegt auf dem Fußboden."], items: marieItems() },
  { id: "ww22", src: "∞", lesson: 22, topic: "wohnen7", title: "Безкрайно: im / in den / auf dem / auf den …", instr: "Напиши предлога + члена (слят, ако може: im, ins, am, ans). Под всеки отговор пише ЗАЩО.", gen: genWW22 },
  { id: "ww22s", src: "∞", lesson: 22, topic: "wohnen7", title: "Безкрайно: цели изречения wo?/wohin?", instr: "wo? → steht/liegt/hängt + Dativ · wohin? → Ich stelle/lege/hänge … + Akkusativ.", gen: genWW22s },
  { id: "weg22", src: "∞", lesson: 22, topic: "wohin", title: "Wie komme ich dorthin? (упътване)", instr: "Напиши липсващата дума.", gen: () => shuffle(WEG).slice(0, 10) },
];
WS.push(...WS22);
// и старите листове с wo/wohin получават обяснение „защо“
(() => { const m = WS.find((w) => w.id === "k7c2"); if (m) { const g0 = m.gen; m.gen = () => g0().map(([p, a, al]) => { const mm = p.match(/\((\w+) · (der|die|das) ([^)]+)\)/); return [p, a, al || [], mm ? whyWW("wo", mm[1], mm[2] === "die" && /n$/.test(mm[3]) && /Bücher|Gardinen/.test(mm[3]) ? "pl" : mm[2], mm[3], "ist") : ""]; }); } })();
// Hausordnung: man darf / man muss / man darf nicht
const HO = [["Im Treppenhaus ___ man nicht rauchen.", "darf"], ["Nach 22 Uhr ___ man leise sein.", "muss"], ["Auf dem Balkon ___ man nicht grillen.", "darf"], ["Die Haustür ___ man abends abschließen.", "muss"], ["Man ___ das Treppenhaus sauber halten.", "muss"],
  ["Im Hof ___ die Kinder spielen.", "dürfen"], ["Fahrräder ___ man im Keller abstellen.", "kann"], ["Man ___ den Hausmüll in die Tonne werfen.", "muss"], ["Tagsüber ___ man Klavier üben.", "darf"], ["Nachts ___ man keine laute Musik hören.", "darf"],
  ["Jede Woche ___ eine Familie die Treppe reinigen.", "muss"], ["Haustiere ___ man nur mit Erlaubnis haben.", "darf"]];
WS.push({ id: "haus22", src: "∞", lesson: 22, topic: "modal", title: "Die Hausordnung: man muss / man darf", instr: "Напиши muss, darf, dürfen или kann. „darf nicht“ = забранено, „muss“ = задължително.", gen: () => shuffle(HO).slice(0, 10) });

// ───────── урок 23: Kapitel 7 Teil A/B + въпроси с wo(r) + предлог ─────────
const K7A = {
  a9: [["Damit kann man in die dritte Etage fahren.", "der Fahrstuhl"], ["Dort kann man in der Sonne sitzen oder andere Menschen beobachten.", "der Balkon"], ["Das kann man aufmachen. Dann kommt frische Luft ins Zimmer.", "das Fenster"], ["Dort können die Kinder spielen.", "der Spielplatz"],
    ["Das muss man öffnen. Dann kann man in die Wohnung gehen.", "die Wohnungstür", ["die Haustür"]], ["Dort wartet man auf den Bus.", "die Bushaltestelle"], ["Dort fahren Autos.", "die Straße"], ["Dort kann man sehr gut Weinflaschen lagern.", "der Keller"], ["Dort kann man sein Auto parken.", "der Parkplatz"]],
  a11: [["Sie ___ ein großes Bad und ein sehr schönes helles Wohnzimmer. (haben)", "hat"], ["Die Wohnung ___ wirklich traumhaft! (sein)", "ist"], ["Sie können die Wohnung morgen ___. (besichtigen)", "besichtigen"], ["Wie hoch ___ die Miete? (sein)", "ist"], ["Die Wohnung ___ 600 Euro ohne Nebenkosten. (kosten)", "kostet"],
    ["Die Gesamtmiete ___ 750 Euro. (betragen)", "beträgt"], ["Die Wohnung hat drei Zimmer und ___ im Zentrum. (liegen)", "liegt"], ["Ich ___ keine Kinder … (haben)", "habe"], ["… und ich ___ nicht am Stadtrand wohnen. (möchten)", "möchte"], ["Mir ___ die Wohnung nicht. (gefallen)", "gefällt"], ["Ich ___ lieber auf ein anderes Angebot. (warten)", "warte"], ["Ich ___ Sie wieder ___. (anrufen)", "rufe an"], ["In der Goldschmiedstraße ___ eine Wohnung frei. (sein)", "ist"]],
  a14: [["Wohnzimmer – groß: Das Wohnzimmer in der A.-Str. ist groß. Das in der W.-Str. ist noch ___.", "größer"], ["Küchenmöbel – modern: … sind noch ___.", "moderner"], ["Gästezimmer – hell: … ist noch ___.", "heller"], ["Schlafzimmer – ruhig: … ist noch ___.", "ruhiger"], ["Arbeitszimmer – schön: … ist noch ___.", "schöner"], ["Aussicht – gut: … ist noch ___.", "besser"], ["Bad – klein: … ist noch ___.", "kleiner"]],
  a21: [["Bitte setzt euch doch auf ___ Sofa.", "das"], ["Ich stelle die Blumen gleich in ___ Vase.", "die"], ["Legst du die Bücher bitte auf ___ Schreibtisch?", "den"], ["Warum hast du das schöne Bild in ___ Küche gehängt?", "die"], ["Stellt ihr das Geschirr bitte in ___ Geschirrspüler?", "den"], ["Hast du das Auto in ___ Garage gefahren?", "die"], ["Ich lege meinen Stift immer neben ___ Computer.", "den"],
    ["Stell den kleinen Tisch bitte zwischen ___ Stühle.", "die"], ["Bitte setz dich auf ___ blauen Stuhl.", "den"], ["Kommst du mit in ___ Garten?", "den"], ["Nein, ich gehe in ___ Keller.", "den"], ["Du musst die Milch in ___ Kühlschrank stellen.", "den"], ["Kannst du die Lampe bitte neben ___ Bett stellen?", "das"], ["Ich lege die Konzertkarten auf ___ Kommode.", "die"], ["Ich hänge das Kleid in ___ Schrank.", "den"]],
  a31: [["die Kinder – im Hof – Fußball spielen – dürfen? (въпрос)", "Dürfen die Kinder im Hof Fußball spielen?"], ["Martin – keinen Alkohol – trinken – dürfen", "Martin darf keinen Alkohol trinken."], ["ich – das Fenster – öffnen – dürfen? (въпрос)", "Darf ich das Fenster öffnen?"], ["wir – unseren Hund – mitbringen – dürfen? (въпрос)", "Dürfen wir unseren Hund mitbringen?"],
    ["Susanne – noch nicht – Auto fahren – dürfen", "Susanne darf noch nicht Auto fahren."], ["die Mieter – keine laute Musik – hören – dürfen", "Die Mieter dürfen keine laute Musik hören."], ["man – rauchen – hier – dürfen? (въпрос)", "Darf man hier rauchen?"]],
  b3: [["in der Regel = ?", "im Durchschnitt"], ["allein lebende Menschen = ?", "Singles"], ["zum Beispiel = ?", "beispielsweise"], ["das heißt = ?", "das bedeutet"], ["Eigentümer = ?", "Besitzer"], ["etwa = ?", "ungefähr"]],
  b4: [["Ungefähr 37 % dieser Haushalte sind Einpersonenhaushalte, ___, in der Wohnung lebt nur eine Person. (т.е.)", "das heißt", ["das bedeutet"]], ["50 % der Bewohner in deutschen Großstädten sind ___. (живеят сами)", "Singles"],
    ["In anderen Staaten sind mehr als die Hälfte der Bewohner ___. (собственици)", "Eigentümer", ["Besitzer"]], ["Mieter in Deutschland wohnen ___ zwölf Jahre in einer Wohnung. (средно)", "im Durchschnitt", ["in der Regel"]], ["In Deutschland gibt es ___ 36 Millionen Haushalte. (около)", "ungefähr", ["etwa"]]],
};
// въпроси: неща → wo(r) + предлог; хора → предлог + wen/wem
// [глагол, предлог, падеж, изречение за нещо, изречение за човек, въпрос ({W} = въпросителната част)]
const WOF = [["warten auf", "auf", "A", "Ich warte auf den Bus.", "Ich warte auf meinen Freund.", "{W} wartest du?"], ["fragen nach", "nach", "D", "Ich frage nach dem Weg.", "Ich frage nach dem Lehrer.", "{W} fragst du?"],
  ["sich vorbereiten auf", "auf", "A", "Ich bereite mich auf die Prüfung vor.", "Ich bereite mich auf meine Gäste vor.", "{W} bereitest du dich vor?"], ["denken an", "an", "A", "Ich denke an den Urlaub.", "Ich denke an meine Mutter.", "{W} denkst du?"],
  ["sprechen über", "über", "A", "Ich spreche über das Wetter.", "Ich spreche über meinen Chef.", "{W} sprichst du?"], ["fahren mit", "mit", "D", "Ich fahre mit dem Zug.", "Ich fahre mit meinem Bruder.", "{W} fährst du?"],
  ["sich freuen auf", "auf", "A", "Ich freue mich auf das Wochenende.", "Ich freue mich auf meine Freundin.", "{W} freust du dich?"], ["sich interessieren für", "für", "A", "Ich interessiere mich für Musik.", "Ich interessiere mich für die neue Kollegin.", "{W} interessierst du dich?"],
  ["träumen von", "von", "D", "Ich träume von einem Haus.", "Ich träume von meiner Freundin.", "{W} träumst du?"], ["telefonieren mit", "mit", "D", "Ich telefoniere mit dem Handy.", "Ich telefoniere mit meiner Oma.", "{W} telefonierst du?"],
  ["sich ärgern über", "über", "A", "Ich ärgere mich über den Lärm.", "Ich ärgere mich über den Nachbarn.", "{W} ärgerst du dich?"], ["spielen mit", "mit", "D", "Ich spiele mit dem Ball.", "Ich spiele mit meinem Sohn.", "{W} spielst du?"]];
const woW = (p) => "wo" + (/^[aeiouäöü]/.test(p) ? "r" : "") + p;
function genWoFrage() { return shuffle(WOF).slice(0, 8).map(([verb, p, c, st, sp, q]) => { const isP = Math.random() < 0.4, W = isP ? `${cap(p)} ${c === "A" ? "wen" : "wem"}` : cap(woW(p));
  const why = isP ? `За <b>човек</b> → предлог + <b>${c === "A" ? "wen (Akk)" : "wem (Dat)"}</b> = <b>${W}</b>.` : `За <b>нещо</b> → <b>wo + ${p}</b>${woW(p) !== "wo" + p ? " (вмъква се <b>r</b>, защото „" + p + "“ започва с гласна)" : ""} = <b>${W}</b>.`;
  return [`${isP ? sp : st} → Попитай (du)`, q.replace("{W}", W), [], `${verb} + ${c === "A" ? "Akkusativ" : "Dativ"}. ${why}`]; }); }
WS.push(
  { id: "k7a9", src: "A9", lesson: 23, topic: "wohnen7", title: "Welches Nomen passt? (къщата)", instr: "Напиши съществителното с члена.", ex: ["Dort kann man sein Auto parken.", "der Parkplatz"], items: K7A.a9 },
  { id: "k7a11", src: "A11", lesson: 23, topic: "wohnen7", title: "Обаждане до брокерката (глаголи)", instr: "Напиши глагола в правилната форма.", items: K7A.a11 },
  { id: "k7a14", src: "A14", lesson: 23, topic: "komparativ", title: "Vergleichen Sie die Wohnungen", instr: "Напиши сравнителната степен.", items: K7A.a14 },
  { id: "k7a21", src: "A21", lesson: 23, topic: "wohnen7", title: "Wohin? Член в Akkusativ", instr: "Напиши определителния член в Akkusativ (den / die / das / die).", ex: ["Ich hänge das Kleid in ___ Schrank.", "den"], items: K7A.a21.map(([p, a]) => { const n = (p.split("___ ")[1] || "").split(/[ .?]/).filter(Boolean).slice(0, 2).join(" "); return [p, a, [], `<b>Wohin?</b> (движение) → Akkusativ. ${a === "den" ? "Мъжки род: der → <b>den</b>." : a === "die" ? "Женски род или мн.ч.: die → <b>die</b> (не се променя)." : "Среден род: das → <b>das</b> (не се променя)."}`]; }) },
  { id: "k7a31", src: "A31", lesson: 23, topic: "modal", title: "Bilden Sie Sätze mit dürfen", instr: "Подреди изречението (dürfen на 2-ро място, при въпрос — 1-во).", items: K7A.a31 },
  { id: "k7b3", src: "B3", lesson: 23, topic: "wohnen7", title: "Синоними (Teil B)", instr: "Напиши думата със същото значение.", items: K7A.b3 },
  { id: "k7b4", src: "B4", lesson: 23, topic: "wohnen7", title: "Wie wohnen die Deutschen? (думи от текста)", instr: "Попълни думата/израза.", items: K7A.b4 },
  { id: "wofrage", src: "∞", lesson: 23, topic: "wofragen", title: "Womit? Wonach? Worauf? / Mit wem? Auf wen?", instr: "Задай въпроса с du. За нещо → wo(r)+предлог, за човек → предлог + wen/wem.", ex: ["Ich warte auf den Bus. → Попитай", "Worauf wartest du?"], gen: genWoFrage },
);
GRAMMAR.push({ id: "wofragen", title: "Womit? Worauf? Wonach? — въпроси с предлог", icon: "❓", html: `
<p>Много глаголи вървят с определен предлог: <i>warten <b>auf</b>, fragen <b>nach</b>, fahren <b>mit</b></i>. Когато питаш, въпросът зависи от това дали питаш за <b>нещо</b> или за <b>човек</b>.</p>
<table class="g"><tr><th></th><th>за нещо</th><th>за човек</th></tr>
<tr><td>правило</td><td><b>wo</b> + предлог (+ <b>r</b> пред гласна)</td><td>предлог + <b>wen</b> (Akk) / <b>wem</b> (Dat)</td></tr>
<tr><td>fahren mit</td><td><b>Womit</b> fährst du? – Mit dem Zug.</td><td><b>Mit wem</b> fährst du? – Mit meinem Sohn.</td></tr>
<tr><td>warten auf</td><td><b>Worauf</b> wartest du? – Auf den Bus.</td><td><b>Auf wen</b> wartest du? – Auf meinen Freund.</td></tr>
<tr><td>fragen nach</td><td><b>Wonach</b> fragen Sie? – Nach dem Weg.</td><td><b>Nach wem</b> fragen Sie? – Nach Frau Müller.</td></tr>
<tr><td>sich vorbereiten auf</td><td><b>Worauf</b> bereiten Sie sich vor? – Auf die Prüfung.</td><td><b>Auf wen</b>…? – Auf meine Gäste.</td></tr>
<tr><td>denken an</td><td><b>Woran</b> denkst du? – An den Urlaub.</td><td><b>An wen</b> denkst du? – An meine Mutter.</td></tr>
<tr><td>sprechen über</td><td><b>Worüber</b> sprecht ihr? – Über das Wetter.</td><td><b>Über wen</b> sprecht ihr? – Über den Chef.</td></tr></table>
<p class="tip">💡 Защо <b>r</b>? Само за да се изговаря лесно: wo + auf = <b>worauf</b>, wo + an = <b>woran</b>, wo + über = <b>worüber</b>. Пред съгласна няма r: <b>womit, wonach, wofür, wovon</b>.<br>Падежът след предлога е като винаги: mit, nach, von → Dativ; für → Akkusativ; auf/an/über при тези глаголи → Akkusativ.</p>
<h4>Как живеят германците (Teil B)</h4>
<p>im Durchschnitt = in der Regel (средно, обикновено) · das heißt = das bedeutet (тоест) · beispielsweise = zum Beispiel · der Eigentümer = der Besitzer · allein lebende Menschen = Singles · knapp 40 % = почти 40 % · <b>also</b> = значи (⚠️ не „също“!).</p>` });

// ===== Урок 24 · Kapitel 8 Teil A: werden, gratulieren zu, schenken wem? was? =====
const WERD = ["werde", "wirst", "wird", "werden", "werdet", "werden"];
const whyWerd = (i) => `<b>werden</b> е неправилен: ich werde, du <b>wirst</b>, er/sie/es <b>wird</b>, wir werden, ihr werdet, sie/Sie werden. Тук → <b>${WERD[i]}</b>.`;
const K8A2 = [["Martina ___ nächste Woche 18.", "wird", 2], ["Wann ___ du Direktor?", "wirst", 1], ["Frau Kümmel ___ Abteilungsleiterin.", "wird", 2], ["Andrea und Andreas ___ am Montag 30.", "werden", 5], ["Karl studiert Physik. Er ___ Physiker.", "wird", 2], ["Ich arbeite so fleißig, aber ich ___ nie Universitätsprofessor!", "werde", 0], ["Wann ___ du endlich Informatiker?", "wirst", 1], ["Oma ___ 80.", "wird", 2], ["Wilhelm ___ Abteilungsleiter.", "wird", 2]].map(([p, a, i]) => [p, a, [], whyWerd(i)]);
const WERD_S = [["ich", 0], ["du", 1], ["mein Bruder", 2], ["meine Tochter", 2], ["das Kind", 2], ["wir", 3], ["ihr", 4], ["meine Eltern", 5], ["Sie", 5]];
const WERD_P = ["Arzt", "Lehrerin", "Ingenieur", "Physiker", "Abteilungsleiter", "30", "18", "70 Jahre alt", "müde", "krank", "Direktor", "Informatikerin"];
function genWerden() { return shuffle(WERD_S).slice(0, 8).map(([s, i]) => { const p = rnd(WERD_P); return [`${cap(s)} ___ ${p}. (werden)`, WERD[i], [], whyWerd(i) + (/^\d/.test(p) ? " (<i>werden + число</i> = навършвам години)" : "")]; }); }
// gratulieren zu + Dativ: der/das → zum, die → zur
const ANL = [["der", "Geburtstag"], ["die", "Hochzeit"], ["die", "bestandene Deutsch-Prüfung", "bestandenen Deutsch-Prüfung"], ["die", "Beförderung"], ["der", "25. Hochzeitstag", "25. Hochzeitstag"], ["der", "Lottogewinn"], ["die", "neue Wohnung", "neuen Wohnung"], ["der", "Führerschein"], ["das", "Abitur"], ["die", "Geburt", "Geburt"], ["das", "neue Auto", "neuen Auto"], ["der", "Erfolg"], ["das", "Jubiläum"], ["die", "Prüfung"]];
const zu = (a) => (a === "die" ? "zur" : "zum");
const whyZu = (a, n) => `gratulieren / Glückwunsch <b>zu + Dativ</b>. ${a === "die" ? "die → Dativ <b>der</b>: zu der = <b>zur</b>" : `${a} → Dativ <b>dem</b>: zu dem = <b>zum</b>`}${n.includes(" ") ? ". Прилагателното в Dativ след член → <b>-en</b>." : "."}`;
const k8a3 = ANL.slice(0, 7).map(([a, n, d]) => [`${a} ${n} → Herzlichen Glückwunsch …`, `Herzlichen Glückwunsch ${zu(a)} ${d || n}!`, [`Ich gratuliere dir ${zu(a)} ${d || n}!`, `Alles Gute ${zu(a)} ${d || n}!`, `Alle guten Wünsche ${zu(a)} ${d || n}!`], whyZu(a, n)]);
function genGrat() { return shuffle(ANL).slice(0, 8).map(([a, n, d]) => { const k = rnd([["Ich gratuliere dir", "Честитя ти …"], ["Herzlichen Glückwunsch", "Сърдечни поздравления …"], ["Alles Gute", "Всичко хубаво …"], ["Ich gratuliere Ihnen", "Честитя Ви …"]]); return [`${k[0]} ___ ${d || n}! (${a} ${n})`, zu(a), [], whyZu(a, n)]; }); }
// schenken wem (Dat) was (Akk)
const DATP = { m: "ihm", f: "ihr", pl: "ihnen" };
const K8A5 = [["Was kaufst du Paul zum Geburtstag? (eine Flasche Schnaps)", "Ich kaufe ihm eine Flasche Schnaps.", "m"], ["Was schenkst du deinem Bruder zur Beförderung? (der Terminkalender)", "Ich schenke ihm einen Terminkalender.", "m"], ["Was schenkst du Nina und Johann zum 10. Hochzeitstag? (zwei Konzertkarten)", "Ich schenke ihnen zwei Konzertkarten.", "pl"], ["Was kaufst du Michael zum Geburtstag? (gar nichts)", "Ich kaufe ihm gar nichts.", "m"], ["Was schenkst du deinen Eltern zum 50. Hochzeitstag? (50 rote Rosen)", "Ich schenke ihnen 50 rote Rosen.", "pl"], ["Was schenkst du deiner Schwester zum Geburtstag? (der CD-Spieler)", "Ich schenke ihr einen CD-Spieler.", "f"], ["Was schenkst du deinem Bruder zum Führerschein? (ein Buch mit Verkehrsregeln)", "Ich schenke ihm ein Buch mit Verkehrsregeln.", "m"], ["Was kaufst du dir zum Geburtstag? (der Koffer)", "Ich kaufe mir einen Koffer.", "me"]].map(([p, a, g]) => [p, a, [], g === "me" ? "Купувам <b>на себе си</b> → Dativ на ich = <b>mir</b>. Koffer е der → Akk <b>einen</b>." : `<b>wem?</b> → Dativ: ${g === "m" ? "мъж → <b>ihm</b>" : g === "f" ? "жена → <b>ihr</b>" : "те → <b>ihnen</b>"}. <b>was?</b> → Akkusativ: der → <b>einen</b>, die → <b>eine</b>, das → <b>ein</b>. Ред: Dativ-местоимение преди нещото.`]);
const PERS_G = [["Oma", "f"], ["Opa", "m"], ["Paul", "m"], ["Christine", "f"], ["deinem Bruder", "m"], ["deiner Schwester", "f"], ["deinen Eltern", "pl"], ["Annerose und Joachim", "pl"], ["deiner Freundin", "f"], ["deinem Chef", "m"], ["Martin", "m"], ["den Kindern", "pl"]];
const GIFT = [["der", "Blumenstrauß"], ["der", "Korb mit Obst"], ["das", "Buch"], ["der", "Autoatlas"], ["die", "Vase"], ["die", "Tafel Schokolade"], ["die", "Flasche Champagner"], ["das", "Kochbuch"], ["der", "Regenschirm"], ["das", "Fahrrad"], ["die", "Sonnenbrille"], ["der", "Gartenzwerg"], ["die", "Handtasche"], ["das", "Handy"], ["der", "Fotoapparat"]];
const indef = (a) => (a === "der" ? "einen" : a === "die" ? "eine" : "ein");
function genSchenk() { return shuffle(PERS_G).slice(0, 8).map(([p, g]) => { const [a, n] = rnd(GIFT); return [`Was schenkst du ${p}? (${a} ${n})`, `Ich schenke ${DATP[g]} ${indef(a)} ${n}.`, [], `<b>wem?</b> ${p} → ${DATP[g]} (Dativ: ${g === "m" ? "мъж → ihm" : g === "f" ? "жена → ihr" : "мн.ч. → ihnen"}). <b>was?</b> ${a} ${n} → Akkusativ <b>${indef(a)}</b>${a === "der" ? " (само мъжкият род се променя: ein → einen)" : ""}.`]; }); }
const K8A7 = [["Martin", "m", "das", "Kochbuch"], ["Manfred", "m", "das", "Fahrrad"], ["Birgit", "f", "der", "Regenschirm"], ["Hermann", "m", "der", "Fotoapparat"], ["Reiner und Angela", "pl", "der", "Fernseher"], ["Werner", "m", "das", "Handy"], ["Martina", "f", "die", "Sonnenbrille"], ["Claudia", "f", "der", "Bikini"], ["Maria", "f", "die", "Handtasche"], ["Martin und Martina", "pl", "das", "Kaffeeservice"]];
const a7 = ([p, g, a, n]) => [`Was soll ich ${p} schenken? (${a} ${n})`, `Schenk ${DATP[g]} doch ${indef(a)} ${n}!`, [`Schenk ${DATP[g]} ${indef(a)} ${n}!`], `Imperativ (du): schenk(e)! · ${p} → <b>${DATP[g]}</b> (Dativ) · ${a} ${n} → <b>${indef(a)}</b> (Akkusativ). <i>doch</i> = ами, просто (съвет).`];
const K8A4 = [["Paul (Führerschein): gute Fahrt / der Autoatlas", "Ich wünsche Paul gute Fahrt und schenke ihm einen Autoatlas."], ["Christine (krank): gute Besserung / die Tafel Schokolade", "Ich wünsche Christine gute Besserung und schenke ihr eine Tafel Schokolade."], ["Annerose und Joachim (Hochzeit): ewige Liebe / die Vase", "Ich wünsche Annerose und Joachim ewige Liebe und schenke ihnen eine Vase."], ["Karl (neue Wohnung): nette Nachbarn / der Korb mit frischem Obst", "Ich wünsche Karl nette Nachbarn und schenke ihm einen Korb mit frischem Obst."], ["Wilhelm (Beförderung): viel Erfolg / die Flasche Champagner", "Ich wünsche Wilhelm viel Erfolg und schenke ihm eine Flasche Champagner."], ["Oma (Geburtstag): ein langes Leben / der Blumenstrauß", "Ich wünsche Oma ein langes Leben und schenke ihr einen Blumenstrauß."]].map(([p, a]) => [p, a, [], "wünschen и schenken: <b>wem?</b> (Dativ) + <b>was?</b> (Akkusativ). Името остава, но после → ihm / ihr / ihnen; der → einen, die → eine, das → ein."]);
WS.push(
  { id: "k8a2", src: "A2", lesson: 24, topic: "werden", title: "Ergänzen Sie werden", instr: "Напиши werden в правилната форма.", ex: ["Martina ___ nächste Woche 18.", "wird"], items: K8A2 },
  { id: "werden24", src: "∞", lesson: 24, topic: "werden", title: "werden — безкрайно", instr: "Напиши формата на werden.", ex: ["du ___ Arzt.", "wirst"], gen: genWerden },
  { id: "k8a3", src: "A3", lesson: 24, topic: "werden", title: "Formulieren Sie gute Wünsche (zum / zur)", instr: "Честитѝ: zu + Dativ → zum (der/das) или zur (die).", ex: ["der Führerschein → Herzlichen Glückwunsch …", "Herzlichen Glückwunsch zum Führerschein!"], items: k8a3 },
  { id: "zumzur24", src: "∞", lesson: 24, topic: "werden", title: "zum или zur? — безкрайно", instr: "Напиши zum или zur.", ex: ["Alles Gute ___ Hochzeit! (die Hochzeit)", "zur"], gen: genGrat },
  { id: "k8a4", src: "A4", lesson: 24, topic: "datakk", title: "Was wünschen Sie und was schenken Sie?", instr: "Напиши изречение: Ich wünsche … und schenke ihm/ihr/ihnen …", ex: ["Oma (Geburtstag): ein langes Leben / der Blumenstrauß", "Ich wünsche Oma ein langes Leben und schenke ihr einen Blumenstrauß."], items: K8A4 },
  { id: "k8a5", src: "A5", lesson: 24, topic: "datakk", title: "Antworten Sie wie im Beispiel (ihm / ihr / ihnen)", instr: "Отговори с местоимение в Dativ + подаръка в Akkusativ.", ex: ["Was schenkst du Oma zum Geburtstag? (der Gartenzwerg)", "Ich schenke ihr einen Gartenzwerg."], items: K8A5 },
  { id: "schenk24", src: "∞", lesson: 24, topic: "datakk", title: "Was schenkst du …? — безкрайно", instr: "Отговори: Ich schenke ihm/ihr/ihnen einen/eine/ein …", ex: ["Was schenkst du Opa? (der Korb mit Obst)", "Ich schenke ihm einen Korb mit Obst."], gen: genSchenk },
  { id: "k8a7", src: "A7", lesson: 24, topic: "datakk", title: "Spielen Sie kleine Dialoge (Schenk ihm doch …!)", instr: "Дай съвет: Schenk ihm/ihr/ihnen doch …!", ex: ["Was soll ich Martin schenken? (das Kochbuch)", "Schenk ihm doch ein Kochbuch!"], items: K8A7.map(a7) },
);
GRAMMAR.push({ id: "werden", title: "werden · Futur I · gratulieren zum/zur", icon: "🎂", html: `
<p><b>werden</b> = ставам. Неправилен глагол — запомни <b>du wirst, er wird</b>.</p>
<table class="g"><tr><th>ich</th><td>werde</td><th>wir</th><td>werden</td></tr><tr><th>du</th><td><b>wirst</b></td><th>ihr</th><td>werdet</td></tr><tr><th>er/sie/es</th><td><b>wird</b></td><th>sie/Sie</th><td>werden</td></tr></table>
<ul><li>професия: <i>Karl <b>wird</b> Physiker.</i> (без член!)</li><li>години: <i>Oma <b>wird</b> 80.</i> = навършва 80</li><li>състояние: <i>Es <b>wird</b> kalt.</i></li><li><b>Futur I</b> = werden + инфинитив накрая: <i>Du <b>wirst</b> hoffentlich später <b>kommen</b>.</i></li></ul>
<h4>Честитки: zu + Dativ</h4>
<table class="g"><tr><th>der/das → zu dem = <b>zum</b></th><th>die → zu der = <b>zur</b></th></tr>
<tr><td>Herzlichen Glückwunsch <b>zum</b> Geburtstag!<br>Alles Gute <b>zum</b> Führerschein!</td><td>Ich gratuliere dir <b>zur</b> Hochzeit!<br>Alles Gute <b>zur</b> Beförderung!</td></tr></table>
<p class="tip">💡 Прилагателно след zum/zur получава <b>-en</b>: zur bestandene<b>n</b> Prüfung, zur neue<b>n</b> Wohnung, zum neue<b>n</b> Auto.</p>` });
GRAMMAR.push({ id: "datakk", title: "schenken / wünschen — wem? (Dat) was? (Akk)", icon: "🎁", html: `
<p>Някои глаголи имат <b>двама</b> допълнения: <b>на кого</b> (Dativ) и <b>какво</b> (Akkusativ): schenken, kaufen, geben, wünschen, zeigen, bringen.</p>
<table class="g"><tr><th>Nominativ</th><th>verb</th><th>Dativ (wem?)</th><th>Akkusativ (was?)</th></tr>
<tr><td>Ich</td><td>schenke</td><td>meiner Tochter</td><td>ein Buch.</td></tr><tr><td>Ich</td><td>schenke</td><td><b>ihr</b></td><td>ein Buch.</td></tr><tr><td>Ich</td><td>kaufe</td><td><b>mir</b></td><td>ein neues Kleid.</td></tr><tr><td>Ich</td><td>wünsche</td><td><b>dir</b></td><td>viel Glück.</td></tr></table>
<table class="g"><tr><th>кой</th><td>ich</td><td>du</td><td>er</td><td>sie</td><td>wir</td><td>ihr</td><td>sie/Sie</td></tr><tr><th>на кого</th><td>mir</td><td>dir</td><td><b>ihm</b></td><td><b>ihr</b></td><td>uns</td><td>euch</td><td><b>ihnen</b>/Ihnen</td></tr></table>
<p>Подаръкът (Akkusativ): der → <b>einen</b>, die → eine, das → ein, мн.ч. → (без член).</p>
<p class="tip">💡 Съвет с Imperativ: <i>Was soll ich Martin schenken? — <b>Schenk ihm doch</b> ein Kochbuch!</i> (doch = ами, просто)</p>` });
