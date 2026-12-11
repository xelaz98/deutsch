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
