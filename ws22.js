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
