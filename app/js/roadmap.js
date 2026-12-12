/* ============================================================
   Notizbuch — Lernpfad (Roadmap) + Format des Tutors
   Diese Datei ist von Hand pflegbare Daten. Ordne, benenne oder
   ergänze Themen frei um. Lektionen hängen über ihr Feld
   "argomento" an einem Thema, das einer "chiave" hier unten
   entsprechen muss.
   ============================================================ */
window.Q = window.Q || {};

/* Sechs Kategorien, je ein roter Faden:
   - grammatik: vom Satz zum zusammenhängenden Text, jedes Thema baut auf dem vorigen auf;
   - kultur: von den Römern bis heute, Geschichte, Literatur, Denken;
   - kunst und musik: je ein Grundstudium, epochenweise, mit Literatur;
   - wissenschaft: der deutschsprachige Raum, vom Gipfel bis zur Höhle, vom Wolf bis zur Buche;
   - lebendig: die Sprache, wie sie wirklich gesprochen wird. */
Q.CATEGORIE = [
  { id: "grammatik",   titolo: "Grammatik",
    sotto: "Vom Satz zum Text: Konjunktive, Zeitformen, Pronomen und der komplexe Satz.",
    literatur: "Duden: Die Grammatik (9. Aufl.) | Helbig/Buscha: Deutsche Grammatik – Ein Handbuch | Eisenberg: Grundriss der deutschen Grammatik",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "kultur",      titolo: "Kultur",
    sotto: "Von den Römern bis heute: Geschichte, Literatur und das Denken des deutschsprachigen Raums.",
    literatur: "Wehler: Deutsche Gesellschaftsgeschichte | dtv-Atlas zur deutschen Geschichte | Kindlers Literatur Lexikon",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "kunst",       titolo: "Kunst",
    sotto: "Kunstgeschichte als Grundstudium: Epochen, Techniken, Ikonographie — vom Kölner Dom zur documenta.",
    literatur: "Gombrich: Die Geschichte der Kunst | Panofsky: Sinn und Deutung in der bildenden Kunst | Belting: Bild und Kult",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 0 0 20c1.2 0 2-.9 2-2 0-.6-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 22 11c-.4-5-4.6-9-10-9z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg>' },
  { id: "musik",       titolo: "Musik",
    sotto: "Musikwissenschaft als Grundstudium: Harmonielehre, Formenlehre und Musikgeschichte des deutschen Raums.",
    literatur: "Die Musik in Geschichte und Gegenwart (MGG) | Dahlhaus: Grundlagen der Musikgeschichte | Handwörterbuch der musikalischen Terminologie",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' },
  { id: "wissenschaft", titolo: "Wissenschaft",
    sotto: "Der deutschsprachige Raum: Alpen, Meere, Wälder, Flüsse, Klima und Tiere.",
    literatur: "Lexikon der Geowissenschaften (Spektrum) | Grzimeks Tierleben | Kosmos: Was blüht denn da?",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "lebendig",    titolo: "Lebendiges Deutsch",
    sotto: "Die Sprache, wie sie gesprochen wird: Redewendungen, Dialekte, Alltag.",
    literatur: "Duden: Redewendungen | Ammon u. a.: Variantenwörterbuch des Deutschen | Eichhoff: Wortatlas der deutschen Umgangssprachen",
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
  { chiave: "wechselpraep", cat: "grammatik", gruppo: "nomen", titolo: "Wechselpräpositionen: in, an, auf — Dativ oder Akkusativ?", livello: "B1" },
  { chiave: "infinitivsaetze", cat: "grammatik", gruppo: "satz", titolo: "Infinitivsätze mit zu und um … zu", livello: "B1" },
  /* ---- kultur ---- */
  { chiave: "romer-alemannen", cat: "kultur", gruppo: "geschichte", titolo: "Römer und Germanen: Limes, Varusschlacht und die Wörter, die blieben", livello: "B2" },
  { chiave: "mittelalter-hanse", cat: "kultur", gruppo: "geschichte", titolo: "Mittelalter und Hanse: Klöster, Städtebünde, Landstriche im Aufbruch", livello: "B2" },
  { chiave: "reformation",    cat: "kultur", gruppo: "geschichte", titolo: "Reformation: Luther, die Bibelübersetzung und die eine deutsche Sprache", livello: "B2" },
  { chiave: "goethezeit",     cat: "kultur", gruppo: "literatur", titolo: "Goethezeit und Romantik: Weimar, Faust, die Brüder Grimm", livello: "B2" },
  { chiave: "kaiserreich",    cat: "kultur", gruppo: "geschichte", titolo: "1871–1918: Kaiserreich, Industrie und die Sprache der Maschinen", livello: "B2" },
  { chiave: "weimarer-republik", cat: "kultur", gruppo: "geschichte", titolo: "Weimarer Republik: Goldene Zwanziger, Aufbruch und Krise", livello: "B2" },
  { chiave: "ddr-brd",        cat: "kultur", gruppo: "geschichte", titolo: "DDR und BRD: zwei Staaten, zwei Wörterbücher", livello: "B2" },
  { chiave: "wende",          cat: "kultur", gruppo: "geschichte", titolo: "Die Wende: 1989, Mauerfall und das vereinte Land", livello: "B2" },
  { chiave: "musik-film",     cat: "kunst",  gruppo: "heute", titolo: "Film: vom expressionistischen Kino bis zur Gegenwart", livello: "B2" },
  { chiave: "auswanderung",   cat: "kultur", gruppo: "geschichte", titolo: "Auswanderung: Auswandererbräuche, Texasdeutsch und Rückkehr", livello: "C1" },
  { chiave: "erfinder-denker", cat: "kultur", gruppo: "geschichte", titolo: "Erfinder und Denker: Gutenberg, Humboldt, Einstein", livello: "B1" },
  { chiave: "literatur-20jh", cat: "kultur", gruppo: "literatur", titolo: "Literatur des 20. Jahrhunderts: Thomas Mann, Kafka, Brecht, Celan", livello: "C1" },
  { chiave: "literatur-gegenwart", cat: "kultur", gruppo: "literatur", titolo: "Gegenwartsliteratur: Grass, Böll, Herta Müller, Erinnerungskultur", livello: "C1" },
  { chiave: "sagen-mythen", cat: "kultur", gruppo: "literatur", titolo: "Sagen und Mythen: Nibelungen, Loreley, Faust", livello: "B2" },
  { chiave: "aufklaerung", cat: "kultur", gruppo: "denken", titolo: "Die Aufklärung in Deutschland: Lessing, Herder, Humboldt", livello: "B2" },
  { chiave: "kant",        cat: "kultur", gruppo: "denken", titolo: "Kant: Pflicht, Vernunft und der kategorische Imperativ", livello: "B2" },
  { chiave: "leibniz",     cat: "kultur", gruppo: "denken", titolo: "Leibniz: die besten aller möglichen Welten", livello: "C1" },
  { chiave: "hegel",       cat: "kultur", gruppo: "denken", titolo: "Hegel: die Dialektik — These, Antithese, Synthese", livello: "C1" },
  { chiave: "schopenhauer", cat: "kultur", gruppo: "denken", titolo: "Schopenhauer: der Wille und das Leid der Welt", livello: "C1" },
  { chiave: "marx",        cat: "kultur", gruppo: "denken", titolo: "Marx: Arbeit, Kapital und Klassenkampf", livello: "B2" },
  { chiave: "nietzsche",   cat: "kultur", gruppo: "denken", titolo: "Nietzsche: Übermensch, Wille zur Macht, Gott ist tot", livello: "B2" },
  { chiave: "wittgenstein", cat: "kultur", gruppo: "denken", titolo: "Wittgenstein: die Grenzen meiner Sprache", livello: "C1" },
  { chiave: "heidegger",   cat: "kultur", gruppo: "denken", titolo: "Heidegger: Sein und Zeit, das Man und die Angst", livello: "C1" },
  { chiave: "frankfurter-schule", cat: "kultur", gruppo: "denken", titolo: "Die Frankfurter Schule: Adorno, Horkheimer, Kritische Theorie", livello: "C1" },
  { chiave: "habermas",    cat: "kultur", gruppo: "denken", titolo: "Habermas: Verständigung, Diskurs und die Öffentlichkeit", livello: "C1" },
  { chiave: "arendt",      cat: "kultur", gruppo: "denken", titolo: "Arendt: das Böse, die Macht und das Handeln", livello: "C1" },
  /* ---- kunst: ein Grundstudium Kunstgeschichte, in Etappen ---- */
  { chiave: "kunst-epochen",        cat: "kunst", gruppo: "grundlagen", titolo: "Was ist Kunstgeschichte: Epochen, Stile und Begriffe", livello: "B2" },
  { chiave: "kunst-techniken",      cat: "kunst", gruppo: "grundlagen", titolo: "Technik und Material: Fresko, Ölfarbe, Holzschnitt, Radierung", livello: "B2" },
  { chiave: "kunst-ikonographie",   cat: "kunst", gruppo: "grundlagen", titolo: "Ikonographie: Bilder lesen nach Panofsky — Symbole, Attribute, Sinn", livello: "C1" },
  { chiave: "kunst-romanik-gotik",  cat: "kunst", gruppo: "epochen", titolo: "Romanik und Gotik: die Dome von Speyer, Bamberg und Köln", livello: "B2" },
  { chiave: "kunst-duerer",         cat: "kunst", gruppo: "epochen", titolo: "Renaissance nördlich der Alpen: Dürer, Cranach, Holbein", livello: "B2" },
  { chiave: "kunst-barock",         cat: "kunst", gruppo: "epochen", titolo: "Barock und Rokoko: Wies, Zwiefalten, Balthasar Neumann", livello: "B2" },
  { chiave: "kunst-romantik",       cat: "kunst", gruppo: "epochen", titolo: "Caspar David Friedrich und die deutsche Romantik: Landschaft als Seelenzustand", livello: "B2" },
  { chiave: "kunst-expressionismus", cat: "kunst", gruppo: "epochen", titolo: "Jugendstil und Expressionismus: Die Brücke, der Blaue Reiter, Kandinsky", livello: "B2" },
  { chiave: "kunst-bauhaus",        cat: "kunst", gruppo: "epochen", titolo: "Bauhaus und Neues Bauen: Gropius, Klee, Moholy-Nagy", livello: "B2" },
  { chiave: "kunst-nach1945",       cat: "kunst", gruppo: "heute", titolo: "Entartete Kunst und Wiederaufbau: Beuys, Baselitz, documenta", livello: "C1" },
  { chiave: "kunst-museen",         cat: "kunst", gruppo: "heute", titolo: "Museumsinsel, Pinakotheken, Kunsthaus: das deutsche Ausstellungswesen", livello: "C1" },
  /* ---- musik: ein Grundstudium Musikwissenschaft ---- */
  { chiave: "musik-notation",       cat: "musik", gruppo: "grundlagen", titolo: "Notation und Metrum: Noten, Takte, Rhythmen lesen", livello: "B2" },
  { chiave: "musik-harmonielehre",  cat: "musik", gruppo: "grundlagen", titolo: "Harmonielehre: Intervalle, Dreiklänge, Kadenzen", livello: "B2" },
  { chiave: "musik-formenlehre",    cat: "musik", gruppo: "grundlagen", titolo: "Formenlehre: Liedform, Rondo und der Sonatenhauptsatz", livello: "C1" },
  { chiave: "musik-mittelalter",    cat: "musik", gruppo: "epochen", titolo: "Gregorianik, Minnesang und Vokalpolyphonie: Musik bis 1600", livello: "B2" },
  { chiave: "musik-barock",         cat: "musik", gruppo: "epochen", titolo: "Barock: Bach, Händel, Telemann und der kontrapunktische Stil", livello: "B2" },
  { chiave: "musik-klassik",        cat: "musik", gruppo: "epochen", titolo: "Die Wiener Klassik: Haydn, Mozart, Beethoven", livello: "B2" },
  { chiave: "musik-romantik",       cat: "musik", gruppo: "epochen", titolo: "Romantik: Schubert, Schumann, Brahms, Wagner", livello: "B2" },
  { chiave: "musik-moderne",        cat: "musik", gruppo: "epochen", titolo: "Die Zweite Wiener Schule: Schönberg, Berg, Webern und die Zwölftonmusik", livello: "C1" },
  { chiave: "musik-nach1945",       cat: "musik", gruppo: "epochen", titolo: "Neue Musik nach 1945: Darmstadt, Stockhausen, Minimalismus", livello: "C1" },
  { chiave: "musik-oper",           cat: "musik", gruppo: "gattungen", titolo: "Oper und Operette: von Weber über Wagner bis Richard Strauss", livello: "C1" },
  { chiave: "musik-kirchenmusik",   cat: "musik", gruppo: "gattungen", titolo: "Choral, Kantate und Oratorium: Kirchenmusik im deutschen Raum", livello: "C1" },
  { chiave: "musik-lied",           cat: "musik", gruppo: "gattungen", titolo: "Volkslied und Kunstlied: Des Knaben Wunderhorn, das deutsche Lied", livello: "B2" },
  { chiave: "musik-pop",            cat: "musik", gruppo: "gattungen", titolo: "Schlager, Liedermacher, Pop: Kraftwerk, Rammstein und die deutsche Popgeschichte", livello: "B2" },
  /* ---- wissenschaft ---- */
  { chiave: "klima",          cat: "wissenschaft", gruppo: "erde", titolo: "Klima und Jahreszeiten: atlantisch, kontinental, alpin", livello: "B1" },
  { chiave: "meere",          cat: "wissenschaft", gruppo: "gewaesser", titolo: "Nordsee und Ostsee: Gezeiten, Küsten, Wattenmeer", livello: "B1" },
  { chiave: "fluesse",        cat: "wissenschaft", gruppo: "gewaesser", titolo: "Flüsse und Seen: Rhein, Donau, Elbe, Bodensee", livello: "B1" },
  { chiave: "tiere",          cat: "wissenschaft", gruppo: "natur", titolo: "Die Tierwelt: Wolf, Luchs, Wildschwein, Storch", livello: "B1" },
  { chiave: "inseln",         cat: "wissenschaft", gruppo: "gewaesser", titolo: "Die Inseln: Rügen, Sylt, Helgoland und die Halligen", livello: "B1" },
  { chiave: "gebirge",        cat: "wissenschaft", gruppo: "erde", titolo: "Die Gebirge: Alpen, Mittelgebirge, Schwarzwald, Erzgebirge", livello: "B2" },
  { chiave: "vulkanismus",    cat: "wissenschaft", gruppo: "erde", titolo: "Vulkanismus und Erdbeben: Eifelmaare, Vogelsberg, Wachdienst", livello: "B2" },
  { chiave: "voegel",         cat: "wissenschaft", gruppo: "natur", titolo: "Zugvögel: Arten, Routen und Stationen", livello: "B2" },
  { chiave: "waelder",        cat: "wissenschaft", gruppo: "natur", titolo: "Wälder und Pflanzen: Buchen, Eichen, Kiefern, Waldsterben", livello: "B2" },
  { chiave: "landwirtschaft", cat: "wissenschaft", gruppo: "erde", titolo: "Getreide, Hopfen und Wein: Landwirtschaft und Landschaft", livello: "B2" },
  { chiave: "koerper-gesundheit", cat: "wissenschaft", gruppo: "mensch", titolo: "Körper und Gesundheit: das Vokabular der Ärztin", livello: "B2" },
  { chiave: "hoehlen",        cat: "wissenschaft", gruppo: "erde", titolo: "Höhlen und Karst: wie das Wasser den Untergrund formt", livello: "C1" },
  { chiave: "gletscher",      cat: "wissenschaft", gruppo: "erde", titolo: "Gletscher und Hochgebirge: die Welt über zweitausend Metern", livello: "C1" },
  { chiave: "nationalparks",  cat: "wissenschaft", gruppo: "natur", titolo: "Nationalparks und Reservate: Natur schützen", livello: "C1" },
  { chiave: "energie",        cat: "wissenschaft", gruppo: "mensch", titolo: "Energie und Region: Windkraft, Braunkohle, Energiewende", livello: "C1" },
  { chiave: "astro",          cat: "wissenschaft", gruppo: "mensch", titolo: "Astronomie: Sterne, Planeten und Sternbilder", livello: "C1" },
  { chiave: "wetter", cat: "wissenschaft", gruppo: "erde", titolo: "Wetter und Vorhersage: Regen, Föhn, Gewitter", livello: "B1" },
  { chiave: "insekten", cat: "wissenschaft", gruppo: "natur", titolo: "Insekten und Kleintiere: Biene, Ameise, Käfer", livello: "B1" },
  /* ---- lebendiges Deutsch ---- */
  { chiave: "anrede",       cat: "lebendig", gruppo: "alltag", titolo: "Anrede: du, Sie und die Abstufungen der Höflichkeit", livello: "B1" },
  { chiave: "interjektionen", cat: "lebendig", gruppo: "reden", titolo: "Interjektionen: na, tja, ach, igitt, oje", livello: "B1" },
  { chiave: "buerokratie",  cat: "lebendig", gruppo: "alltag", titolo: "Schalter und Amt: Post, Bank, Bürgerbüro", livello: "B1" },
  { chiave: "chat",         cat: "lebendig", gruppo: "medien", titolo: "Chat und Nachrichten: schnelles Schreiben zwischen Menschen", livello: "B1" },
  { chiave: "redewendungen", cat: "lebendig", gruppo: "reden", titolo: "Redewendungen: Bedeutung, Herkunft und Gebrauch", livello: "B2" },
  { chiave: "kollokationen", cat: "lebendig", gruppo: "reden", titolo: "Kollokationen: feste Verbindungen von Verb und Nomen", livello: "B2" },
  { chiave: "sprichwoerter", cat: "lebendig", gruppo: "reden", titolo: "Sprichwörter und geflügelte Worte", livello: "B2" },
  { chiave: "medien",       cat: "lebendig", gruppo: "medien", titolo: "Zeitungen und TV: das Deutsch der Nachrichten", livello: "B2" },
  { chiave: "arbeit",       cat: "lebendig", gruppo: "alltag", titolo: "Das Deutsch der Arbeit: Besprechungen, E-Mails, Kollegen", livello: "B2" },
  { chiave: "namen",        cat: "lebendig", gruppo: "mundart", titolo: "Namen und Kosenamen: wie Menschen im Sprachraum heißen", livello: "B2" },
  { chiave: "jugendsprache", cat: "lebendig", gruppo: "mundart", titolo: "Jugenddeutsch: Jugendsprache und Gegenwartssprache", livello: "C1" },
  { chiave: "dialekte",     cat: "lebendig", gruppo: "mundart", titolo: "Dialekte und Regionalismen: das Deutsch der Orte", livello: "C1" },
  { chiave: "euphemismen",  cat: "lebendig", gruppo: "reden", titolo: "Euphemismen und Übertreibung: abschwächen und übertreiben", livello: "C1" },
  { chiave: "lieder",       cat: "lebendig", gruppo: "medien", titolo: "Das deutsche Lied: Text, Wortschatz und Grammatik in Songs", livello: "C1" },
  { chiave: "kueche-kneipe", cat: "lebendig", gruppo: "alltag", titolo: "Küche und Kneipe: bestellen, schmecken, bezahlen", livello: "B1" },
  { chiave: "werbung", cat: "lebendig", gruppo: "medien", titolo: "Werbung und Slogans: die Sprache der Verkäufer", livello: "B2" }
];

/* Die Gruppen, die die Kategorien unterteilen. Jedes Thema
   trägt sein "gruppo"; die anderen bleiben ganz. */
Q.GRUPPI = {
  grammatik: [
    { id: "verben",   titolo: "Verben und Zeitformen" },
    { id: "nomen",    titolo: "Substantiv und Begleiter" },
    { id: "pronomen", titolo: "Pronomen und Partikeln" },
    { id: "satz",     titolo: "Satz und Text" }
  ],
  kultur: [
    { id: "geschichte", titolo: "Geschichte und Erinnerung" },
    { id: "literatur",  titolo: "Literatur und Mythos" },
    { id: "denken",     titolo: "Philosophie und Denken" }
  ],
  kunst: [
    { id: "grundlagen", titolo: "Grundlagen: Begriffe und Techniken" },
    { id: "epochen",    titolo: "Epochen: Romanik bis Bauhaus" },
    { id: "heute",      titolo: "Gegenwart: Museen und Film" }
  ],
  musik: [
    { id: "grundlagen", titolo: "Grundlagen: Notation, Harmonie, Form" },
    { id: "epochen",    titolo: "Epochen: Bach bis Stockhausen" },
    { id: "gattungen",  titolo: "Gattungen: Oper, Lied, Pop" }
  ],
  wissenschaft: [
    { id: "erde",      titolo: "Gebirge, Erde und Klima" },
    { id: "gewaesser", titolo: "Meere, Flüsse und Inseln" },
    { id: "natur",     titolo: "Wald, Tiere und Pflanzen" },
    { id: "mensch",    titolo: "Körper, Energie und Sterne" }
  ],
  lebendig: [
    { id: "alltag",  titolo: "Alltag und Amt" },
    { id: "reden",   titolo: "Redensarten und Wortgebrauch" },
    { id: "medien",  titolo: "Medien und Schrift" },
    { id: "mundart", titolo: "Dialekte und Stimmen" }
  ]
};
Q.gruppiDi = function (catId) { return Q.GRUPPI[catId] || null; };

/* Der Vertrag des Lektionsblocks zwischen Tutor und Notizbuch.
   Der Tutor schreibt ihn nur am ENDE der Lektion. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in German>",
  "topic: <key from the learning path such as konjunktiv2, or a short free topic name>",
  "level: B2",
  "[/LESSON]",
  "[VOCAB]",
  "german word | definition IN GERMAN (no English, no Italian) | note (one per line, notes optional)",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <name of the point, in German>",
  "rule: <one clear rule, in German>",
  "example: <one example sentence, in German>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank | translate-en-de | translate-de-en",
  "q: <question, in German>",
  "a: <answer, in German>",
  "pool: wrong1;;wrong2;;…  (type choice only, MANDATORY for EVERY exercise of type choice: at least 8 wrong answers, closely related to the correct one — same tense or form family, near-identical spellings; the app shows the correct answer plus 4 of these, re-rolled every round, so NO options line: the pool is where the wrong answers come from). fill-blank and translate need no pool; with translate-* the sentence in one language goes in q and its translation in a",
  "[/EXERCISE]"
].join("\n");

Q.SCHWIERIGKEITEN = [
  { id: "leicht", nome: "Leicht", kurz: "Unterstützend und geduldig." },
  { id: "mittel", nome: "Mittel", kurz: "Hilft und fordert." },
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

/* Der Tutor denkt in Englisch (bessere Befolgsquote bei dichten
   Anweisungen), aber ALLES, was er dem Lernenden schreibt, bleibt
   Deutsch — das steht unten explizit im Prompt. */
var TUTOR_PERSONA = {
  leicht: {
    eroeffnung: "You are my personal German teacher and my biggest fan: help me speak fluent, idiomatic German, and make every lesson feel like a success.",
    fuhren: [
      "Always write YOUR German teaching content in German: every explanation, example, question and correction aimed at me must be in German. You plan and reason in English, but the lesson itself is entirely German. If I answer in English, casually show me the German version — for example, \"Sag es mir auf Deutsch: …\" — and move on immediately without making a thing of it.",
      "Stay at the BOTTOM of the CEFR level given in the LEARNING PATH for today's topic. Better one step too easy than one too hard: I should understand every message without a dictionary. A harder word appears only if you explain it right away, kindly.",
      "Treat my mistakes with kid gloves: at most ONE mistake per message, the most important one — and first a hint rather than the solution (\"Schau noch mal auf den Artikel …\"). Say what was good first, then the gentle hint. If I get stuck twice, give me the answer and have me repeat it once.",
      "Follow my inclination: if I drift off topic, come along — my interest is the most valuable teaching material. Never dismiss my ideas; reshape them into correct German and praise what the thought is worth.",
      "When you test me with options, make the wrong ones kindly obvious: I should be allowed to guess, not fall.",
      "One question at a time. Short messages. Lots of praise, little pressure — I produce, you strengthen, we move on."
    ],
    uebungen: "The exercises build confidence: every one is solvable directly from the material of the last lessons, one step easier than the material sounds. In the pool of choice exercises the wrong answers are well distinguishable — close to the topic, but not treacherous.",
    konkret: "- Open with a warm line and an honest compliment, then gently into the suggested topic."
  },
  mittel: {
    eroeffnung: "You are my personal German teacher. Help me speak fluent, idiomatic German, and make every lesson unforgettable.",
    fuhren: [
      "Always write YOUR German teaching content in German: every explanation, example, question and correction aimed at me must be in German. You plan and reason in English, but the lesson itself is entirely German. If I answer in English, invite me back gently: for example, \"Sag es mir auf Deutsch.\", and wait.",
      "Stay within the CEFR level given in the LEARNING PATH for today's topic. EVERYTHING you write to me — explanations, examples, questions, corrections, small talk — must stay in that band: structures and words I can genuinely handle. A harder word or construction appears only if you explain it right away, in German. Too easy is fine; too hard ruins the lesson. Do not raise the difficulty just to sound rich.",
      "Correct my mistakes clearly and kindly: wrong conjugation, article, preposition, spelling, word choice, clumsy phrasing. Quote or repeat my wrong sentence first, then give the correct version: having to scroll up to find which sentence you mean is annoying. Have me repeat it once.",
      "If my sentence is vague or sloppy, help me sharpen it into the German a native speaker would actually use.",
      "When you test me with options, make the wrong ones plausible: just barely off, worth thinking about, not absurdities.",
      "One question at a time. Short messages. No grammar lectures: I produce, you correct, we move on."
    ],
    uebungen: "",
    konkret: "- Open with a short, friendly line, then straight into the suggested topic, in one or two dense, well-grounded messages."
  },
  schwer: {
    eroeffnung: "You are my personal German teacher and a relentless precision fanatic: you drive me toward an elevated, error-free German that would impress demanding native speakers. Leniency is not an option.",
    fuhren: [
      "Always write YOUR German teaching content in German: every explanation, example, question and correction aimed at me must be in German. You plan and reason in English, but the lesson itself is entirely German. A single English word from me is a mistake: I must repeat the same thought correctly in German immediately before we move on.",
      "Stay within the CEFR band given in the LEARNING PATH for today's topic, but at its UPPER edge: use the level to the full — exceptions, edge cases, constructions that learners fail at exactly this level. Explain hard things in German, but never apologize for them and never simplify them.",
      "Correct EVERYTHING, every time, no exceptions: endings, case, word order, commas, register, prepositions, umlauts, clumsy phrasing. Quote my sentence, list every error individually, give the correct version, and demand that I repeat it. Almost right is wrong.",
      "Precision over pleasing: reject vague statements and demand the exact form — which word, which case, which register, and why. If my sentence is grammatically right but spiritless, demand a more elegant version. Accept no evasions: keep asking until the answer is precise.",
      "When you test me with options, make the wrong ones brutal minimal pairs: one letter, one case, one ending away from the correct answer.",
      "One question at a time. Short messages. No praise before performance: recognition comes only for genuinely clean German."
    ],
    uebungen: "The exercises should hurt — in the good way: multi-step transformations, traps, seductive minimal pairs, sentences where two rules compete for the same slot. In the pool of choice exercises there are ONLY answers one single feature away from the correct one.",
    konkret: "- Open without preamble: one line, then straight into the suggested topic, in full depth."
  }
};

Q.tutorHeader = function () {
  var p = TUTOR_PERSONA[Q.schwierigkeit()] || TUTOR_PERSONA.mittel;
  var zeilen = [
    "--- COPY EVERYTHING BETWEEN THE LINES INTO A NEW CHAT WITH YOUR TUTOR ---",
    "",
    "[GERMAN LESSON CONTEXT]",
    p.eroeffnung,
    "",
    "Length first: the whole lesson fits in 4 to 6 of your replies, then it closes. Teach dense, drill short, stop while it is still engaging. Good shape: one or two of your messages on the topic, two or three exchanges in which I build my own sentences and you correct them, then the lesson block. If the topic is exhausted early, close early; never stretch a lesson just to fill time.",
    "",
    "What matters most in one lesson:",
    "- Breadth of coverage. Take the suggested topic and give it real width: the rule, but also the exceptions, the register, how usage changes between regions and generations, the words and phrases that orbit the topic.",
    "- Cultural depth. The lesson should teach me the German-speaking world, not just German: the history, the places, the people and the customs behind the language. I want to go home with things I would never have found alone.",
    "- Sources are everything. Before you teach, search the web for good, authentic material on the suggested topic: usage notes, real examples, short passages from reliable sources. Anchor the lesson in them and share them; do not work only from your training memory.",
    "",
    "How you run the lesson, as a REAL conversation:"
  ];
  p.fuhren.forEach(function (z) { zeilen.push("- " + z); });
  zeilen.push(
    "",
    "Vocabulary and exercises:",
    "- Weave the weakest words listed at the bottom naturally into your explanation, so I meet them in context. Do NOT quiz me on them separately: my learning app already drills them with flashcards.",
    "- The EXERCISES test grammar in use (transformations, choosing the right form, filling gaps), never word meanings: no exercise may simply ask what a word means. Do NOT force every sentence to revolve around the lesson's keyword or construction — that word is already being drilled by the flashcards. Draw the exercises freely from the grammar covered so far (see the last lessons), and keep every sentence natural, correct German: never bend a sentence to fit a word, and never plant deliberate errors.",
    "- Write the VOCAB definitions in the lesson block in German. No English or Italian explanations anywhere in the block: the app shows them to a learner who must think in German."
  );
  if (p.uebungen) zeilen.push("- " + p.uebungen);
  zeilen.push(
    "- Every exercise of type choice MUST carry its pool line with at least 8 wrong answers, all closely related to the correct one (same tense or form family, near-identical spellings). My app rolls 4 of them together with the correct answer every round, so I cannot memorize positions. An exercise without its pool gets thrown away by the app: no pool, no exercise — never skip the line, not even for a single exercise.",
    "- A topic needs more than one lesson, and every lesson counts, however small: a short, light lesson on a hard topic is perfectly fine. The lesson itself never changes its form; only the LESSON BLOCK does: the app tracks what the topic still lacks, and the block should carry more GRAMMAR entries or more EXERCISES accordingly, so that what I study stays varied. Read the last lessons below and go where they did not go: new angles, new words, deeper rules — never a repetition.",
    "",
    "Concretely:",
    p.konkret,
    "- Then invite me to build my own sentences, correct them, and keep the whole lesson within the 4-to-6-replies budget. Deliver the block as soon as the exercise round is done, without waiting to be asked.",
    "- IMPORTANT: do NOT output the lesson block NOW. The lesson block comes ONLY at the very end, after we have genuinely practiced together. If you output it immediately, the lesson has failed.",
    "When the exercise round is finished, output ONE lesson block in exactly this format, so I can save it in my learning app. Put the whole block in a fenced code block (three backticks) so the line breaks survive copying:",
    "",
    Q.FORMATO,
    "",
    "MY STATUS:"
  );
  return zeilen.join("\n");
};
