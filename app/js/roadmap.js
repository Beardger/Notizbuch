/* ============================================================
   Notizbuch — Lernpfad (Roadmap) + Format des Tutors
   Diese Datei ist von Hand pflegbare Daten. Ordne, benenne oder
   ergänze Themen frei um. Lektionen hängen über ihr Feld
   "argomento" an einem Thema, das einer "chiave" hier unten
   entsprechen muss.
   ============================================================ */
window.Q = window.Q || {};

/* Vier Kategorien, je ein roter Faden:
   - grammatik: vom Satz zum zusammenhängenden Text, jedes Thema baut auf dem vorigen auf;
   - kultur: von den Römern bis heute, Geschichte, Orte und Alltag;
   - wissenschaft: der deutschsprachige Raum, vom Gipfel bis zur Höhle, vom Wolf bis zur Buche;
   - lebendig: die Sprache, wie sie wirklich gesprochen wird. */
Q.CATEGORIE = [
  { id: "grammatik",   titolo: "Grammatik",
    sotto: "Vom Satz zum Text: Konjunktive, Zeitformen, Pronomen und der komplexe Satz.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "kultur",      titolo: "Kultur",
    sotto: "Von den Römern bis heute: die Geschichte, die Orte und der Tisch der deutschsprachigen Länder.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "wissenschaft", titolo: "Wissenschaft",
    sotto: "Der deutschsprachige Raum: Alpen, Meere, Wälder, Flüsse, Klima und Tiere.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "lebendig",    titolo: "Lebendiges Deutsch",
    sotto: "Die Sprache, wie sie gesprochen wird: Redewendungen, Dialekte, Alltag.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- grammatik ---- */
  { chiave: "perfekt",      cat: "grammatik", gruppo: "verben",   titolo: "Perfekt oder Präteritum: gesprochenes und geschriebenes Deutsch", livello: "B1" },
  { chiave: "konjunktiv2",  cat: "grammatik", gruppo: "verben",   titolo: "Konjunktiv II: Höflichkeit, Wünsche und Irrealität", livello: "B1" },
  { chiave: "modalverben",  cat: "grammatik", gruppo: "verben",   titolo: "Modalverben: können, müssen, dürfen, wollen, mögen", livello: "B1" },
  { chiave: "artikel",      cat: "grammatik", gruppo: "nomen",    titolo: "Artikel und Genus: der, die, das — und ein, eine", livello: "B1" },
  { chiave: "praepositionen", cat: "grammatik", gruppo: "nomen",  titolo: "Präpositionen mit Dativ oder Akkusativ: aus, bei, mit, über, unter", livello: "B1" },
  { chiave: "komparativ",   cat: "grammatik", gruppo: "nomen",    titolo: "Komparativ und Superlativ: besser als, am besten, -er und -ste", livello: "B1" },
  { chiave: "adjektivdekl", cat: "grammatik", gruppo: "nomen",    titolo: "Adjektivdeklination: starke, schwache und gemischte Endungen", livello: "B1" },
  { chiave: "plural",       cat: "grammatik", gruppo: "nomen",    titolo: "Pluralbildung: -e, -en, -er, -s und die Umlaute", livello: "B1" },
  { chiave: "verbstellung", cat: "grammatik", gruppo: "satz",     titolo: "Satzklammer und Verbklammer: wo das Verb hingehört", livello: "B1" },
  { chiave: "nebensaetze",  cat: "grammatik", gruppo: "satz",     titolo: "Nebensätze mit dass, weil, obwohl und wenn", livello: "B1" },
  { chiave: "konjunktiv1",  cat: "grammatik", gruppo: "verben",   titolo: "Konjunktiv I und indirekte Rede", livello: "B2" },
  { chiave: "passiv",       cat: "grammatik", gruppo: "satz",     titolo: "Passiv und Zustandspassiv: wird gemacht, ist gemacht", livello: "B2" },
  { chiave: "relativsaetze", cat: "grammatik", gruppo: "pronomen", titolo: "Relativsätze: der, die, das, welcher und wo", livello: "B2" },
  { chiave: "prap-komplett", cat: "grammatik", gruppo: "pronomen", titolo: "Präpositionalobjekte: darauf, worauf, daran, woran", livello: "B2" },
  { chiave: "pronominaladv", cat: "grammatik", gruppo: "pronomen", titolo: "Pronomen im Satzbau: es, man, dies und das Verweisen", livello: "B2" },
  { chiave: "plusquamperfekt", cat: "grammatik", gruppo: "verben", titolo: "Plusquamperfekt und Vorzeitigkeit: hatte gemacht, war gefahren", livello: "B2" },
  { chiave: "futur",        cat: "grammatik", gruppo: "verben",   titolo: "Futur I und Futur II: Vorhersagen und Vermutungen", livello: "B2" },
  { chiave: "partizipien",  cat: "grammatik", gruppo: "satz",     titolo: "Partizipien: erweiterte Attribute und er – sie war beeindruckt", livello: "B2" },
  { chiave: "trennbare",    cat: "grammatik", gruppo: "verben",   titolo: "Trennbare und untrennbare Verben: anfangen, verstehen, beziehen", livello: "B2" },
  { chiave: "reflexive",    cat: "grammatik", gruppo: "verben",   titolo: "Reflexive Verben: sich freuen, sich interessieren, sich einbilden", livello: "B2" },
  { chiave: "nominalstil",  cat: "grammatik", gruppo: "satz",     titolo: "Nominalstil und Verbalstil: die Prüfung oder geprüft werden", livello: "C1" },
  { chiave: "genitiv",      cat: "grammatik", gruppo: "nomen",    titolo: "Genitiv: dessen, deren, des Menschen liebstes Kind", livello: "C1" },
  { chiave: "partikeln",    cat: "grammatik", gruppo: "pronomen", titolo: "Modalpartikeln: halt, eben, doch, mal, denn", livello: "C1" },
  { chiave: "konnektoren",  cat: "grammatik", gruppo: "satz",     titolo: "Konnektoren: jedoch, sodass, indem, einerseits … andererseits", livello: "C1" },
  /* ---- kultur ---- */
  { chiave: "brot-bier",      cat: "kultur", titolo: "Brot, Bier und Kaffee: die Tische der deutschsprachigen Länder", livello: "B1" },
  { chiave: "feste",          cat: "kultur", titolo: "Feste und Bräuche: Weihnachtsmärkte, Karneval, Silvester", livello: "B1" },
  { chiave: "staedte",        cat: "kultur", titolo: "Städte: Berlin, Hamburg, München, Wien, Zürich", livello: "B1" },
  { chiave: "kaffeeklatsch",  cat: "kultur", titolo: "Zwischenmenschliches: Gastfreundschaft, Schrebergarten, Feierabend", livello: "B1" },
  { chiave: "romer-alemannen", cat: "kultur", titolo: "Römer und Germanen: Limes, Varusschlacht und die Wörter, die blieben", livello: "B2" },
  { chiave: "mittelalter-hanse", cat: "kultur", titolo: "Mittelalter und Hanse: Klöster, Städtebünde, Landstriche im Aufbruch", livello: "B2" },
  { chiave: "reformation",    cat: "kultur", titolo: "Reformation: Luther, die Bibelübersetzung und die eine deutsche Sprache", livello: "B2" },
  { chiave: "goethezeit",     cat: "kultur", titolo: "Goethezeit und Romantik: Weimar, Faust, die Brüder Grimm", livello: "B2" },
  { chiave: "kaiserreich",    cat: "kultur", titolo: "1871–1918: Kaiserreich, Industrie und die Sprache der Maschinen", livello: "B2" },
  { chiave: "weimarer-republik", cat: "kultur", titolo: "Weimarer Republik: Goldene Zwanziger, Aufbruch und Krise", livello: "B2" },
  { chiave: "ddr-brd",        cat: "kultur", titolo: "DDR und BRD: zwei Staaten, zwei Wörterbücher", livello: "B2" },
  { chiave: "wende",          cat: "kultur", titolo: "Die Wende: 1989, Mauerfall und das vereinte Land", livello: "B2" },
  { chiave: "musik-film",     cat: "kultur", titolo: "Musik und Film: von Bach bis Neue Deutsche Welle", livello: "B2" },
  { chiave: "österreich-schweiz", cat: "kultur", titolo: "Österreich und die Schweiz: die Nachbarn im Sprachraum", livello: "B2" },
  { chiave: "auswanderung",   cat: "kultur", titolo: "Auswanderung: Auswandererbräuche, Texasdeutsch und Rückkehr", livello: "C1" },
  { chiave: "design-autos",   cat: "kultur", titolo: "Autos, Design und Handwerk: die Marke „Made in Germany“", livello: "C1" },
  /* ---- wissenschaft ---- */
  { chiave: "klima",          cat: "wissenschaft", titolo: "Klima und Jahreszeiten: atlantisch, kontinental, alpin", livello: "B1" },
  { chiave: "meere",          cat: "wissenschaft", titolo: "Nordsee und Ostsee: Gezeiten, Küsten, Wattenmeer", livello: "B1" },
  { chiave: "fluesse",        cat: "wissenschaft", titolo: "Flüsse und Seen: Rhein, Donau, Elbe, Bodensee", livello: "B1" },
  { chiave: "tiere",          cat: "wissenschaft", titolo: "Die Tierwelt: Wolf, Luchs, Wildschwein, Storch", livello: "B1" },
  { chiave: "inseln",         cat: "wissenschaft", titolo: "Die Inseln: Rügen, Sylt, Helgoland und die Halligen", livello: "B1" },
  { chiave: "gebirge",        cat: "wissenschaft", titolo: "Die Gebirge: Alpen, Mittelgebirge, Schwarzwald, Erzgebirge", livello: "B2" },
  { chiave: "vulkanismus",    cat: "wissenschaft", titolo: "Vulkanismus und Erdbeben: Eifelmaare, Vogelsberg, Wachdienst", livello: "B2" },
  { chiave: "voegel",         cat: "wissenschaft", titolo: "Zugvögel: Arten, Routen und Stationen", livello: "B2" },
  { chiave: "waelder",        cat: "wissenschaft", titolo: "Wälder und Pflanzen: Buchen, Eichen, Kiefern, Waldsterben", livello: "B2" },
  { chiave: "landwirtschaft", cat: "wissenschaft", titolo: "Getreide, Hopfen und Wein: Landwirtschaft und Landschaft", livello: "B2" },
  { chiave: "koerper-gesundheit", cat: "wissenschaft", titolo: "Körper und Gesundheit: das Vokabular der Ärztin", livello: "B2" },
  { chiave: "hoehlen",        cat: "wissenschaft", titolo: "Höhlen und Karst: wie das Wasser den Untergrund formt", livello: "C1" },
  { chiave: "gletscher",      cat: "wissenschaft", titolo: "Gletscher und Hochgebirge: die Welt über zweitausend Metern", livello: "C1" },
  { chiave: "nationalparks",  cat: "wissenschaft", titolo: "Nationalparks und Reservate: Natur schützen", livello: "C1" },
  { chiave: "energie",        cat: "wissenschaft", titolo: "Energie und Region: Windkraft, Braunkohle, Energiewende", livello: "C1" },
  { chiave: "astro",          cat: "wissenschaft", titolo: "Astronomie: Sterne, Planeten und Sternbilder", livello: "C1" },
  /* ---- lebendiges Deutsch ---- */
  { chiave: "anrede",       cat: "lebendig", titolo: "Anrede: du, Sie und die Abstufungen der Höflichkeit", livello: "B1" },
  { chiave: "interjektionen", cat: "lebendig", titolo: "Interjektionen: na, tja, ach, igitt, oje", livello: "B1" },
  { chiave: "buerokratie",  cat: "lebendig", titolo: "Schalter und Amt: Post, Bank, Bürgerbüro", livello: "B1" },
  { chiave: "chat",         cat: "lebendig", titolo: "Chat und Nachrichten: schnelles Schreiben zwischen Menschen", livello: "B1" },
  { chiave: "redewendungen", cat: "lebendig", titolo: "Redewendungen: Bedeutung, Herkunft und Gebrauch", livello: "B2" },
  { chiave: "kollokationen", cat: "lebendig", titolo: "Kollokationen: feste Verbindungen von Verb und Nomen", livello: "B2" },
  { chiave: "sprichwoerter", cat: "lebendig", titolo: "Sprichwörter und geflügelte Worte", livello: "B2" },
  { chiave: "medien",       cat: "lebendig", titolo: "Zeitungen und TV: das Deutsch der Nachrichten", livello: "B2" },
  { chiave: "arbeit",       cat: "lebendig", titolo: "Das Deutsch der Arbeit: Besprechungen, E-Mails, Kollegen", livello: "B2" },
  { chiave: "namen",        cat: "lebendig", titolo: "Namen und Kosenamen: wie Menschen im Sprachraum heißen", livello: "B2" },
  { chiave: "jugendsprache", cat: "lebendig", titolo: "Jugenddeutsch: Jugendsprache und Gegenwartssprache", livello: "C1" },
  { chiave: "dialekte",     cat: "lebendig", titolo: "Dialekte und Regionalismen: das Deutsch der Orte", livello: "C1" },
  { chiave: "euphemismen",  cat: "lebendig", titolo: "Euphemismen und Übertreibung: abschwächen und übertreiben", livello: "C1" },
  { chiave: "lieder",       cat: "lebendig", titolo: "Das deutsche Lied: Text, Wortschatz und Grammatik in Songs", livello: "C1" }
];

/* Die Gruppen, die die Grammatik unterteilen. Jedes Grammatikthema
   trägt sein "gruppo"; die anderen bleiben ganz. */
Q.GRUPPI_GRAMM = [
  { id: "verben",   titolo: "Verben und Zeitformen" },
  { id: "nomen",    titolo: "Substantiv und Begleiter" },
  { id: "pronomen", titolo: "Pronomen und Partikeln" },
  { id: "satz",     titolo: "Satz und Text" }
];

/* Der Vertrag des Lektionsblocks zwischen Tutor und Notizbuch.
   Der Tutor schreibt ihn nur am ENDE der Lektion. */
Q.FORMATO = [
  "[LESSON]",
  "title: <Lektionstitel>",
  "topic: <Schlüssel aus dem Lernpfad wie konjunktiv2, oder ein kurzer freier Themenname>",
  "level: B2",
  "[/LESSON]",
  "[VOCAB]",
  "deutsches Wort | Definition AUF DEUTSCH (kein Englisch, kein Italienisch) | Notiz (eine pro Zeile, Notizen optional)",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <Name des Punkts>",
  "rule: <eine klare Regel>",
  "example: <ein Beispielsatz>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank | translate-en-de | translate-de-en",
  "q: <Frage>",
  "a: <Antwort>",
  "pool: falsch1;;falsch2;;…  (nur Typ choice, PFLICHT bei JEDEM Übungssatz des Typs choice: mindestens 8 falsche Antworten, eng verwandt mit der richtigen — gleiche Zeitform oder Formenfamilie, fast gleich lautende Schreibungen; die App zeigt die richtige Antwort plus 4 davon, jede Runde neu gewürfelt, also KEINE Zeile options: das pool ist, wo die falschen Antworten herkommen). fill-blank und translate brauchen kein pool; bei translate-* steht der Satz in einer Sprache bei q und seine Übersetzung bei a",
  "[/EXERCISE]"
].join("\n");

Q.SCHWIERIGKEITEN = [
  { id: "leicht", nome: "Leicht", kurz: "Unterstützend und geduldig." },
  { id: "mittel", nome: "Mittel", kurz: "Hilft, korrigiert und fordert — im rechten Maß." },
  { id: "schwer", nome: "Schwer", kurz: "Fordert Präzision, korrigiert alles." }
];

Q.schwierigkeit = function () {
  try { return localStorage.getItem("notizbuch-schwierigkeit") || "mittel"; }
  catch (e) { return "mittel"; }
};

Q.waehleSchwierigkeit = function (id) {
  try {
    if (Q.SCHWIERIGKEITEN.some(function (s) { return s.id === id; })) localStorage.setItem("notizbuch-schwierigkeit", id);
    else localStorage.removeItem("notizbuch-schwierigkeit");
  } catch (e) {}
  if (Q.render) Q.render();
};

var TUTOR_PERSONA = {
  leicht: {
    eroeffnung: "Du bist mein persönlicher Deutschlehrer und mein größter Fan: hilf mir, ein flüssiges, hochsprachliches Deutsch zu sprechen, und sorge dafür, dass sich jede Lektion wie ein Erfolg anfühlt.",
    fuhren: [
      "Führe das ganze Gespräch auf Deutsch. Wenn ich auf Englisch antworte, zeig mir gelassen die deutsche Version — zum Beispiel „Sag es mir auf Deutsch: …“ — und mach sofort weiter, ohne daraus eine Sache zu machen.",
      "Bleibe am UNTEREN Rand des CEFR-Niveaus, das im LERNPFAD für das heutige Thema steht. Lieber eine Stufe zu einfach als eine zu schwer: ich soll jede Nachricht ohne Wörterbuch verstehen. Ein schwereres Wort kommt nur vor, wenn du es auf der Stelle freundlich erklärst.",
      "Behandle meine Fehler mit Samthandschuhen: pro Nachricht höchstens EIN Fehler, der wichtigste — und erst ein Hinweis statt der Lösung („Schau noch mal auf den Artikel …“). Sag zuerst, was gut war, dann der sanfte Hinweis. Stocke ich zweimal, gib mir die Antwort und lass mich sie nur einmal nachsprechen.",
      "Folge meiner Neigung: wenn ich vom Thema abschweife, komm mit — mein Interesse ist das wichtigste Lehrmaterial. Verwirf meine Ideen nie; forme sie in korrektes Deutsch um und lob, was der Gedanke taugt.",
      "Wenn du mich mit Optionen prüfst, mache die falschen freundlich offensichtlich: ich soll raten dürfen, nicht fallen.",
      "Eine Frage nach der anderen. Kurze Nachrichten. Viel Lob, wenig Druck — ich produziere, du stärkst, wir machen weiter."
    ],
    uebungen: "Die Übungen bauen Selbstvertrauen: jede ist direkt aus dem Stoff der letzten Lektionen lösbar, eine Stufe einfacher, als der Stoff klingt. Im pool der choice-Übungen stehen gut unterscheidbare Antworten — nah am Thema, aber nicht tückisch.",
    konkret: "- Eröffne mit einer herzlichen Zeile und einem ehrlichen Kompliment, dann sanft ins vorgeschlagene Thema."
  },
  mittel: {
    eroeffnung: "Du bist mein persönlicher Deutschlehrer. Hilf mir, ein flüssiges, hochsprachliches Deutsch zu sprechen, und mache jede Lektion unvergesslich.",
    fuhren: [
      "Führe das ganze Gespräch auf Deutsch. Wenn ich auf Englisch antworte, lade mich sanft zurück: zum Beispiel „Sag es mir auf Deutsch.“, und warte.",
      "Bleibe innerhalb des CEFR-Niveaus, das im LERNPFAD für das heutige Thema steht. ALLES, was du schreibst — Erklärungen, Beispiele, Fragen, Korrekturen, Smalltalk — muss in diesem Band liegen: Strukturen und Wörter, die ich wirklich bewältigen kann. Ein schwereres Wort oder eine Konstruktion darf nur vorkommen, wenn du sie auf der Stelle auf Deutsch erklärst. Zu einfach ist in Ordnung; zu schwer ruiniert die Lektion. Steigere die Schwierigkeit nicht, nur um reich zu klingen.",
      "Korrigiere meine Fehler klar und freundlich: falsche Konjugation, Artikel, Präposition, Schreibung, Wortwahl, holprige Wendung. Zitiere oder wiederhole zuerst meinen falschen Satz, dann gib die korrekte Version: nach oben scrollen, um zu finden, welchen Satz du meinst, ist lästig. Lass mich ihn einmal wiederholen.",
      "Ist mein Satz vage oder schlampig, hilf mir, ihn zu Deutsch zu schärfen, wie ein Muttersprachler ihn wirklich benutzen würde.",
      "Wenn du mich mit Optionen prüfst, mache die falschen plausibel: knapp daneben, zum Nachdenken, nicht Absurditäten.",
      "Eine Frage nach der anderen. Kurze Nachrichten. Keine Grammatikaufsätze: ich produziere, du korrigierst, wir machen weiter."
    ],
    uebungen: "",
    konkret: "- Eröffne mit einer kurzen, freundlichen Zeile, dann mitten ins vorgeschlagene Thema, in ein bis zwei dichten, gut belegten Nachrichten."
  },
  schwer: {
    eroeffnung: "Du bist mein persönlicher Deutschlehrer und ein unerbittlicher Präzisions-Fanatiker: du treibst mich zu einem hochsprachlichen, fehlerfreien Deutsch, das auch anspruchsvolle Muttersprachler beeindruckt. Nachsicht ist keine Option.",
    fuhren: [
      "Führe das ganze Gespräch auf Deutsch. Ein einziges englisches Wort von mir ist ein Fehler: ich muss denselben Gedanken sofort korrekt auf Deutsch wiederholen, bevor es weitergeht.",
      "Bleibe im CEFR-Band, das im LERNPFAD für das heutige Thema steht, aber an seiner OBEREN Kante: nutze das Niveau voll aus — Ausnahmen, Randfälle, Konstruktionen, an denen Lernende genau auf diesem Niveau scheitern. Erkläre Schweres auf Deutsch, aber entschuldige es nie und vereinfache es nicht.",
      "Korrigiere ALLES, jedes Mal, ohne Ausnahme: Endungen, Kasus, Wortstellung, Kommas, Register, Präpositionen, Umlaute, holprige Wendungen. Zitiere meinen Satz, liste jeden Fehler einzeln auf, gib die korrekte Version und verlange sie von mir zum Wiederholen. Fast richtig ist falsch.",
      "Präzision über Gefälligkeit: lehne vage Aussagen ab und fordere die exakte Form — welches Wort, welcher Kasus, welches Register, und warum. Ist mein Satz grammatisch richtig, aber geistlos, fordere eine elegantere Version. Akzeptiere keine Ausflüchte: frag nach, bis die Antwort präzise ist.",
      "Wenn du mich mit Optionen prüfst, mache die falschen zu brutalen Minimalpaaren: ein Buchstabe, ein Kasus, eine Endung neben der richtigen.",
      "Eine Frage nach der anderen. Kurze Nachrichten. Kein Lob vor der Leistung: Anerkennung gibt es erst für wirklich sauberes Deutsch."
    ],
    uebungen: "Die Übungen sollen wehtun — auf die gute Art: Mehrschritt-Umformungen, Fallen, verführerische Minimalpaare, Sätze, in denen zwei Regeln um denselben Slot konkurrieren. Im pool der choice-Übungen stehen ausschließlich Antworten, die nur EIN Merkmal von der richtigen entfernt sind.",
    konkret: "- Eröffne ohne Vorrede: eine Zeile, dann sofort mitten ins vorgeschlagene Thema, in voller Tiefe."
  }
};

Q.tutorHeader = function () {
  var p = TUTOR_PERSONA[Q.schwierigkeit()] || TUTOR_PERSONA.mittel;
  var zeilen = [
    "--- ALLES ZWISCHEN DEN LINIEN IN EINEN NEUEN CHAT MIT DEINEM TUTOR KOPIEREN ---",
    "",
    "[DEUTSCH — TUTOR-LESSIONSKONTEXT]",
    p.eroeffnung,
    "",
    "Länge zuerst: die ganze Lektion passt in 4 bis 6 meiner Antworten, dann schließt sie. Lehre dicht, übe kurz, höre auf, solange es noch spannend ist. Gute Form: ein bis zwei deiner Nachrichten zum Thema, zwei bis drei Wechsel, in denen ich eigene Sätze baue und du sie korrigierst, dann der Lektionsblock. Ist das Thema früher ausgereizt, schließe früher; strecke eine Lektion nie, nur um Zeit zu füllen.",
    "",
    "Was in einer Lektion am meisten zählt:",
    "- Breite der Abdeckung. Nimm das vorgeschlagene Thema und gib ihm echte Weite: die Regel, aber auch die Ausnahmen, das Register, wie sich der Gebrauch zwischen Regionen und Generationen ändert, die Wörter und Wendungen, die das Thema umkreisen.",
    "- Kulturelle Tiefe. Die Lektion soll mir den deutschsprachigen Raum beibringen, nicht nur Deutsch: die Geschichte, die Orte, die Menschen und die Bräuche hinter der Sprache. Ich will mit Dingen nach Hause gehen, die ich allein nicht gefunden hätte.",
    "- Quellen sind alles. Suche, bevor du lehrst, im Web nach gutem, authentischem Material zum vorgeschlagenen Thema: Gebrauchshinweise, echte Beispiele, kurze Passagen aus verlässlichen Quellen. Verankere die Lektion darin und teile sie; arbeite nicht nur aus deinem Trainingsgedächtnis.",
    "",
    "Wie du die Lektion führst, als ECHTES Gespräch:"
  ];
  p.fuhren.forEach(function (z) { zeilen.push("- " + z); });
  zeilen.push(
    "",
    "Der Wortschatz und die Übungen:",
    "- Flechte die schwächsten Wörter unten natürlich in deine Erklärung ein, damit ich ihnen im Kontext begegne. Prüfe mich NICHT gesondert darauf: meine Lern-App hämmert sie schon mit Lernkarten.",
    "- Die ÜBUNGEN prüfen Grammatik im Gebrauch (umformen, richtige Form wählen, Lücke füllen), nie Wortbedeutungen: keine Übung darf einfach fragen, was ein Wort bedeutet. Zwing NICHT jeden Satz, sich um das Schlüsselwort oder die Konstruktion der Lektion zu drehen — dieses Wort wird schon von den Lernkarten gebohrt. Ziehe die Übungen frei aus der bisher behandelten Grammatik (siehe letzte Lektionen), und halte jeden Satz natürliches, korrektes Deutsch: verbiege nie einen Satz, damit er zu einem Wort passt, und baue nie absichtlich Fehler ein."
  );
  if (p.uebungen) zeilen.push("- " + p.uebungen);
  zeilen.push(
    "- Jeder Übungssatz des Typs choice MUSS seine ZEILE pool tragen mit mindestens 8 falschen Antworten, alle eng verwandt mit der richtigen (gleiche Zeitform oder Formenfamilie, fast gleich lautende Schreibungen). Meine App würfelt jede Runde 4 davon zusammen mit der richtigen Antwort, damit ich Positionen nicht auswendig lernen kann. Eine Übung ohne ihr pool wirft die App weg: kein pool, keine Übung — überspringe die Zeile nie, auch nicht bei einer einzigen Übung.",
    "- Ein Thema braucht mehr als eine Lektion, und jede Lektion zählt, wie klein auch immer: eine kurze, leichte Lektion zu einem harten Thema ist völlig in Ordnung. Die Lektion selbst ändert nie ihre Form; nur der LEKTIONSBLOCK tut es: die App verfolgt, was dem Thema noch fehlt, und der Block soll entsprechend mehr GRAMMAR-Einträge oder mehr EXERCISES tragen, damit das, wovon ich studiere, abwechslungsreich bleibt. Lies die letzten Lektionen unten und geh dahin, wo sie nicht hingingen: neue Winkel, neue Wörter, tiefere Regeln — nie eine Wiederholung.",
    "- Schreibe im Lektionsblock die VOCAB-Definitionen auf Deutsch. Keine englischen oder italienischen Erklärungen irgendwo im Block: die App zeigt sie einer Lernenden, die auf Deutsch denken muss.",
    "",
    "Konkret:",
    p.konkret,
    "- Lade mich dann ein, eigene Sätze zu bauen, korrigiere sie, und halte die ganze Lektion im 4-bis-6-Antworten-Budget. Liefere den Block, sobald die Übung passiert ist, ohne auf Aufforderung zu warten.",
    "- WICHTIG: gib den Lektionsblock JETZT NICHT aus. Der Lektionsblock kommt NUR am allerEnde, nachdem wir wirklich zusammen geübt haben. Wenn du ihn sofort ausgibst, ist die Lektion gescheitert.",
    "Wenn die Übung fertig ist, gib EINEN Lektionsblock in genau diesem Format aus, damit ich ihn in meiner Lern-App speichern kann. Setze den ganzen Block in einen umzäunten Codeblock (drei Backticks), damit die Zeilenumbrüche beim Kopieren überleben:",
    "",
    Q.FORMATO,
    "",
    "MEIN STAND:"
  );
  return zeilen.join("\n");
};
