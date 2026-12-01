// ───────── Kapitel 6 (Begegnungen A1) — работни листове като в учебника, с безброй варианти ─────────
// Всеки лист: {id, src (номер в учебника), topic (граматична тема), lesson, title, instr, ex: [пример], items или gen()}.
const K6 = {};
// A2: прилагателно → съществително (времето)
K6.a2 = [["Es ist heiß.", "die Hitze"], ["Es ist warm.", "die Wärme"], ["Es ist stürmisch.", "der Sturm"], ["Es ist neblig.", "der Nebel"], ["Es ist bewölkt.", "die Wolke", ["die Wolken"]], ["Es regnet.", "der Regen"], ["Es schneit.", "der Schnee"], ["Es ist sonnig.", "die Sonne"], ["Es ist kalt.", "die Kälte"], ["Es gibt Frost.", "der Frost"]];
// A5: wollen + zu …
const A5_LAND = ["Schweden", "Irland", "Schottland", "Tunesien", "London", "Norwegen", "Italien", "Österreich", "Deutschland", "Marokko", "Russland", "Spanien", "Griechenland", "Island", "Ägypten", "Finnland", "Portugal", "Dänemark"];
const A5_SEASON = ["im Frühling", "im Sommer", "im Herbst", "im Winter"];
const A5_WHY = [["zu kalt", "ist es dort zu kalt"], ["zu stürmisch", "ist es dort zu stürmisch"], ["zu neblig", "ist es dort zu neblig"], ["zu heiß", "ist es dort zu heiß"], ["zu warm", "ist es dort zu warm"], ["zu bewölkt", "ist es dort zu bewölkt"], ["es regnet zu viel", "regnet es dort zu viel"], ["es schneit zu viel", "schneit es dort zu viel"]];
const A5_WHO = [["Willst du", "du"], ["Wollt ihr", "ihr"], ["Wollen Sie", "Sie"]];
function genA5() { return [...Array(10)].map(() => { const [q] = rnd(A5_WHO), l = rnd(A5_LAND), s = rnd(A5_SEASON), [w, a] = rnd(A5_WHY);
  return [`${q} ${s} nach ${l} fahren? (${w})`, `Nein, ${s} ${a}!`, [`Nein, ${s} ${a.replace(" dort", "")}!`]]; }); }
// A7/C17: накъде? — предлогът
const A7_DEST = [["Spanien", "nach"], ["Portugal", "nach"], ["Japan", "nach"], ["Brasilien", "nach"], ["Italien", "nach"], ["Frankreich", "nach"], ["Südafrika", "nach"], ["Schweden", "nach"], ["Köln", "nach"], ["Paris", "nach"], ["Wien", "nach"], ["Mallorca", "nach"],
  ["die Schweiz", "in"], ["die Türkei", "in"], ["die Niederlande", "in"], ["die Vereinigten Staaten", "in"], ["die USA", "in"], ["die Berge", "in"], ["die Nordsee", "an"], ["die Ostsee", "an"], ["den Strand", "an"], ["Meer", "ans"], ["eine Insel", "auf"], ["die Insel Sylt", "auf"], ["die Kanarischen Inseln", "auf"],
  ["Oma und Opa", "zu"], ["Sabine und Klaus", "zu"], ["meiner Schwester", "zu"], ["meinem Bruder", "zu"], ["Marta", "zu"]];
const A7_SUBJ = ["Familie Breuer fährt", "Susanne möchte", "Meine Eltern reisen", "Ich fliege im Juni", "Dorothee fährt im August", "Paul will unbedingt", "Unser Chef fährt jedes Jahr", "Frau Krüger will im Januar", "Herr Schulz möchte"];
function genA7() { return shuffle(A7_DEST).slice(0, 12).map(([d, p]) => { const s = rnd(A7_SUBJ), end = /möchte|will/.test(s) ? (/fliegt|fliege/.test(s) ? " fliegen" : " fahren") : "";
  return [`${s} ___ ${d}${end}.`, p]; }); }
const A7_WHY = { nach: "държава/град/остров без член → nach", in: "държава с член, планини → in + Akk", an: "море, бряг, плаж → an + Akk", ans: "ans = an das (das Meer)", auf: "остров с член → auf + Akk", zu: "хора → zu + Dat" };
// A11: Soll ich … mitnehmen? → Ja, nimm ihn mit. / Nein, lass ihn zu Hause.
const A11_THINGS = ["Turnschuhe", "Anzug", "Nachthemd", "Kleid", "Mantel", "Regenjacke", "Sonnencreme", "Fotoapparat", "Handy", "Führerschein", "Kreditkarte", "Aspirin", "Regenschirm", "Laptop", "Pass", "Badehose", "Pullover", "Sonnenbrille", "Rucksack", "Schlafsack", "Handschuhe", "Bikini", "Koffer"];
function a11Item(name) { const it = ITEMS.find((i) => i.type === "noun" && i.de === name && i.art); if (!it) return null; const g = it.art; return { g, de: it.de, acc: { der: "den", die: "die", das: "das", pl: "die" }[g], pr: { der: "ihn", die: "sie", das: "es", pl: "sie" }[g] }; }
function genA11() { return shuffle(A11_THINGS).map(a11Item).filter(Boolean).slice(0, 10).map((x) => { const wir = Math.random() < 0.5, yes = Math.random() < 0.55;
  const q = `${wir ? "Sollen wir" : "Soll ich"} ${x.acc} ${x.de} mitnehmen? (${yes ? "+" : "−"})`, a = yes ? `Ja, ${wir ? "nehmt" : "nimm"} ${x.pr} mit.` : `Nein, ${wir ? "lasst" : "lass"} ${x.pr} zu Hause.`;
  return [q, a, yes ? [] : [`Nein, ${wir ? "lasst" : "lass"} ${x.pr} hier.`]]; }); }
// A16: Dativ — отговори
const A16_N = [["Tomatensuppe", "die", "schmecken"], ["Hotel", "das", "gefallen"], ["Bikini", "der", "passen"], ["Sonnenbrille", "die", "gefallen"], ["Schnitzel", "das", "schmecken"], ["Tasche", "die", "gehören"], ["Kaffee", "der", "schmecken"], ["Socken", "pl", "passen"], ["Bluse", "die", "stehen"], ["Wein", "der", "schmecken"],
  ["Kleid", "das", "stehen"], ["Schuhe", "pl", "gefallen"], ["Auto", "das", "gehören"], ["Pizza", "die", "schmecken"], ["Zimmer", "das", "gefallen"], ["Mantel", "der", "passen"], ["Jeans", "pl", "passen"], ["Kuchen", "der", "schmecken"]];
const A16_V = { schmecken: ["schmeckt", "schmecken"], gefallen: ["gefällt", "gefallen"], passen: ["passt", "passen"], gehören: ["gehört", "gehören"], stehen: ["steht", "stehen"] };
function genA16() { return shuffle(A16_N).slice(0, 10).map(([n, g, v]) => { const [who, ans] = rnd([["dir", "mir"], ["euch", "uns"], ["Ihnen", "mir"]]), pl = g === "pl", vf = A16_V[v][pl ? 1 : 0];
  const art = pl ? "die" : g, pr = { der: "er", die: "sie", das: "es", pl: "sie" }[g], yes = Math.random() < 0.6;
  return [`${cap(vf)} ${who} ${art} ${n}? (${yes ? "+" : "−"})`, `${yes ? "Ja" : "Nein"}, ${pr} ${vf} ${ans}${yes ? "" : " nicht"}.`, [`${yes ? "Ja" : "Nein"}, ${ans} ${vf} ${pr}${yes ? "" : " nicht"}.`]]; }); }
// A19: dieser (17 изречения от учебника)
K6.a19 = [["___ Wein schmeckt mir nicht. (der Wein)", "Dieser"], ["Steht mir ___ Kleid? (das Kleid)", "dieses"], ["Willst du wirklich ___ Schuhe kaufen? (die Schuhe)", "diese"], ["Was kostet ___ Fahrrad? (das Fahrrad)", "dieses"], ["Hast du ___ Haus schon fotografiert? (das Haus)", "dieses"],
  ["Kennst du ___ Frau? (die Frau)", "diese"], ["___ Handy funktioniert nicht. (das Handy)", "Dieses"], ["Ich mag ___ Film nicht. (der Film)", "diesen"], ["Wie gefällt dir ___ Brille? (die Brille)", "diese"], ["Ist ___ Anzug von Giorgio Armani? (der Anzug)", "dieser"],
  ["___ Bluse ist sehr schön. (die Bluse)", "Diese"], ["___ Suppe schmeckt ausgezeichnet. (die Suppe)", "Diese"], ["___ Laptop gehört mir nicht. (der Laptop)", "Dieser"], ["Willst du wirklich ___ Tabletten nehmen? (die Tabletten)", "diese"], ["___ Zimmer ist zu dunkel. (das Zimmer)", "Dieses"],
  ["___ Auto habe ich schon einmal gesehen. (das Auto)", "Dieses"], ["Wir akzeptieren ___ Kreditkarte nicht. (die Kreditkarte)", "diese"], ["___ Regenschirm ist kaputt. (der Regenschirm)", "Dieser"]];
// A25: mit + Dativ
const VEH = { Fähre: ["die", "fahren"], Flugzeug: ["das", "fliegen"], Auto: ["das", "fahren"], Zug: ["der", "fahren"], Bus: ["der", "fahren"], Schiff: ["das", "fahren"], Motorrad: ["das", "fahren"], Bahn: ["die", "fahren"], Fahrrad: ["das", "fahren"], Taxi: ["das", "fahren"] };
const VF = { fahren: { du: "Fährst du", ihr: "Fahrt ihr", Sie: "Fahren Sie", ich: "fahre", wir: "fahren" }, fliegen: { du: "Fliegst du", ihr: "Fliegt ihr", Sie: "Fliegen Sie", ich: "fliege", wir: "fliegen" }, reisen: { du: "Reist du", ihr: "Reist ihr", Sie: "Reisen Sie", ich: "reise", wir: "reisen" } };
const mitD = (n) => `mit ${VEH[n][0] === "die" ? "der" : "dem"} ${n}`;
function genA25() { return [...Array(8)].map(() => { const [a, b] = shuffle(Object.keys(VEH)), who = rnd(["du", "ihr", "Sie"]), me = who === "ihr" ? "wir" : "ich", vb = Math.random() < 0.2 && VEH[b][1] === "fahren" ? "reisen" : VEH[b][1];
  return [`${VF[VEH[a][1]][who]} ${mitD(a)}? (${vb} – ${b})`, `Nein, ${me} ${VF[vb][me]} ${mitD(b)}.`]; }); }
// A27
K6.a27 = [["Am ___ kann man eine Fahrkarte kaufen.", "Fahrkartenschalter"], ["Auf der Autobahn steht man manchmal im ___.", "Stau"], ["___ kaufen wir immer im Internet.", "Flugtickets"], ["An vielen Grenzen in Europa gibt es keine ___ mehr.", "Passkontrolle"], ["Das Schiff ist im ___.", "Hafen"],
  ["Heute hat der Zug aus Hamburg keine ___.", "Verspätung"], ["Diese ___ steht immer auf Rot!", "Ampel"], ["Hast du schon eine ___ gekauft?", "Fahrkarte"], ["Wir haben kein Benzin mehr. Hoffentlich ist hier irgendwo eine ___.", "Tankstelle"], ["Auch den ___ vom Flughafen kann man im Internet finden.", "Flugplan"],
  ["Der Zug hat in wenigen Minuten Einfahrt am ___ drei.", "Gleis"], ["An der ___ kann man in den Bus einsteigen.", "Haltestelle"]];
// C2: Konnektoren
K6.c2 = [["Früher war es in Frankreich nicht so teuer, ___ heute zahlt man für einen Kaffee 3,48 Euro.", "aber"], ["Wir fahren diesen Sommer nach Spanien, ___ wir bleiben zu Hause.", "oder"], ["Wir bleiben diesen Sommer zu Hause, ___ wir haben kein Geld für eine Reise.", "denn"],
  ["Unsere Nachbarn haben ein neues Auto gekauft, ___ sie fliegen im Sommer nach Japan.", "und"], ["Ich fahre im Winter nicht in die Berge, ___ ich kann nicht Ski fahren.", "denn"], ["Wir wohnen dieses Jahr nicht im Hotel Seeblick, ___ wir übernachten im Hotel Jäger.", "sondern"],
  ["Paul arbeitet viel und hart, ___ er hat keinen Erfolg.", "aber"], ["Wir gehen gerne ins Restaurant Goldfisch, ___ das Essen ist dort ausgezeichnet.", "denn"]];
const KONN = [["Ich besuche dich nicht am Freitag,", "sondern", "ich komme am Sonntag."], ["Das Essen ist sehr teuer,", "aber", "es schmeckt schrecklich."], ["Ich fahre im Winter nicht nach Schweden,", "denn", "dort ist es so kalt."], ["Wir gehen zuerst ins Museum", "und", "danach essen wir etwas."],
  ["Wir schlafen im Hotel „Merian“", "oder", "wir übernachten im Hotel „Adria“."], ["Das Zimmer hat keinen Internetanschluss,", "aber", "es hat einen Fernseher."], ["Er studiert nicht in Hamburg,", "sondern", "er studiert in Berlin."], ["Ich kann die Rechnung nicht bezahlen,", "denn", "ich habe kein Geld."],
  ["Ich trinke keinen Kaffee,", "sondern", "ich trinke Tee."], ["Es regnet,", "aber", "wir gehen spazieren."], ["Wir fahren ans Meer", "oder", "wir bleiben zu Hause."], ["Ich lerne Deutsch,", "denn", "ich will in Berlin arbeiten."], ["Anna kocht", "und", "Paul deckt den Tisch."],
  ["Das Hotel ist nicht billig,", "aber", "es ist sehr schön."], ["Ich fahre nicht mit dem Auto,", "sondern", "ich nehme den Zug."], ["Wir bleiben im Hotel,", "denn", "draußen ist es stürmisch."], ["Möchtest du Tee", "oder", "trinkst du lieber Kaffee?"], ["Er ist nicht krank,", "sondern", "er ist müde."]];
function genKonn() { return shuffle(KONN).slice(0, 10).map(([a, k, b]) => [`${a} ___ ${b}`, k]); }
// C3: модален глагол — словоред
K6.c3 = [["nicht – ich – Ski fahren – können", "Ich kann nicht Ski fahren."], ["du – müssen – noch – beantworten – die E-Mails", "Du musst noch die E-Mails beantworten."], ["möchten – heute – ich – an den Strand – gehen", "Ich möchte heute an den Strand gehen."],
  ["ihr – mitkommen – wollen? (въпрос)", "Wollt ihr mitkommen?"], ["Peter – seine Mutter – wollen – abholen – vom Bahnhof", "Peter will seine Mutter vom Bahnhof abholen.", ["Peter will vom Bahnhof seine Mutter abholen."]], ["den Fernsehmonteur – ich – heute – anrufen – müssen", "Ich muss heute den Fernsehmonteur anrufen."],
  ["Sie – die Gäste – können – begrüßen? (въпрос)", "Können Sie die Gäste begrüßen?"], ["eine Tasse Kaffee – du – möchten – trinken – noch? (въпрос)", "Möchtest du noch eine Tasse Kaffee trinken?"], ["im Restaurant – sollen – einen Tisch – bestellen – ich? (въпрос)", "Soll ich im Restaurant einen Tisch bestellen?", ["Soll ich einen Tisch im Restaurant bestellen?"]],
  ["Marina – einen Sprachkurs – an der Universität – wollen – besuchen", "Marina will an der Universität einen Sprachkurs besuchen.", ["Marina will einen Sprachkurs an der Universität besuchen."]], ["müssen – ich – noch – eine Fahrkarte – kaufen", "Ich muss noch eine Fahrkarte kaufen."]];
// C4: въпрос → повелително
K6.c4 = [["Fahrt ihr mit dem Auto?", "Fahrt mit dem Auto!"], ["Machst du bitte das Radio leiser?", "Mach bitte das Radio leiser!", ["Mache bitte das Radio leiser!"]], ["Isst du noch etwas Obst?", "Iss noch etwas Obst!"], ["Erklärst du mir das noch einmal?", "Erklär mir das noch einmal!", ["Erkläre mir das noch einmal!"]],
  ["Trinkt ihr täglich zwei Liter Wasser?", "Trinkt täglich zwei Liter Wasser!"], ["Nehmt ihr Sonnencreme mit?", "Nehmt Sonnencreme mit!"], ["Stehst du morgen früh auf?", "Steh morgen früh auf!", ["Stehe morgen früh auf!"]], ["Löschst du bitte die E-Mail?", "Lösch bitte die E-Mail!", ["Lösche bitte die E-Mail!"]],
  ["Kopiert ihr den Text bitte zehn Mal?", "Kopiert den Text bitte zehn Mal!"], ["Schaltet ihr bitte die Computer aus?", "Schaltet bitte die Computer aus!"], ["Besuchst du deine Mutter am Wochenende?", "Besuch deine Mutter am Wochenende!", ["Besuche deine Mutter am Wochenende!"]]];
// C5: повелително du / Sie
K6.c5a = [["nicht so laut sprechen", "Sprich nicht so laut!"], ["den Pass mitnehmen", "Nimm den Pass mit!"], ["den Fernseher ausmachen", "Mach den Fernseher aus!", ["Mache den Fernseher aus!"]], ["mehr arbeiten", "Arbeite mehr!"], ["das Fenster öffnen", "Öffne das Fenster!"],
  ["den Hund zu Hause lassen", "Lass den Hund zu Hause!"], ["nicht so schnell fahren", "Fahr nicht so schnell!", ["Fahre nicht so schnell!"]], ["eine Flasche Wein mitbringen", "Bring eine Flasche Wein mit!", ["Bringe eine Flasche Wein mit!"]], ["nicht so spät kommen", "Komm nicht so spät!", ["Komme nicht so spät!"]],
  ["mehr Gemüse und weniger Fleisch essen", "Iss mehr Gemüse und weniger Fleisch!"], ["mal diesen Zeitungsartikel lesen", "Lies mal diesen Zeitungsartikel!"], ["nicht so viel Bier trinken", "Trink nicht so viel Bier!", ["Trinke nicht so viel Bier!"]], ["heute noch die Fahrkarten kaufen", "Kauf heute noch die Fahrkarten!", ["Kaufe heute noch die Fahrkarten!"]],
  ["nicht immer so lange schlafen", "Schlaf nicht immer so lange!", ["Schlafe nicht immer so lange!"]]];
K6.c5b = [["die Gäste vom Bahnhof abholen", "Bitte holen Sie die Gäste vom Bahnhof ab!"], ["den Brief an die Firma Kalau schreiben", "Bitte schreiben Sie den Brief an die Firma Kalau!"], ["die E-Mail beantworten", "Bitte beantworten Sie die E-Mail!"], ["einen Tisch im Restaurant bestellen", "Bitte bestellen Sie einen Tisch im Restaurant!"],
  ["den Fehler im Programm suchen", "Bitte suchen Sie den Fehler im Programm!"], ["den Computer neu starten", "Bitte starten Sie den Computer neu!"], ["den Drucker einschalten", "Bitte schalten Sie den Drucker ein!"], ["das Fenster schließen", "Bitte schließen Sie das Fenster!"], ["Frau Müller morgen anrufen", "Bitte rufen Sie morgen Frau Müller an!", ["Bitte rufen Sie Frau Müller morgen an!"]]];
K6.c5b.forEach((r) => { const s = r[1].replace(/^Bitte (\S+) Sie /, (m, v) => `${cap(v)} Sie bitte `); r[2] = [...(r[2] || []), s]; });
// C8: mir/mich, dir/dich
K6.c8 = [["Danke, ___ geht es ausgezeichnet. (ich)", "mir"], ["Rufst du ___ morgen an? (ich)", "mich"], ["Die Jacke ist zu groß, sie passt ___ nicht. (ich)", "mir"], ["Wann besuchst du ___ endlich? (ich)", "mich"], ["Holst du ___ vom Bahnhof ab? (ich)", "mich"],
  ["Ich finde, das neue Hemd steht ___ sehr gut. (du)", "dir"], ["Hilfst du ___? (ich)", "mir"], ["Sehe ich ___ morgen? (du)", "dich"], ["Ich danke ___. (du)", "dir"], ["Kennst du ___ nicht mehr? (ich)", "mich"], ["Gefällt ___ mein neuer Mantel? (du)", "dir"]];
// C10: Partizip в разказ
K6.c10 = [["Das hat sieben Stunden ___. (dauern)", "gedauert"], ["An der Grenze haben wir immer lange ___. (warten)", "gewartet"], ["Ich habe Krimis ___. (lesen)", "gelesen"], ["Manchmal hat es ___. (regnen)", "geregnet"], ["Dann habe ich die Modegeschäfte ___. (besuchen)", "besucht"],
  ["Ich habe viel Geld ___. (ausgeben)", "ausgegeben"], ["Mein Bruder hat am Strand Fußball ___. (spielen)", "gespielt"], ["Wir haben italienisches Eis ___. (essen)", "gegessen"], ["Wir haben einen Espresso ___. (trinken)", "getrunken"], ["Wir sind oft nach Italien ___. (fahren)", "gefahren"]];
// C11: какво направихте в отпуска? (Perfekt) — с различни лица
const C11 = [["in den Bergen", "wandern", "s", "gewandert"], ["im Meer", "schwimmen", "s", "geschwommen"], ["ein Museum", "besuchen", "h", "besucht"], ["", "spazieren gehen", "s", "spazieren gegangen"], ["die Landschaft", "fotografieren", "h", "fotografiert"],
  ["Postkarten", "schreiben", "h", "geschrieben"], ["deutsche Wörter", "lernen", "h", "gelernt"], ["Musik", "hören", "h", "gehört"], ["schöne alte Häuser", "bewundern", "h", "bewundert"], ["abends", "fernsehen", "h", "ferngesehen"], ["im Vier-Sterne-Hotel", "wohnen", "h", "gewohnt"],
  ["viel Fisch", "essen", "h", "gegessen"], ["mit dem Fahrrad", "fahren", "s", "gefahren"], ["eine Ausstellung", "besuchen", "h", "besucht"], ["lange", "schlafen", "h", "geschlafen"], ["drei Tage am Strand", "bleiben", "s", "geblieben"], ["Souvenirs", "kaufen", "h", "gekauft"]];
const C11_S = [["Wir", 3], ["Ich", 0], ["Er", 2], ["Sie (тя)", 2], ["Ihr", 4], ["Meine Eltern", 5]];
function genC11() { return shuffle(C11).slice(0, 10).map(([m, inf, hs, part]) => { const [s, i] = rnd(C11_S), ss = s.replace(" (тя)", "");
  return [`${s} – ${m ? m + " – " : ""}${inf}`, `${ss} ${AUXF[hs][i]} ${m ? m + " " : ""}${part}.`]; }); }
// C12: mit + член
K6.c12 = [["Nein, wir kommen mit ___ Auto.", "dem"], ["Ist Marie mit ___ Motorrad gefahren?", "dem"], ["Fahrt ihr nach Irland wieder mit ___ Fähre?", "der"], ["Ich fliege mit ___ Boeing 747. (die Boeing)", "der"], ["Dann reisen Sie mit ___ Bahn!", "der"], ["Heute kommt Oma. Sie kommt mit ___ Bus.", "dem"], ["Kommt ihr mit ___ Zug?", "dem"], ["Wir fahren mit ___ Fahrrad.", "dem"], ["Ich fahre mit ___ U-Bahn zur Arbeit.", "der"], ["Sie fährt mit ___ Taxi zum Flughafen.", "dem"]];
// C13: кое има друг член?
K6.c13 = [["Wind – Schnee – Sturm – Gewitter – Regen", "das Gewitter"], ["Sonne – Eis – Wärme – Hitze – Kälte", "das Eis"], ["Wetter – Licht – Eis – Temperatur", "die Temperatur"], ["Ostsee – Nordsee – Meer – Insel", "das Meer"], ["Hotel – Frühstücksbüfett – Zimmer – Übernachtung", "die Übernachtung"],
  ["Kreditkarte – Sonnencreme – Koffer – Reisetasche", "der Koffer"], ["Regenschirm – Führerschein – Fotoapparat – Handy", "das Handy"], ["Hemd – T-Shirt – Pullover – Kleid", "der Pullover"], ["Flugzeug – Zug – Auto – Motorrad", "der Zug"], ["Frühling – Sommer – Herbst – Winter – Jahreszeit", "die Jahreszeit"]];
// C16: сложни думи
K6.c16 = [["der Flug___", "hafen", ["plan"]], ["der Bahn___", "hof"], ["der Führer___", "schein"], ["die Pass___", "kontrolle"], ["der Fahr___", "gast", ["plan"]], ["der Fahrkarten___", "schalter"], ["die Auto___", "bahn"], ["der Sitz___", "platz"], ["die Tank___", "stelle"], ["die Halte___", "stelle"]];
// C14: член + глагол
K6.c14 = [["___ Temperatur ___ (betragen)", "die Temperatur beträgt"], ["___ Hotelzimmer ___ (kosten)", "das Hotelzimmer kostet"], ["mit ___ Auto ___ (fahren)", "mit dem Auto fahren"], ["___ Kleid ___ (passen)", "das Kleid passt"], ["mit ___ Handy ___ (telefonieren)", "mit dem Handy telefonieren"],
  ["___ Sonne ___ (scheinen)", "die Sonne scheint"], ["mit ___ Flugzeug ___ (fliegen)", "mit dem Flugzeug fliegen"], ["___ Wind ___ (wehen)", "der Wind weht"], ["mit ___ Kreditkarte ___ (bezahlen)", "mit der Kreditkarte bezahlen"], ["mit ___ Fotoapparat ___ (fotografieren)", "mit dem Fotoapparat fotografieren"]];
// урок 19: сравнение
const KOMP = [["teuer", "teurer", "teuersten"], ["billig", "billiger", "billigsten"], ["schnell", "schneller", "schnellsten"], ["langsam", "langsamer", "langsamsten"], ["groß", "größer", "größten"], ["klein", "kleiner", "kleinsten"], ["alt", "älter", "ältesten"],
  ["jung", "jünger", "jüngsten"], ["warm", "wärmer", "wärmsten"], ["kalt", "kälter", "kältesten"], ["gut", "besser", "besten"], ["viel", "mehr", "meisten"], ["gern", "lieber", "liebsten"], ["schön", "schöner", "schönsten"], ["leise", "leiser", "leisesten"], ["laut", "lauter", "lautesten"], ["teuer", "teurer", "teuersten"]];
const KOMP_S = [["Der Zug ist ___ als der Bus.", "schnell", 1], ["Frankreich ist ___ als die Türkei.", "teuer", 1], ["Die Türkei ist ___ als Frankreich.", "billig", 1], ["Das Flugzeug ist am ___.", "schnell", 2], ["Mein Bruder ist ___ als ich.", "alt", 1], ["Im Sommer ist es ___ als im Frühling.", "warm", 1],
  ["Im Winter ist es am ___.", "kalt", 2], ["Ich trinke ___ Tee als Kaffee.", "gern", 1], ["Am ___ fahre ich ans Meer.", "gern", 2], ["Ein Kaffee in St. Tropez ist am ___.", "teuer", 2], ["Das Fahrrad ist ___ als das Auto.", "langsam", 1], ["Mach bitte das Radio ___!", "leise", 1],
  ["Meine Schwester ist ___ als ich.", "jung", 1], ["Deutschland schneidet ___ ab als Slowenien.", "gut", 1], ["Frauen geben im Urlaub ___ Geld aus als Männer.", "viel", 1], ["Der Bus ist so ___ wie das Auto.", "langsam", 0], ["Ich bin so ___ wie du.", "groß", 0], ["Berlin ist ___ als Köln.", "groß", 1], ["Das Hotel Adria ist am ___.", "billig", 2], ["Der Testsieger ist am ___.", "gut", 2]];
function genKomp() { return shuffle(KOMP_S).slice(0, 10).map(([s, a, d]) => { const k = KOMP.find((x) => x[0] === a); return [`${s} (${a})`, d === 0 ? a : k[d]]; }); }
// урок 19: Partizip I
const PART1 = [["überraschen", "überraschend"], ["lesen", "lesend"], ["kaufen", "kaufend"], ["lachen", "lachend"], ["spielen", "spielend"], ["kommen", "kommend"], ["schlafen", "schlafend"], ["singen", "singend"], ["fahren", "fahrend"], ["laufen", "laufend"], ["weinen", "weinend"], ["passen", "passend"]];
function genPart1() { return shuffle(PART1).slice(0, 8).map(([i, p]) => [`${i} → Partizip I`, p]).concat([["___ Resultate (überraschen)", "überraschende"], ["ein ___ Kind (lachen)", "lachendes"], ["die ___ Kinder (spielen)", "spielenden"], ["am ___ Montag (kommen)", "kommenden"]].slice(0, rnd([2, 3, 4]))); }
const WS6 = [
  { id: "k6a2", src: "A2", lesson: 17, topic: "wetter", title: "Welche Nomen passen? (времето)", instr: "Напиши съществителното с члена.", ex: ["Es ist kalt.", "die Kälte"], items: K6.a2 },
  { id: "k6a5", src: "A5", lesson: 17, topic: "wohin", title: "Was willst du machen? (wollen + zu …)", instr: "Отговори с „Nein, …“ и причината в скобите.", ex: ["Willst du im Winter nach Schweden fahren? (zu kalt)", "Nein, im Winter ist es dort zu kalt!"], gen: genA5 },
  { id: "k6a7", src: "A7", lesson: 17, topic: "wohin", title: "Wohin? — предлозите", instr: "Напиши предлога: nach, in, an, ans, auf или zu.", ex: ["Familie Grüne fährt im Sommer ___ Frankreich.", "nach"], gen: genA7, why: (p, a) => A7_WHY[a] || "" },
  { id: "k6a11", src: "A11", lesson: 17, topic: "lassen", title: "Soll ich … mitnehmen? (Imperativ)", instr: "+ = Ja, nimm/nehmt … mit. · − = Nein, lass/lasst … zu Hause.", ex: ["Soll ich den Laptop mitnehmen? (+)", "Ja, nimm ihn mit."], gen: genA11 },
  { id: "k6a16", src: "A16", lesson: 18, topic: "dativ", title: "Üben Sie den Dativ — отговори", instr: "Отговори с местоимение: er/sie/es + глагол + mir/uns.", ex: ["Schmeckt dir die Tomatensuppe? (+)", "Ja, sie schmeckt mir."], gen: genA16 },
  { id: "k6a19", src: "A19", lesson: 18, topic: "dieser", title: "Demonstrativpronomen (dies-)", instr: "Напиши dieser / diese / dieses / diesen.", ex: ["___ Wein schmeckt mir nicht. (der Wein)", "Dieser"], items: K6.a19 },
  { id: "k6a25", src: "A25", lesson: 18, topic: "dieser", title: "Womit? Fragen und antworten (mit + Dativ)", instr: "Отговори с „Nein, …“ и превозното средство в скобите.", ex: ["Fährst du mit der Fähre? (fliegen – Flugzeug)", "Nein, ich fliege mit dem Flugzeug."], gen: genA25 },
  { id: "k6a27", src: "A27", lesson: 18, topic: "dieser", title: "Транспорт: допълни съществителното", instr: "Напиши липсващото съществително.", items: K6.a27 },
  { id: "k6c2", src: "C2", lesson: 19, topic: "konnektoren", title: "denn, oder, aber, und, sondern", instr: "Напиши съюза.", ex: ["Ich kann leider nicht in den Urlaub fahren, ___ ich muss arbeiten.", "denn"], items: K6.c2 },
  { id: "k6konn", src: "∞", lesson: 19, topic: "konnektoren", title: "Нов лист: и, но, или, а, защото", instr: "Напиши und, aber, oder, sondern или denn.", gen: genKonn },
  { id: "k6c3", src: "C3", lesson: 17, topic: "modal", title: "Модални глаголи: подреди изречението", instr: "Напиши цялото изречение — модалният глагол на 2-ро място, инфинитивът в края.", ex: ["in die Berge – wollen – wir – fahren – im Winter", "Wir wollen im Winter in die Berge fahren."], items: K6.c3 },
  { id: "k6c4", src: "C4", lesson: 17, topic: "imperativ", title: "Въпрос → покана (Imperativ)", instr: "Напиши изречението в повелително наклонение.", ex: ["Besuchst du deine Mutter am Wochenende?", "Besuch deine Mutter am Wochenende!"], items: K6.c4 },
  { id: "k6c5a", src: "C5a", lesson: 17, topic: "imperativ", title: "Кажи на приятел (du)", instr: "Направи повелително изречение с du-форма.", ex: ["nicht so viel rauchen", "Rauch nicht so viel!"], items: K6.c5a },
  { id: "k6c5b", src: "C5b", lesson: 17, topic: "imperativ", title: "Помоли колега (Sie)", instr: "Направи учтива молба: Bitte … Sie …!", ex: ["Frau Müller morgen anrufen", "Bitte rufen Sie morgen Frau Müller an!"], items: K6.c5b },
  { id: "k6c8", src: "C8", lesson: 18, topic: "michmir", title: "mir или mich? dir или dich?", instr: "Напиши местоимението.", ex: ["Wie geht es ___? (du)", "dir"], items: K6.c8 },
  { id: "k6c10", src: "C10", lesson: 18, topic: "perfekt", title: "Spomen от Италия: Partizip II", instr: "Напиши Partizip II.", ex: ["Wir sind früher oft nach Italien ___. (fahren)", "gefahren"], items: K6.c10 },
  { id: "k6c11", src: "C11", lesson: 18, topic: "perfekt", title: "Was haben Sie im Urlaub gemacht? (Perfekt)", instr: "Напиши изречение в Perfekt — внимавай: haben или sein?", ex: ["Wir – im Vier-Sterne-Hotel – wohnen", "Wir haben im Vier-Sterne-Hotel gewohnt."], gen: genC11 },
  { id: "k6c12", src: "C12", lesson: 18, topic: "dieser", title: "Ich reise mit … (член в Dativ)", instr: "Напиши члена: dem или der.", ex: ["Kommt ihr mit ___ Zug?", "dem"], items: K6.c12 },
  { id: "k6c13", src: "C13", lesson: 17, topic: "articles", title: "Коя дума има друг член?", instr: "Напиши думата с различния член (с члена).", ex: ["Frühling – Sommer – Herbst – Winter – Jahreszeit", "die Jahreszeit"], items: K6.c13 },
  { id: "k6c14", src: "C14", lesson: 18, topic: "articles", title: "Член + подходящ глагол", instr: "Напиши члена и глагола (напр. die Temperatur beträgt).", items: K6.c14 },
  { id: "k6c16", src: "C16", lesson: 18, topic: "komposita", title: "Komposita: сложни думи", instr: "Напиши втората част на думата.", ex: ["die Tank___", "stelle"], items: K6.c16 },
  { id: "k6komp", src: "∞", lesson: 19, topic: "komparativ", title: "Нов лист: teurer als / am teuersten / so … wie", instr: "Напиши прилагателното в правилната степен.", ex: ["Frankreich ist ___ als die Türkei. (teuer)", "teurer"], gen: genKomp },
  { id: "k6part1", src: "∞", lesson: 19, topic: "komparativ", title: "Нов лист: Partizip I (überraschend)", instr: "Напиши сегашното причастие (инфинитив + d), при нужда с окончание.", ex: ["lesen → Partizip I", "lesend"], gen: genPart1 },
];
WS.push(...WS6);
// всеки лист става и упражнение (по една задача) — за пътя, Днешно обучение и библиотеката
WS.forEach((W) => {
  const k = "ws-" + W.id; if (EX_TYPES.some((t) => t.k === k)) return;
  EX_TYPES.push({ k, skill: "Работни листове", ic: "📝", t: `${W.src} · ${W.title}`, d: W.instr, wsid: W.id, gen: () => { const its = W.gen ? W.gen() : W.items; const [p, a, alts] = rnd(its);
    return { kind: "type", mode: "use", exk: "ws:" + W.id, task: esc(W.instr), prompt: `<div class="exs">${esc(p)}</div>`, answer: a, long: a.split(" ").length > 2, check: (v) => CK.checkDe(v, a, { alts: alts || [] }), say: a.split(" ").length > 2 ? a : undefined,
      explain: (W.why ? W.why(p, a) + ". " : "") + (typeof wsWhy === "function" ? wsWhy(a) : "") || "Сравни своя отговор с правилния." }; } });
});
if (typeof wrapGens === "function") wrapGens();
