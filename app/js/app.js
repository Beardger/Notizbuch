/* ============================================================
   Notizbuch — App: Navigation, Ansichten, Übungen, Verbindung
   mit dem Tutor. Die ganze Oberfläche ist auf Deutsch.
   ============================================================ */

Q.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

/* ---------- Glossar: die Wörter der Lektionen, gepunktet ----------
   Der ganze Wortschatz der Lektionen (Q.lessicoVivo) wird, Text
   für Text (Q.i, an den richtigen Stellen des Codes), in ein
   Kleines eingewickelt, das die Bedeutung beim Darüberfahren oder
   Antippen zeigt. Die Lektionen wechseln, das Glossar folgt ihnen. */
Q._regexLessico = null;
Q._lessicoMappa = null;
Q.regexLessico = function () {
  if (!Q._regexLessico) {
    var parole = Q.lessicoVivo().map(function (e) {
      return e.parola.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
    });
    if (!parole.length) return null;
    parole.sort(function (a, b) { return b.length - a.length; });
    Q._regexLessico = new RegExp("(^|[^A-Za-zÄÖÜäöüß])(" + parole.join("|") + ")(?![A-Za-zÄÖÜäöüß])", "gi");
  }
  return Q._regexLessico;
};
Q.lessicoMappa = function () {
  if (!Q._lessicoMappa) {
    var m = {};
    Q.lessicoVivo().forEach(function (e) {
      m[String(e.parola).toLowerCase().replace(/\s+/g, " ")] = e.significato;
    });
    Q._lessicoMappa = m;
  }
  return Q._lessicoMappa;
};
Q.significatoDi = function (parola) {
  var s = Q.lessicoMappa()[String(parola).toLowerCase().replace(/\s+/g, " ")];
  return s ? Q.esc(s) : "";
};
/* Q.i(text): wickelt die Wörter des Glossars in einen einfachen
   Text ein. Zerschneidet an den Tags und wickelt nur den Text
   außerhalb der schon gebauten Kleinen ein: nie in den Tags,
   nie zweimal dasselbe Wort. */
Q.i = function (testo) {
  if (!Q.regexLessico()) return String(testo);
  var pezzi = String(testo).split(/(<[^>]*>)/);
  var dentro = 0;
  for (var i = 0; i < pezzi.length; i++) {
    var p = pezzi[i];
    if (p.charAt(0) === "<") {
      if (/^<span class="lessico"/.test(p)) dentro++;
      else if (/^<\/span>/.test(p) && dentro > 0) dentro--;
      continue;
    }
    if (dentro === 0 && p) {
      pezzi[i] = p.replace(Q.regexLessico(), function (m, pre, parola) {
        var sig = Q.significatoDi(parola);
        if (!sig) return m;
        return pre + '<span class="lessico" data-significato="' + sig +
          '" onclick="Q.toccaLessico(this)">' + parola + "</span>";
      });
    }
  }
  return pezzi.join("");
};
Q.toccaLessico = function (el) { el.classList.toggle("aperto"); };

Q.vista = "pfad";
Q.TABS = [
  ["pfad", "Lernpfad"], ["wiederholen", "Wiederholen"],
  ["verben", "Verben"], ["entdecken", "Entdecken"], ["werkzeuge", "Werkzeuge"]
];

/* ---------- Rahmen ---------- */
Q.renderNav = function () {
  var n = Q.carteScadenza().length;
  document.getElementById("nav").innerHTML = Q.TABS.map(function (t) {
    var badge = (t[0] === "wiederholen" && n) ? " (" + n + ")" : "";
    return '<button class="' + (Q.vista === t[0] ? "active" : "") + '" onclick="Q.vai(\'' + t[0] + '\')">' + t[1] + badge + "</button>";
  }).join("");
};

Q.vai = function (v) {
  /* Wiederholen erneut, während eine Sitzung läuft: zurück zur
     Wahl, wie „← Zurück“. */
  if (v === Q.vista && v === "wiederholen" && Q._sess) { Q.annulla(); return; }
  Q.vista = v; Q.ui().vista = v; Q.uiSalva(); Q.render(); window.scrollTo(0, 0);
};

Q.render = function () {
  Q.renderNav();
  Q.renderTemi();
  Q.renderNotifiche();
  document.getElementById("app").innerHTML = Q.VISTE[Q.vista]();
  if (Q.vista === "werkzeuge" && Q._blocco) {
    var ta = document.getElementById("paste-area");
    if (ta && !ta.value) ta.value = Q._blocco;
  }
};

/* ---------- Thema: in Werkzeuge gewechselt, bleibt gesichert ----------
   Das ?v=2 auf den Blättern zwingt den Browser zum Neuladen: die
   alten CSS aus dem Cache dürfen nicht mehr kommen. */
Q.TEMI = [
  { id: "preussen",      nome: "Preußen",       file: "app/styles/preussen.css?v=34",      colore: "#3f5e94" },
  { id: "bernstein",     nome: "Bernstein",     file: "app/styles/bernstein.css?v=34",     colore: "#c9922f" },
  { id: "buche",         nome: "Buche",         file: "app/styles/buche.css?v=34",         colore: "#a5825c" },
  { id: "tinte",         nome: "Tinte",         file: "app/styles/tinte.css?v=34",         colore: "#7fa3c9" },
  { id: "schulheft",      nome: "Schulheft",      file: "app/styles/schulheft.css?v=34",      colore: "#1f5bb5" },
  { id: "wald",          nome: "Wald",          file: "app/styles/wald.css?v=34",          colore: "#4e7a52" },
  { id: "herbst",        nome: "Herbst",        file: "app/styles/herbst.css?v=34",        colore: "#b35c2a" },
  { id: "nordsee",       nome: "Nordsee",       file: "app/styles/nordsee.css?v=34",       colore: "#4f8f96" },
  { id: "schwarzrotgold", nome: "Schwarzrotgold", file: "app/styles/schwarzrotgold.css?v=34", colore: "#b8912a" },
  { id: "kaffeehaus",     nome: "Kaffeehaus",     file: "app/styles/kaffeehaus.css?v=34",     colore: "#6f4a2f" },
  { id: "bayern",         nome: "Bayern",         file: "app/styles/bayern.css?v=34",         colore: "#2657a8" },
  { id: "maerchen",       nome: "Märchen",        file: "app/styles/maerchen.css?v=34",       colore: "#7c2430" },
  { id: "bauhaus",       nome: "Bauhaus",       file: "app/styles/bauhaus.css?v=34",       colore: "#cf3a2b" },
  { id: "weihnachten",    nome: "Weihnachten",    file: "app/styles/weihnachten.css?v=34",    colore: "#d9a441" },
  { id: "bahnhof",        nome: "Bahnhof",        file: "app/styles/bahnhof.css?v=34",        colore: "#c62f2a" }
];
/* ---------- Weihnachten: kein normales Thema, sondern eines,
   das zur Jahreszeit kommt. Vom 10. Dezember bis zum 10. Januar
   steht es in der Themenwahl, wer es zuletzt hatte, behält es
   nicht über die Zeit hinaus. */
Q.weihnachtenZeit = function () {
  try {
    var d = new Date(), m = d.getMonth(), t = d.getDate();
    return (m === 11 && t >= 10) || (m === 0 && t <= 10);
  } catch (e) { return false; }
};
Q.weihnachtenSaison = function () {
  try { var d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
  catch (e) { return 0; }
};
Q.tema = function () {
  try {
    var t = localStorage.getItem("notizbuch-tema") || "preussen";
    if (t === "weihnachten" && !Q.weihnachtenZeit()) return "preussen";
    return t;
  } catch (e) { return "preussen"; }
};
Q.applicaTema = function (id) {
  var t = Q.TEMI[0];
  Q.TEMI.forEach(function (x) { if (x.id === id) t = x; });
  var link = document.getElementById("tema-css");
  if (link) link.setAttribute("href", t.file);
  Q.schnee();
  Q.laub();
};

/* ---------- Schneefall: nur im Weihnachtsthema. Die Flocken sind
   einmal gewürfelte Elemente, deren Fall die Grafikkarte allein
   trägt (transform-only, keine Timer, kein Neuzeichnen des
   Inhalts); wer weniger Bewegung will, bekommt keine. ---------- */
Q.schnee = function () {
  var alt = document.getElementById("schnee");
  var gewuenscht = false;
  try { gewuenscht = Q.tema() === "weihnachten" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { gewuenscht = Q.tema() === "weihnachten"; }
  if (!gewuenscht) { if (alt) alt.remove(); return; }
  if (alt || !document.body) return;
  var w = document.createElement("div");
  w.id = "schnee";
  w.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden";
  for (var i = 0; i < 34; i++) {
    var f = document.createElement("span");
    var groesse = (2 + Math.random() * 3).toFixed(1);
    f.style.cssText = "position:absolute;top:-10px;border-radius:50%;background:#ffffff;" +
      "width:" + groesse + "px;height:" + groesse + "px;" +
      "box-shadow:0 0 4px rgba(255,255,255,.55);" +
      "left:" + (Math.random() * 100).toFixed(2) + "%;" +
      "opacity:" + (0.45 + Math.random() * 0.45).toFixed(2) + ";" +
      "animation:q-schnee " + (9 + Math.random() * 9).toFixed(1) + "s linear " + (-Math.random() * 18).toFixed(1) + "s infinite;" +
      "will-change:transform";
    w.appendChild(f);
  }
  document.body.appendChild(w);
  if (!Q._schneeStil) {
    Q._schneeStil = true;
    var st = document.createElement("style");
    st.textContent = "@keyframes q-schnee { 0% { transform: translate3d(0, -12px, 0) } 50% { transform: translate3d(26px, 55vh, 0) } 100% { transform: translate3d(-14px, 110vh, 0) } }";
    document.head.appendChild(st);
  }
};

/* ---------- Laubfall: nur im Herbstthema. Gleiches Prinzip wie der
   Schneefall: einmal gewürfelte Blätter, Fall und Drehung trägt
   allein die Grafikkarte (transform-only), und bei reduced-motion
   bleibt der Himmel still. ---------- */
Q.laub = function () {
  var alt = document.getElementById("laub");
  var gewuenscht = false;
  try { gewuenscht = Q.tema() === "herbst" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { gewuenscht = Q.tema() === "herbst"; }
  if (!gewuenscht) { if (alt) alt.remove(); return; }
  if (alt || !document.body) return;
  var w = document.createElement("div");
  w.id = "laub";
  w.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden";
  var farben = ["#b35c2a", "#9c481a", "#c98a2e", "#8a6a1e", "#a04a20"];
  for (var i = 0; i < 16; i++) {
    var f = document.createElement("span");
    var g = (7 + Math.random() * 7).toFixed(1);
    f.style.cssText = "position:absolute;top:-16px;width:" + g + "px;height:" + g + "px;" +
      "background:" + farben[i % farben.length] + ";" +
      "border-radius:72% 0 72% 0;" +
      "left:" + (Math.random() * 100).toFixed(2) + "%;" +
      "opacity:" + (0.5 + Math.random() * 0.4).toFixed(2) + ";" +
      "animation:q-laub " + (11 + Math.random() * 10).toFixed(1) + "s linear " + (-Math.random() * 20).toFixed(1) + "s infinite;" +
      "will-change:transform";
    w.appendChild(f);
  }
  document.body.appendChild(w);
  if (!Q._laubStil) {
    Q._laubStil = true;
    var st = document.createElement("style");
    st.textContent = "@keyframes q-laub { 0% { transform: translate3d(0, -16px, 0) rotate(0deg) } 50% { transform: translate3d(-38px, 55vh, 0) rotate(210deg) } 100% { transform: translate3d(24px, 110vh, 0) rotate(440deg) } }";
    document.head.appendChild(st);
  }
};
/* Der :root-Block des aktiven Themas, genommen aus dem geladenen
   Blatt: er dient den separat geöffneten Seiten (die Lektion in
   einer neuen Seite), die sonst bei festem Licht blieben. */
Q.temaRadice = function () {
  try {
    var fogli = document.styleSheets;
    for (var i = 0; i < fogli.length; i++) {
      var regole = fogli[i] && fogli[i].cssRules;
      if (!regole) continue;
      for (var j = 0; j < regole.length; j++) {
        var r = regole[j];
        if (r.selectorText === ":root" && r.cssText.indexOf("--bg") !== -1) return r.cssText;
      }
    }
  } catch (e) {}
  return "";
};
Q.scegliTema = function (id) {
  try { localStorage.setItem("notizbuch-tema", id); } catch (e) {}
  Q.applicaTema(id);
  Q.render();
};
/* Das Menü bleibt nach der Wahl offen, um die Themen zu
   vergleichen: es schließt nur mit einem Klick außerhalb, wie die
   Klingel. */
Q.chiudiTemi = function () {
  if (!Q._menuTemi) return;
  Q._menuTemi = false;
  Q.render();
};

/* Das Thema ist nur ein Pünktchen, neben dem Titel: die Farbe ist
   die des aktiven Themas; ein Klick öffnet die Liste aller, die
   offen bleibt, bis man außerhalb klickt. */
Q._menuTemi = false;
Q.toggleMenuTemi = function () {
  Q._menuTemi = !Q._menuTemi;
  Q.render();
};
Q.renderTemi = function () {
  var el = document.getElementById("tema-scelta");
  if (!el) return;
  var wahl = Q.TEMI.filter(function (t) { return t.id !== "weihnachten" || Q.weihnachtenZeit(); });
  var corrente = wahl.filter(function (t) { return t.id === Q.tema(); })[0] || wahl[0];
  var pallino = function (t, attivo) {
    return '<svg width="15" height="15" viewBox="0 0 15 15">' +
      '<circle cx="7.5" cy="7.5" r="5" fill="' + t.colore + '" stroke="' + (attivo ? "currentColor" : "transparent") + '" stroke-width="1.6"/>' +
      "</svg>";
  };
  var h = '<div style="position:relative;display:flex;align-items:center">' +
    '<button title="Thema: ' + Q.esc(corrente.nome) + '" aria-label="Thema wechseln" onclick="Q.toggleMenuTemi()"' +
    ' style="background:none;border:none;padding:2px;cursor:pointer;line-height:0;color:var(--muted)">' +
    pallino(corrente, true) + "</button>";
  if (Q._menuTemi) {
    h += '<div onclick="Q.chiudiTemi()" style="position:fixed;inset:0;z-index:55"></div>';
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--card, #ffffff);color:var(--ink, #1d1d1b);border:1px solid var(--line, #cccccc);border-radius:12px;padding:6px;min-width:132px;box-shadow:0 6px 18px rgba(0,0,0,.35);font-family:Arial, \'Helvetica Neue\', sans-serif;font-size:14.5px">';
    Q.TEMI.forEach(function (t) {
      if (t.id === "weihnachten" && !Q.weihnachtenZeit()) return;
      var attivo = t.id === Q.tema();
      h += '<div onclick="Q.scegliTema(\'' + t.id + '\')" title="' + Q.esc(t.nome) + '"' +
        ' style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:14.5px;white-space:nowrap;color:var(' + (attivo ? "--accent" : "--ink") + ', #1d1d1b);' +
        'font-weight:' + (attivo ? "700" : "400") + ';background:' + (attivo ? "var(--bg-soft, #ece5d5)" : "none") + '">' +
        '<svg width="11" height="11" viewBox="0 0 11 11" style="flex:0 0 auto"><circle cx="5.5" cy="5.5" r="4.5" fill="' + t.colore + '"' +
        (attivo ? ' stroke="currentColor" stroke-width="1.4"' : "") + "/></svg>" +
        Q.esc(t.nome) + "</div>";
    });
    h += "</div>";
  }
  el.innerHTML = h + "</div>";
};

/* ---------- Hinweise: keine Popups, nur eine Klingel ---------- */
Q.notifica = function (testo, titel) {
  Q.stato.notifiche = Q.stato.notifiche || [];
  Q.stato.notifiche.unshift({ t: String(testo), d: Q.oggi(), titel: titel || "" });
  if (Q.stato.notifiche.length > 10) Q.stato.notifiche.length = 10;
  Q.speichereZustand();
  Q.renderNotifiche();
};
Q.togliNotifica = function (i) {
  (Q.stato.notifiche || []).splice(i, 1);
  Q.speichereZustand();
  Q.render();
};
Q._menuNotifiche = false;
Q.toggleNotifiche = function () {
  if (Q._menuNotifiche === true) return Q.chiudiNotifiche();
  Q._menuNotifiche = true;
  Q.render();
};
/* Schließen mit einem Hauch von Verblassen: das Panel bleibt einen
   Augenblick mit der Animation, dann geht es wirklich. */
Q.chiudiNotifiche = function () {
  if (Q._menuNotifiche !== true) return;
  Q._menuNotifiche = "schliessen";
  Q.render();
  setTimeout(function () {
    if (Q._menuNotifiche === "schliessen") { Q._menuNotifiche = false; Q.render(); }
  }, 150);
};
Q.animazioni = function () {
  if (document.getElementById("notizbuch-anim")) return;
  var st = document.createElement("style");
  st.id = "notizbuch-anim";
  st.textContent = "@keyframes q-vergeht { from { opacity: 1 } to { opacity: 0 } }" +
    "#notifiche > button:first-child:hover { filter: brightness(.93); }" +
    /* Große unsichtbare Trefferflächen: Klingel und Themenpunkt sind
       klein zu sehen, aber groß zu treffen. */
    "#notifiche > button:first-child, #tema-scelta button { position: relative; }" +
    "#notifiche > button:first-child::before, #tema-scelta button::before" +
    ' { content: ""; position: absolute; inset: -9px; }';
  document.head.appendChild(st);
};
Q.renderNotifiche = function () {
  var el = document.getElementById("notifiche");
  if (!el) return;
  var backupZeigt = (Q.stato.lezioniDaBackup || 0) >= 5 && (Q.stato.lezioniDaBackup || 0) > (Q.stato.backupHinweisGezeigt || 0);
  /* die Einladung kommt einmal pro Weihnachtszeit, bis man sie
     wegwünscht oder das Thema annimmt */
  var weihnachtenEinl = Q.weihnachtenZeit() && Q.tema() !== "weihnachten" &&
    (Q.stato.weihnachtenEinladung || 0) !== Q.weihnachtenSaison();
  var n = (Q.stato.notifiche || []).length + (backupZeigt ? 1 : 0) + (weihnachtenEinl ? 1 : 0);
  var aperto = Q._menuNotifiche !== false;
  var inSchliessen = Q._menuNotifiche === "schliessen";
  var klingel = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var h = '<button title="Hinweise" aria-label="Hinweise" onclick="Q.toggleNotifiche()"' +
    ' style="background:' + (n ? "var(--accent)" : "var(--ink)") + ';color:' + (n ? "var(--accent-ink)" : "var(--bg)") + ';border:1px solid var(--line);padding:8px;margin:-2px 0;cursor:pointer;line-height:0;border-radius:50%">' + klingel + "</button>";
  if (n) h += '<span style="font-size:11.5px;color:var(--accent);margin-left:3px">' + n + "</span>";
  if (aperto) {
    /* Ein Klick außerhalb des Panels schließt es: der unsichtbare
       Schleier darunter nimmt den Rest der Seite. */
    h += '<div onclick="Q.chiudiNotifiche()" style="position:fixed;inset:0;z-index:55"></div>';
    var riga = function (testo, idx, titel, entf) {
      var knopf = "";
      if (entf) knopf = '<button title="Ausblenden, bis wieder etwas dazukommt" onclick="' + entf + '"' +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>';
      else if (idx >= 0) knopf = '<button title="Entfernen" onclick="Q.togliNotifica(' + idx + ')"' +
        ' style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>';
      return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        (titel ? '<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">' + Q.esc(titel) + "</b>" : "") +
        '<span style="display:block;text-align:justify">' + Q.esc(testo) + "</span></span>" + knopf +
        "</div>";
    };
    var corpo = "";
    if (backupZeigt) {
      corpo += riga("Es sind " + Q.stato.lezioniDaBackup + " neue Lektionen seit dem letzten Backup: sichere es, wann du kannst.", -1, "", "Q.togliBackupHinweis()");
    }
    if (weihnachtenEinl) {
      corpo += '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        '<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">Weihnachtszeit</b>' +
        '<span style="display:block;text-align:justify">Vom 10. Dezember bis zum 10. Januar wartet das Thema Weihnachten mit Lichtern, Schnee und einem Wald voller Tannen. Probiere es an, wenn du magst.</span>' +
        '<button class="btn ghost" style="font-size:12.5px;padding:4px 12px;margin:6px 0 0" onclick="Q.chiudiNotifiche(); Q.scegliTema(\'weihnachten\')">Anprobieren</button></span>' +
        '<button title="Ausblenden, bis zur nächsten Weihnachtszeit" onclick="Q.togliWeihnachtenEinladung()"' +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>' +
        "</div>";
    }
    (Q.stato.notifiche || []).forEach(function (a, i) { corpo += riga(a.t, i, a.titel); });
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--bg-soft);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:250px;max-width:300px;box-shadow:0 6px 18px rgba(0,0,0,.35);text-align:left' +
      (inSchliessen ? ';animation:q-vergeht .14s ease-out forwards;pointer-events:none' : "") + '">' +
      (corpo || '<div style="font-size:13.5px;color:var(--muted);padding:4px 0">Alles in Ordnung.</div>') +
      "</div>";
  }
  el.innerHTML = h;
};

/* Der Backup-Hinweis verschwindet auf den roten Strich und bleibt
   weg, bis wieder neue Lektionen dazugekommen sind. */
Q.togliBackupHinweis = function () {
  Q.stato.backupHinweisGezeigt = Q.stato.lezioniDaBackup || 0;
  Q.speichereZustand();
  Q.render();
};

/* die Weihnachtseinladung schweigt bis zur nächsten Saison */
Q.togliWeihnachtenEinladung = function () {
  Q.stato.weihnachtenEinladung = Q.weihnachtenSaison();
  Q.speichereZustand();
  Q.render();
};

/* ---------- Lernpfad (Start) ---------- */
Q.ripassatePerLektion = function (titolo) {
  var n = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione === titolo) n += (c.giuste != null ? c.giuste : (c.ripetizioni || 0));
  });
  return n;
};

/* leichter Oberflächenzustand: offene Kategorien, offene Lektion. */
Q._ui = null;
Q.ui = function () {
  if (!Q._ui) {
    try { Q._ui = JSON.parse(localStorage.getItem("notizbuch-ui") || "{}"); } catch (e) { Q._ui = {}; }
    if (!Q._ui.v || Q._ui.v < 3) {
      Q._ui.v = 3;
      if (!Q._ui.cat) Q._ui.cat = { grammatik: true, kultur: true, wissenschaft: true, lebendig: true };
      Q._ui.note = {};
    }
    if (!Q._ui.cat) Q._ui.cat = { grammatik: true, kultur: true, wissenschaft: true, lebendig: true };
    if (typeof Q._ui.aperta !== "string") Q._ui.aperta = "";
  }
  return Q._ui;
};
Q.uiSalva = function () { try { localStorage.setItem("notizbuch-ui", JSON.stringify(Q._ui)); } catch (e) {} };
Q.catAperta = function (id) { var v = Q.ui().cat[id]; return v === undefined ? true : v; };
Q.toggleCat = function (id) { Q.ui().cat[id] = !Q.catAperta(id); Q.uiSalva(); Q.render(); };
/* Der gewählte Tab des Lernpfads: ohne Wahl die erste Themenwelt. */
Q.pfadTab = function () {
  var t = Q.ui().pfadTab;
  return Q.CATEGORIE.some(function (c) { return c.id === t; }) ? t : (Q.CATEGORIE[0] || {}).id;
};
Q.waehlePfadTab = function (id) { Q.ui().pfadTab = id; Q.uiSalva(); Q.render(); };
Q.toggleApri = function (chiave) {
  Q.ui().aperta = (Q.ui().aperta === chiave) ? "" : chiave;
  Q.uiSalva(); Q.render();
};
/* Die Notizen beginnen geschlossen: man öffnet die Kategorie, die
   man braucht, und „Alles aufklappen“ zeigt alle. Ist alles offen,
   bleibt der Knoten gefärbt, und ein weiterer Klick schließt alles. */
Q.categorieConNote = function () {
  var cats = {};
  Q.LEZIONI.forEach(function (l) {
    if (!(l.grammatica || []).length) return;
    var cat = "sonst";
    for (var i = 0; i < Q.PERCORSO.length; i++) {
      if (Q.PERCORSO[i].chiave === l.argomento) { cat = Q.PERCORSO[i].cat; break; }
    }
    cats[cat] = true;
  });
  return Object.keys(cats);
};
Q.tutteNoteAperte = function () {
  var cats = Q.categorieConNote();
  return cats.length > 0 && cats.every(function (id) { return Q.notaAperta(id); });
};
Q.notaAperta = function (id) {
  var u = Q.ui();
  return !!(u.note && u.note[id] === true);
};
Q.toggleNotaCat = function (id) {
  var u = Q.ui();
  u.note = u.note || {};
  u.note[id] = !Q.notaAperta(id);
  Q.uiSalva(); Q.render();
};
Q.espandiNote = function () {
  var u = Q.ui();
  u.note = u.note || {};
  var apri = !Q.tutteNoteAperte();
  Q.CATEGORIE.forEach(function (c) { u.note[c.id] = apri; });
  Q.uiSalva(); Q.render();
};

/* Die Gruppen innerhalb der Grammatik: sie unterteilen die Themen
   und starten geschlossen; die Kategorie dagegen startet offen.
   „Alles aufklappen“ verhält sich wie bei den Notizen: gefärbt,
   wenn alles offen ist, und der nächste Klick schließt. */
Q.gruppoAperto = function (id) {
  var u = Q.ui();
  return !!(u.gruppi && u.gruppi[id] === true);
};
Q.toggleGruppo = function (id) {
  var u = Q.ui();
  u.gruppi = u.gruppi || {};
  u.gruppi[id] = !Q.gruppoAperto(id);
  Q.uiSalva(); Q.render();
};
Q.tuttiGruppiAperti = function (catId) {
  var gruppi = Q.gruppiDi(catId);
  return !gruppi || gruppi.every(function (g) { return Q.gruppoAperto(g.id); });
};
Q.espandiGruppi = function (catId) {
  var gruppi = Q.gruppiDi(catId);
  if (!gruppi) return;
  var u = Q.ui();
  u.gruppi = u.gruppi || {};
  var apri = !Q.tuttiGruppiAperti(catId);
  gruppi.forEach(function (g) { u.gruppi[g.id] = apri; });
  if (apri) u.cat[catId] = true;
  Q.uiSalva(); Q.render();
};

/* Wie ein Thema „fertig“ wird: nicht mehr durch Selbstbekundung,
   sondern durch aufgehäufte Arbeit. Jede Lektion des Themas ist
   eine Rate und zahlt alles ein, was sie hat, auch wenn sie leicht
   ist: die Lektionen koexistieren und summieren sich; ist die
   Quote voll, ist das Thema fertig — und bleibt fertig, solange
   die Arbeit da ist, die es getan hat. */
Q.QUOTA = { parole: 20, regole: 3, esercizi: 15 };

/* Jede Übung der Lektion zählt zur Quote, außer den entfernten:
   mit Wahl oder nicht, geschrieben oder nicht. */
Q.esercizioValido = function (e) {
  return e && !Q.esercizioNascosto(e.domanda);
};

Q.accumulo = function (chiave) {
  var a = { lektionen: 0, parole: 0, regole: 0, esercizi: 0 };
  Q.LEZIONI.forEach(function (l) {
    if (l.argomento !== chiave || Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    a.lektionen++;
    a.parole += (l.vocabolario || []).length;
    a.regole += (l.grammatica || []).length;
    a.esercizi += (l.esercizi || []).filter(Q.esercizioValido).length;
  });
  return a;
};

/* Was noch fehlt, Stück für Stück: es dient dem Lernpfad, der
   Lektion und dem Block für den Tutor, der so weiß, worauf die
   neue Lektion zielen soll. */
Q.mancaAllaQuota = function (chiave) {
  var a = Q.accumulo(chiave);
  return {
    parole: Math.max(0, Q.QUOTA.parole - a.parole),
    regole: Math.max(0, Q.QUOTA.regole - a.regole),
    esercizi: Math.max(0, Q.QUOTA.esercizi - a.esercizi)
  };
};
Q.quotaRaggiunta = function (chiave) {
  var a = Q.accumulo(chiave);
  return a.parole >= Q.QUOTA.parole && a.regole >= Q.QUOTA.regole && a.esercizi >= Q.QUOTA.esercizi;
};

/* Lektion und Thema tragen oft denselben Titel, und zweimal in
   Folge in derselben Zeile wiegt. */
Q.stessoTitolo = function (a, b) {
  var tok = function (t) { return String(t || "").toLowerCase().split(/[^a-zäöüßà-ú0-9]+/).filter(Boolean); };
  var x = tok(a), y = tok(b);
  if (!x.length || !y.length) return false;
  if (x.join(" ") === y.join(" ")) return true;
  /* Fast gleich: ein Titel, der den anderen fast ganz abdeckt
     („… es, man, dies und das“ neben „… es, man, dies und das Verweisen“),
     liest sich als Wiederholung und braucht keine zweite Zeile. */
  var klein = x.length < y.length ? x : y, gross = x.length < y.length ? y : x;
  var treffer = 0, reste = gross.slice();
  klein.forEach(function (w) {
    var i = reste.indexOf(w);
    if (i >= 0) { treffer++; reste.splice(i, 1); }
  });
  return treffer / Math.max(x.length, y.length) >= 0.8;
};

/* Die echten Lektionen des Themas, in Ankunftsreihenfolge: keine
   versteckt die anderen, jede gibt ihren Teil zur Quote. */
Q.lezioniDiArgomento = function (chiave) {
  return Q.LEZIONI.filter(function (l) { return l.argomento === chiave && !Q.lezioneNascosta(l.titolo); });
};

/* Ein vor langer Zeit von Hand markiertes Thema läuft nach sechs
   Monaten von allein ab; das durch Quote fertige nicht: es bleibt,
   solange die Arbeit da ist. */
Q.SECHSMONATE = 183 * 24 * 3600 * 1000;
Q.isFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) return true;
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return false;
  var ts = typeof v === "number" ? v : parseInt(v, 10);
  return (Date.now() - ts) < Q.SECHSMONATE;
};
Q.dataFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) {
    Q.stato.quotaFatto = Q.stato.quotaFatto || {};
    if (!Q.stato.quotaFatto[chiave]) { Q.stato.quotaFatto[chiave] = Date.now(); Q.speichereZustand(); }
    return new Date(Q.stato.quotaFatto[chiave]).toLocaleDateString("de-DE");
  }
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return "";
  return new Date(typeof v === "number" ? v : parseInt(v, 10)).toLocaleDateString("de-DE");
};

Q.viewPfad = function () {
  var tot = Object.keys(Q.stato.carte).length;

  var keinStore = Q.storageOK ? "" :
    '<div class="notice"><b>Achtung:</b> ' + Q.i("die Fortschritte hier gehen verloren: sichere eine Kopie in <b>Werkzeuge</b> und lege sie bei der Rückkehr wieder ab.") + "</div>";
  var keineLektionen = Q.LEZIONI.length ? "" :
    '<div class="notice"><b>' + Q.i("Keine Lektionsdatei gefunden.") + '</b> Der Ordner <b>lektionen/</b> muss neben der index.html liegen und Dateien namens lektion-01.js, lektion-02.js, … enthalten. ' +
    Q.i("Oder ziehe die Lektionsdateien hierher: sie bleiben in deinen Fortschritten.") +
    (Q.diagnostica.length ? '<span class="hint">Versuchsdetails: ' + Q.esc(Q.diagnostica.join(" · ")) + "</span>" : "") +
    "</div>";

  var hinweis = "";
  if (Q._hinweis) {
    hinweis = '<div class="notice ok">' + Q.esc(Q._hinweis) + "</div>";
    Q._hinweis = "";
  }

  var willkommen = "";
  if (!tot) {
    willkommen = '<div class="card"><h3>Willkommen</h3>' +
      '<div class="session-lesson"><b>1.</b> ' + Q.i("Klicke ein Thema, um den Block für den Tutor zu kopieren.") + "</div>" +
      '<div class="session-lesson"><b>2.</b> ' + Q.i("Füge die Lektion des Tutors in <b>Werkzeuge</b> ein und drücke <b>Lektion importieren</b>.") + "</div>" +
      '<div class="session-lesson"><b>3.</b> ' + Q.i("Jeden Tag: <b>Wiederholen</b>.") + "</div>" +
      "</div>";
  }

  var html = hinweis + keinStore + keineLektionen + willkommen;

  /* Der Lernpfad liegt als Buch da, die Themenwelten sind seine
     Lesebänder: sie treten über den Rand des Buches hinaus und
     laufen an seiner Seite weit hinab; das gewählte zieht sich am
     weitesten heraus und färbt sich. Alle Bänder sind gleich
     breit und runden sich unten; die Einkerbung oben malen wir
     als Dreieck, damit die Ecken unten rund bleiben dürfen. Die
     Bänder liegen über den Zierrahmen der Themen, damit keine
     Linie sie schneidet. Kein Titel darüber: die Bänder selbst
     sagen, was das Buch enthält. */
  var griffe = "";
  Q.CATEGORIE.forEach(function (c2) {
    var aktiv = c2.id === Q.pfadTab();
    var n = Q.PERCORSO.filter(function (r) { return r.cat === c2.id; }).length;
    griffe += '<button type="button" role="tab" aria-selected="' + aktiv + '" data-tip="' + Q.esc(c2.titel) + '"' +
      ' onclick="Q.waehlePfadTab(\'' + c2.id + '\')"' +
      ' style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;' +
      'font-family:inherit;font-weight:600;font-size:16px;text-align:center;width:126px;height:150px;box-sizing:border-box;' +
      'padding:' + (aktiv ? "30px 10px 34px" : "13px 8px 44px") + ';cursor:pointer;border:none;' +
      'margin-top:' + (aktiv ? "-42px" : "-32px") + ';align-self:flex-start;' +
      'position:relative;z-index:2;border-radius:0 0 10px 10px;' +
      'background:' + (aktiv ? "var(--accent)" : "var(--bg-soft)") + ";" +
      'color:' + (aktiv ? "var(--accent-ink)" : "var(--ink)") + ';">' +
      '<svg viewBox="0 0 18 8" aria-hidden="true" style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:18px;height:8px;pointer-events:none"><path d="M0 0 H18 L9 8 Z" fill="var(--bg)"/></svg>' +
      '<span style="display:inline-flex;width:16px;height:16px">' + (c2.icona || "") + "</span>" +
      '<span style="line-height:1.2">' + Q.esc(c2.titolo) + "</span>" +
      '<span style="font-size:11px;font-weight:400;padding:1px 8px;border-radius:999px;' +
      'background:' + (aktiv ? "var(--accent-ink)" : "var(--line)") + ";color:" + (aktiv ? "var(--accent)" : "var(--ink)") + ';">' + n + "</span></button>";
  });

  html += '<div class="card"><div style="display:flex;align-items:flex-start;gap:6px;flex-wrap:wrap;row-gap:28px">' +
    '<div role="tablist" style="display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap">' + griffe + "</div></div>" +
    (Q.LEZIONI.length ? "" : '<p class="hint">' + Q.i("Die hinzugefügten Lektionen erscheinen unten unter ihren Themen.") + "</p>");

  var renderThemen = function (liste) {
    var h = "";
    liste.forEach(function (r, i) {
      var ls = Q.lezioniDiArgomento(r.chiave);
      var fertig = Q.isFatto(r.chiave);
      var cls = ls.length ? (fertig ? "done" : "has") : "";
      var badge = fertig ? '<span class="badge">fertig</span>'
                  : (ls.length ? '<span class="badge gold">im Gange</span>' : '<span class="badge grey">zu machen</span>');
      var fre = ls.length ? '<span class="freccia">' + (Q.ui().aperta === r.chiave ? "▾" : "▸") + "</span>" : "";
      /* Nummer, Pfeil und auch der Platz zwischen ihnen öffnen die
         Lektionen: der Klick liegt am Behälter, nicht an den Stücken */
      var num = '<span class="num">' + (i + 1) + "</span>";
      var meta = "";
      if (ls.length) {
        var a = Q.accumulo(r.chiave);
        var rip = ls.reduce(function (n, x) { return n + Q.ripassatePerLektion(x.titolo); }, 0);
        var echte = ls.filter(function (x) { return !Q.lezioneEsempio(x); });
        meta = '<br><span style="color:var(--muted);font-size:12.5px">';
        if (echte.length === 1 && !Q.stessoTitolo(echte[0].titolo, r.titolo)) meta += Q.esc(echte[0].titolo) + " · ";
        else if (echte.length > 1) meta += echte.length + " Lektionen · ";
        if (fertig) {
          meta += a.parole + " Wörter · " + a.regole + " Regeln · " + a.esercizi + " Übungen";
        } else {
          meta += "Quote: " + a.parole + "/" + Q.QUOTA.parole + " Wörter · " +
            a.regole + "/" + Q.QUOTA.regole + " Regeln · " +
            a.esercizi + "/" + Q.QUOTA.esercizi + " Übungen";
        }
        if (rip) meta += " · " + rip + (rip === 1 ? "mal wiederholt" : "mal wiederholt");
        meta += "</span>";
      }
      h += '<div class="roadmap-item ' + cls + '"><div class="numwrap' + (ls.length ?
        ' cliccabile" data-tip="Lektionen darunter öffnen" onclick="Q.toggleApri(\'' + Q.esc(r.chiave) + '\')' : "") + '">' +
        num + fre + "</div>" +
        '<div class="t"><b class="lezione-link" data-tip="Diese Lektion mit dem Tutor machen" onclick="Q.kopiereLektion(\'' + Q.esc(r.chiave) + '\', this)">' + Q.esc(r.titolo) + "</b>" + meta + "</div>" + badge + "</div>";
    });
    return h;
  };

  /* Die Themenwelten hängen nun am Titel oben; hier nur der
     Inhalt der gewählten Welt. */

  var cat = Q.CATEGORIE.filter(function (c) { return c.id === Q.pfadTab(); })[0] || Q.CATEGORIE[0];
  var themen = Q.PERCORSO.filter(function (r) { return r.cat === cat.id; });
  var gruppi = Q.gruppiDi(cat.id);
  var espandi = "";
  if (gruppi) {
    espandi = '<button class="btn' + (Q.tuttiGruppiAperti(cat.id) ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiGruppi(\'' + cat.id + '\')">Alles aufklappen</button>';
  }
  var linke = '<div class="cat pfad-links" style="flex:1 1 330px;min-width:280px">' +
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 10px">' +
    '<p class="cat-sub" style="margin:0;flex:1 1 220px">' + Q.esc(cat.sotto) + "</p>" +
    espandi + "</div>";
  if (gruppi) {
    gruppi.forEach(function (g) {
      var drin = themen.filter(function (r) { return r.gruppo === g.id; });
      if (!drin.length) return;
      var gAp = Q.gruppoAperto(g.id);
      linke += '<h5 class="grp-h" onclick="Q.toggleGruppo(\'' + g.id + '\')">' + Q.esc(g.titolo) +
        '<span class="cat-n">' + drin.length + '</span><span class="cat-fre">' + (gAp ? "▾" : "▸") + "</span></h5>";
      if (gAp) linke += renderThemen(drin);
    });
  } else {
    linke += renderThemen(themen);
  }
  linke += "</div>";

  /* Rechts der Inhalt der gewählten Lektion, erst wenn man links
     geklickt hat; auf schmalen Bildschirmen rutscht die Spalte
     unter die Liste. */
  var gewaehlt = null;
  themen.forEach(function (r) { if (r.chiave === Q.ui().aperta) gewaehlt = r; });
  var rechte = "";
  if (gewaehlt) {
    var ls = Q.lezioniDiArgomento(gewaehlt.chiave);
    rechte = '<h4 style="margin:0 0 4px;font-family:Georgia,serif;font-size:19px">' + Q.esc(gewaehlt.titolo) + "</h4>";
    ls.forEach(function (x, ord) { rechte += Q.lektionKoerper(x, gewaehlt.chiave, ls.length > 1, ord); });
    if (!ls.length) rechte += '<p class="hint" style="margin:6px 0 0">Für dieses Thema ist noch keine Lektion importiert.</p>';
  } else {
    rechte = '<p class="hint" style="margin:0">' + Q.i("Klicke links auf eine Lektion, um ihren Inhalt hier zu sehen.") + "</p>";
  }

  /* Der alte Platz der Themenleiste: nun die Schwierigkeit, als
     schmale Griffel am rechten Rand, die aus der Karte
     herausragen; das gewählte blättert sich heraus. Auf schma-
     len Bildschirmen rücken die Griffel neben die Themenliste,
     der Lektionsinhalt wandert darunter. */
  var leiste = '<div role="group" aria-label="Schwierigkeit" class="pfad-leiste" style="display:flex;flex-direction:column;gap:9px;align-items:flex-end;flex:0 0 auto;padding:6px 0;margin:6px -30px 6px 0">';
  Q.SCHWIERIGKEITEN.forEach(function (s) {
    var aktiv = s.id === Q.schwierigkeit();
    leiste += '<button type="button" data-tip="' + Q.esc(s.kurz) + '"' +
      ' onclick="Q.waehleSchwierigkeit(\'' + s.id + '\')"' +
      ' style="writing-mode:vertical-rl;font-family:inherit;font-weight:600;font-size:13px;padding:12px 8px;cursor:pointer;' +
      'border:1px solid var(--line);border-radius:0 9px 9px 0;' +
      'background:' + (aktiv ? "var(--accent)" : "var(--bg-soft)") + ";" +
      'color:' + (aktiv ? "var(--accent-ink)" : "var(--ink)") + ';">' + Q.esc(s.nome) + "</button>";
  });
  leiste += "</div>";

  html += '<style>@media (max-width:700px){' +
    '.pfad-links{min-width:0 !important;flex:1 1 190px !important}' +
    '.pfad-leiste{order:2 !important;margin:6px -18px 6px 0 !important}' +
    '.pfad-rechte{order:3 !important;flex:1 1 100% !important}}</style>';
  html += '<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap">' + linke +
    '<div class="cat pfad-rechte" style="flex:1.4 1 360px;min-width:280px">' + rechte + "</div>" + leiste + "</div>";
  return html + "</div>";
};

/* Die Lektion in einer Seite ganz für sich: sauber, zum Lesen oder
   zum Drucken, in einem eigenen Tab. */
Q.lektionNeueSeite = function (chiave, ordnung) {
  var ls = Q.lezioniDiArgomento(chiave);
  var l = ls.length ? ls[ordnung || 0] : Q.lezionePerArgomento(chiave);
  if (!l || typeof window.open !== "function") return;
  var w = window.open("", "_blank");
  if (!w) return;
  var arg = "";
  for (var i = 0; i < Q.PERCORSO.length; i++) if (Q.PERCORSO[i].chiave === chiave) { arg = Q.PERCORSO[i].titolo; break; }
  var pb = function (t, rat) {
    return '<button class="parla" data-tip="' + Q.esc(rat || "Anhören") + '" data-p="' + Q.esc(t) + '" onclick="qt(this)">&#128266;</button>';
  };
  var h = '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>' + Q.esc(l.titolo) + '</title><style>' + Q.temaRadice() +
    'body{font-family:Georgia,serif;max-width:720px;margin:32px auto;padding:0 22px;color:var(--ink,#2a2a24);background:var(--bg,#faf7ef);line-height:1.55}' +
    'h1{font-size:26px;margin:0} .meta{color:var(--muted,#8a8272);font-size:14px;margin:4px 0 0}' +
    'h2{font-size:18px;border-bottom:1px solid var(--line,#d8d2c0);padding-bottom:4px;margin:26px 0 8px}' +
    '.grammar-item{margin:10px 0;overflow-wrap:anywhere;hyphens:auto} .example{color:var(--muted,#6b6455);font-style:italic}' +
    '.vocab-row{display:flex;gap:14px;border-bottom:1px dotted var(--line,#d8d2c0);padding:6px 0}' +
    '.vocab-row .it{flex:0 0 170px;min-width:0;font-weight:700;overflow-wrap:anywhere;hyphens:auto} .vocab-row .testo{flex:1;min-width:0;overflow-wrap:anywhere;hyphens:auto} .vocab-row .def{display:block} .vocab-row .note{display:block;color:var(--muted,#8a8272);font-size:13px}' +
    '.parla{background:none;border:none;cursor:pointer;color:var(--muted,#8a8272);font-size:14px;padding:0 2px;line-height:1;vertical-align:middle;margin-right:5px}' +
    '.ex{margin:10px 0} .ex .q{margin-bottom:2px} .ex .ops{margin:4px 0 0}' +
    '.op{display:inline-block;border:1px solid var(--line,#b9b2a0);border-radius:8px;padding:2px 9px;margin:3px 4px 0 0;font-size:14px;background:none;cursor:pointer;font-family:Georgia,serif;color:var(--ink,#2a2a24)}' +
    '.op.giusta{border-color:var(--verde,#5f7d43);color:var(--verde,#3f5c28);font-weight:600} .op.sbagliata{border-color:var(--rosso,#b04a3a);color:var(--rosso,#b04a3a)}' +
    '.op.spenta{opacity:.45;cursor:default} .escount{color:var(--muted,#8a8272);font-size:14px;margin:4px 0 8px}' +
    '</style></head><body>' +
    "<h1>" + Q.esc(l.titolo) + '</h1><p class="meta">' + Q.esc(arg) + "</p>";
  if (l.grammatica && l.grammatica.length) {
    h += "<h2>Grammatik</h2>";
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + '</b><div class="example">' + pb(g.regola, "Regel anhören") + Q.i(Q.esc(g.regola)) +
        (g.esempio ? "</div><div>" + pb(g.esempio, "Beispiel anhören") + Q.i(Q.esc(g.esempio)) : "") + "</div></div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += "<h2>Wortschatz</h2>";
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + pb(v.it, "Wort anhören") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + pb(v.def || v.en, "Definition anhören") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var esercizi = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta"; });
  if (esercizi.length) {
    h += "<h2>Übungen</h2>" + '<p class="escount" id="escount">Gelöst 0 von ' + esercizi.length + "</p>";
    esercizi.forEach(function (e, ei) {
      var detto = Q.dettoPuro(e.domanda);
      h += '<div class="ex"><div class="q">' + pb(detto, "Satz anhören") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
        '<div class="ops">' + Q.mische((e.opzioni || []).slice()).map(function (o) {
          return '<button type="button" class="op"' + (o === e.risposta ? ' data-giusta="1"' : "") + ' onclick="qp(this)">' + Q.esc(o) + "</button>";
        }).join("") + "</div></div>";
    });
  }
  h += "<scr" + "ipt>" +
    "var ok=0,tot=" + esercizi.length + ";" +
    "function qp(b){var ex=b.closest('.ex');if(!ex||ex.dataset.fatto)return;" +
    "if(b.dataset.giusta){ex.dataset.fatto='1';b.classList.add('giusta');" +
    "Array.prototype.forEach.call(ex.querySelectorAll('.op'),function(o){o.disabled=true;if(o!==b)o.classList.add('spenta');});" +
    "ok++;document.getElementById('escount').textContent='Gelöst '+ok+' von '+tot+(ok===tot?' \\u2014 alle richtig.':'');}" +
    "else{b.classList.add('sbagliata');setTimeout(function(){b.classList.remove('sbagliata');},900);}}" +
    "function qt(b){try{var u=new SpeechSynthesisUtterance(b.dataset.p);u.lang='de-DE';speechSynthesis.speak(u);}catch(e){}}" +
    "</scr" + "ipt>" +
    "</body></html>";
  w.document.write(h);
  w.document.close();
};

/* Der Sprung: sanft zur gewählten Sektion der Lektion. */
Q.springeZu = function (id) {
  var el = (typeof document !== "undefined") ? document.getElementById(id) : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

Q.lektionKoerper = function (l, chiave, mehrfach, ordnung) {
  var sektion = String(chiave || "x").replace(/[^a-zA-Z0-9]+/g, "-") + "-" + (ordnung || 0);
  var spring = function (ziel, ikon, text) {
    return '<button class="btn ghost" style="font-size:12px;padding:3px 10px;margin:0;display:inline-flex;align-items:center;gap:6px" onclick="Q.springeZu(\'' + ziel + '\')">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ikon + "</svg>" + text + "</button>";
  };
  var spruenge = '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 6px">' +
    '<span style="color:var(--muted);font-size:12.5px">Zu:</span>' +
    (l.grammatica && l.grammatica.length ? spring("lp-g-" + sektion, '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', "Grammatik") : "") +
    (l.vocabolario && l.vocabolario.length ? spring("lp-w-" + sektion, '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6"/>', "Wortschatz") : "") +
    ((l.esercizi || []).some(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); })
      ? spring("lp-u-" + sektion, '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>', "Übungen") : "") +
    "</div>";
  var h = '<div style="padding:10px 0">' +
    (mehrfach ? '<p style="font-weight:700;margin:8px 0 2px">' + Q.esc(l.titolo) + "</p>" : "") +
    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-bottom:2px">' + spruenge +
    '<button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.lektionNeueSeite(\'' + Q.esc(chiave) + '\', ' + (ordnung || 0) + ')">In einer neuen Seite öffnen</button></div>';
  if (l.grammatica && l.grammatica.length) {
    h += '<h4 id="lp-g-' + sektion + '" style="font-family:Georgia,serif;margin:10px 0 4px">Grammatik</h4>';
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
        '<div class="rule">' + Q.sprechknoten(g.regola, "Regel anhören") + Q.i(Q.esc(g.regola)) + "</div>" +
        (g.esempio ? '<div class="example">' + Q.sprechknoten(g.esempio, "Beispiel anhören") + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += '<h4 id="lp-w-' + sektion + '" style="font-family:Georgia,serif;margin:10px 0 4px">Wortschatz</h4>';
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + Q.sprechknoten(v.it, "Wort anhören") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + Q.sprechknoten(v.def || v.en, "Definition anhören") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var numWahlen = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); }).length;
  if (numWahlen) h += '<h4 id="lp-u-' + sektion + '" style="font-family:Georgia,serif;margin:12px 0 4px">Übungen (' + numWahlen + ")</h4>" + Q.lektionUebungen(l, chiave);
  var a = Q.accumulo(chiave);
  h += '<p class="hint">Quote des Themas: ' + a.parole + "/" + Q.QUOTA.parole + " Wörter · " +
    a.regole + "/" + Q.QUOTA.regole + " Regeln · " + a.esercizi + "/" + Q.QUOTA.esercizi + " Übungen" +
    (Q.isFatto(chiave) ? " — erreicht." : ".") + "</p>";
  var m = Q.mancaAllaQuota(chiave), esFehlen = [];
  if (m.parole) esFehlen.push(m.parole + (m.parole === 1 ? " Wort" : " Wörter"));
  if (m.regole) esFehlen.push(m.regole + (m.regole === 1 ? " Regel" : " Regeln"));
  if (m.esercizi) esFehlen.push(m.esercizi + (m.esercizi === 1 ? " Übung" : " Übungen"));
  if (esFehlen.length) {
    h += '<p class="hint">Es fehlen noch: ' + esFehlen.join(", ") +
      ". Auch eine leichte Lektion gibt ihren Teil dazu.</p>";
  }
  if (Q.isFatto(chiave)) h += '<p class="hint">Thema fertig' + (Q.dataFatto(chiave) ? " am " + Q.esc(Q.dataFatto(chiave)) : "") +
    ": es bleibt fertig, solange die Arbeit da ist, die es getan hat.</p>";
  var argLektion = encodeURIComponent(l.titolo).replace(/'/g, "\\'");
  h += '<button class="btn ghost" style="margin-top:10px" onclick="Q.loescheLektion(\'' + argLektion + '\')">Diese Lektion löschen</button>' +
    '<p class="hint" style="margin-top:4px">Falls der Tutor danebengegriffen hat: die Lektion verlässt die Fortschritte mit allem, was sie geschaffen hat. Das danach gemachte Backup enthält sie nicht mehr.</p>';
  return h + "</div>";
};

/* Die Übungen innerhalb der Lektion: sie werden hier beantwortet,
   in zufälliger Ordnung, mit den falschen aus dem Vorrat. Sind
   alle richtig, ist die Lektion in Ordnung; das Thema wird fertig,
   wenn die Quote der Arbeit voll ist. */
Q.lektionUebungen = function (l, chiave) {
  var es = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); });
  if (!Q._lezEx || Q._lezEx.chiave !== chiave || Q._lezEx.n !== es.length) {
    Q._lezEx = { chiave: chiave, n: es.length,
      ordnung: Q.mische(es.map(function (_, i) { return i; })),
      opz: es.map(function (e) { return Q.uebungsoptionen(e); }),
      giuste: es.map(function (e) { return e.risposta; }),
      geloest: {}, falsch: {} };
  }
  var s = Q._lezEx, gel = Object.keys(s.geloest).length;
  var h = '<p class="hint" style="margin:2px 0 6px">Gelöst ' + gel + " von " + es.length + (gel === es.length ? " — alle richtig." : "") + "</p>";
  s.ordnung.forEach(function (i) {
    var e = es[i];
    h += '<div class="grammar-item"><div class="rule">' + Q.sprechknoten(Q.dettoPuro(e.domanda), "Satz anhören") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
      '<div class="ex-mini">' + s.opz[i].map(function (o, k) {
        var cl = "";
        if (s.geloest[i]) cl = o === e.risposta ? "giusta" : "spenta";
        else if (s.falsch[i] === k) cl = "sbagliata";
        return "<span" + (cl ? ' class="' + cl + '"' : "") + ' onclick="Q.antwortLektionUebung(' + i + "," + k + ')" style="cursor:pointer">' + Q.esc(o) + "</span>";
      }).join("") + "</div></div>";
  });
  if (gel === es.length) {
    h += '<p class="hint">Alle richtig: diese Lektion ist in Ordnung.</p>';
  }
  return h;
};

Q.antwortLektionUebung = function (i, k) {
  var s = Q._lezEx;
  if (!s || !s.opz[i] || s.geloest[i]) return;
  if (s.opz[i][k] === s.giuste[i]) {
    s.geloest[i] = true;
    delete s.falsch[i];
  } else {
    s.falsch[i] = k;
  }
  Q.render();
};

/* ---------- Wiederholen: fällige Karten + Übungen mit Wahl ---------- */
Q._sess = null; Q._aufdeck = false;

/* ---------- Ausschlüsse: der innere Verschluss von „Löschen“.
   Keine Oberfläche: wer gelöscht ist, bleibt gelöscht, auch wenn
   die Lektion über einen Neuimport oder eine Kapseldatei
   zurückkommt. ---------- */
Q.lezioneNascosta = function (titolo) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.lezioni && Q.stato.nascosti.lezioni[titolo]);
};

/* Die Beispiele zeigen, wie eine Lektion aussieht, aber sie
   nähren das Lernen nicht: keine Karten, keine Übungen, keine
   Quote. */
Q.lezioneEsempio = function (l) {
  return !l || !!l.esempio || /^Beispiel:/.test(l.titolo || "");
};

Q.esercizioNascosto = function (domanda) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.esercizi && Q.stato.nascosti.esercizi[domanda]);
};

Q.cartaNascosta = function (c) {
  var k = (c && c.it) + "|" + ((c && c.lezione) || "");
  return !!(Q.stato.nascosti && Q.stato.nascosti.carte && Q.stato.nascosti.carte[k]);
};

/* Löschen ist endgültig: die Bestätigung ist das einzige Netz.
   Die Karte verlässt die Fortschritte und den Korpus der
   angenommenen Lektionen; der Ausschluss bleibt nur als
   Verschluss, damit die Lektion nicht aus einem Neuimport oder
   einer Kapseldatei zurückspunkte. */
Q.loescheKarte = function () {
  var s = Q._sess;
  if (!s || !s.warteschlange[s.idx] || s.warteschlange[s.idx].tipo !== "karte") return;
  var c = s.warteschlange[s.idx].c;
  if (!confirm("Die Karte „" + c.it + "“ löschen? Für immer.")) return;
  delete Q.stato.carte[Q.normalizza(c.it) + "||" + Q.normalizza(c.def)];
  Q.stato.nascosti.carte[(c.it || "") + "|" + (c.lezione || "")] = true;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.vocabolario) l.vocabolario = l.vocabolario.filter(function (v) {
      return !v || !(v.it === c.it && (v.def || v.en) === c.def);
    });
  });
  Q.speichereZustand();
  s.warteschlange.splice(s.idx, 1);
  if (s.idx >= s.warteschlange.length) s.idx = s.warteschlange.length;
  /* die nächste Karte startet sauber, ohne die Antwort der
     entfernten */
  s.fatto = false; s.scelta = -1; Q._aufdeck = false;
  Q.render();
};

/* Löschen ist endgültig: Bestätigung, dann verlässt die Übung den
   Korpus der angenommenen Lektionen und verliert ihre Fortschritte;
   der Ausschluss bleibt als Verschluss gegen den Neuimport der
   Lektion. */
Q.loescheUebung = function () {
  var s = Q._sess;
  if (!s || !s.warteschlange[s.idx] || s.warteschlange[s.idx].tipo !== "ex") return;
  var ex = s.warteschlange[s.idx].ex;
  if (!confirm("Diese Übung löschen? Für immer.")) return;
  Q.stato.nascosti.esercizi[ex.domanda || ""] = true;
  delete Q.stato.esercizi[ex.domanda];
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.esercizi) l.esercizi = l.esercizi.filter(function (e) { return !e || e.domanda !== ex.domanda; });
  });
  Q.speichereZustand();
  s.warteschlange.splice(s.idx, 1);
  if (s.idx >= s.warteschlange.length) s.idx = s.warteschlange.length;
  s.fatto = false; s.scelta = -1; Q._aufdeck = false;
  Q.render();
};

/* Löscht die Lektion aus den Fortschritten, mit den Karten und
   Übungen, die sie geschaffen hat. Der Titel kommt kodiert an
   (der Apostroph würde das onclick zerbrechen). Ist es eine
   Lektion aus dem Ordner (von hier nicht umschreibbar), hält der
   Ausschluss allein sie für immer draußen. */
Q.loescheLektion = function (titoloKod) {
  var titolo;
  try { titolo = decodeURIComponent(titoloKod); } catch (e) { titolo = titoloKod; }
  var l = null;
  Q.LEZIONI.forEach(function (x) { if (x.titolo === titolo) l = x; });
  if (!l) return;
  if (!confirm("„" + l.titolo + "“ mit ihren Karten löschen? Für immer.")) return;
  Q.stato.nascosti.lezioni[l.titolo] = true;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    if (Q.stato.lezioniAdottate[id] && Q.stato.lezioniAdottate[id].titolo === l.titolo) delete Q.stato.lezioniAdottate[id];
  });
  Object.keys(Q.stato.carte).forEach(function (k) {
    if (Q.stato.carte[k].lezione === l.titolo) delete Q.stato.carte[k];
  });
  (l.esercizi || []).forEach(function (e) {
    if (e && e.domanda) delete Q.stato.esercizi[e.domanda];
  });
  Q.speichereZustand();
  Q.assorbiLektionen();
  Q.render();
};

Q.mische = function (arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};

/* Nur Grammatikübungen: den Wortschatz trainieren die Karten.
   Das freie Schreiben macht der Tutor. */
/* Die Optionen einer Auswahlübung: die richtige Antwort plus 4
   falsche, zufällig aus dem Vorrat gezogen (oder aus den festen
   Optionen der alten Lektionen). Ordnung bei jedem Aufruf
   gemischt: wer sie benutzt, bewahrt sie in der Sitzung auf, um
   sie nicht bei jedem Neuaufbau neu zu werfen. */
Q.uebungsoptionen = function (e) {
  var giusta = e.risposta;
  var brutte = (e.pool && e.pool.length ? e.pool : (e.opzioni || []).filter(function (o) { return o && o !== giusta; }));
  brutte = Q.mische(brutte.filter(function (o, i, a) { return o && o !== giusta && a.indexOf(o) === i; })).slice(0, 4);
  return Q.mische([giusta].concat(brutte));
};

/* Alle Auswahlübungen aller Lektionen: die Regeln sind für alle
   dieselben (Ausschlüsse, Kalender, gültige Optionen). Dass eine
   Übung nicht reiner Wortschatz ist, entscheidet der Tutor, wenn
   er sie schreibt, nicht ein Filter hier. */
Q.alleUebungen = function () {
  var out = [];
  Q.LEZIONI.forEach(function (l) {
    if (Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    (l.esercizi || []).forEach(function (e) {
      if (e.tipo === "scelta" && ((e.opzioni && e.opzioni.length > 1) || (e.pool && e.pool.length)) && !Q.esercizioNascosto(e.domanda) && Q.esercizioFaellig(e.domanda)) out.push({ tipo: "ex", ex: e, lezione: l.titolo });
    });
  });
  return out;
};

Q.uebungenBereit = function () {
  return Math.min(12, Q.alleUebungen().length);
};

Q.baueWarteschlange = function (tipo) {
  var warteschlange = [];
  if (tipo !== "uebungen") {
    warteschlange = Q.mische(Q.carteScadenza().map(function (c) { return { tipo: "karte", c: c }; }));
  }
  if (tipo !== "karten") {
    warteschlange = Q.mische(Q.alleUebungen()).slice(0, 12);
  }
  return warteschlange;
};

/* Die Stimme des Browsers: die Wörter hört man, man liest sie
   nicht nur. Kein Server, kein Netz: es ist speechSynthesis, und
   wenn der Browser sie nicht hat, erscheint der Knopf nicht. */
Q.dettoPuro = function (t) {
  return String(t || "").replace(/<[^>]*>/g, " ").replace(/_{2,}/g, "\u2026").replace(/\s+/g, " ").trim();
};

Q.sprechknoten = function (testo, hinweis) {
  if (typeof window.speechSynthesis === "undefined") return "";
  return '<button class="parla" data-tip="' + Q.esc(hinweis || "Anhören") +
    '" data-parla="' + Q.esc(testo) + '" onclick="event.stopPropagation(); Q.sprichText(this)">&#128266;</button>';
};
/* Unter den deutschen Stimmen des Systems wählt man die beste:
   die Stimmen Natural, Enhanced oder Premium, wenn der Rechner
   sie hat. */
/* Die deutschen installierten Stimmen, und die in Werkzeuge
   gewählte; „Automatisch“ nimmt die beste: Natural, Enhanced
   oder Premium, wenn das System sie hat. */
Q.stimmenDeutsch = function () {
  if (typeof window.speechSynthesis === "undefined") return [];
  try { return speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); }); }
  catch (e) { return []; }
};
Q.stimme = function () {
  try { return localStorage.getItem("notizbuch-stimme") || ""; } catch (e) { return ""; }
};
Q.waehleStimme = function (id) {
  try {
    if (id) localStorage.setItem("notizbuch-stimme", id);
    else localStorage.removeItem("notizbuch-stimme");
  } catch (e) {}
  Q.render();
};
Q.waehleStimmeN = function (i) {
  if (i < 0) { Q.waehleStimme(""); return; }
  var v = Q.stimmenDeutsch()[i];
  if (v) Q.waehleStimme(v.voiceURI || v.name);
};
Q.deutscheStimme = function () {
  var v = Q.stimmenDeutsch();
  if (!v.length) return null;
  var gewuenscht = Q.stimme();
  if (gewuenscht) {
    var gefunden = v.filter(function (x) { return (x.voiceURI || x.name) === gewuenscht || x.name === gewuenscht; })[0];
    if (gefunden) return gefunden;
  }
  var schoene = v.filter(function (x) { return /natural|enhanced|premium/i.test(x.name); });
  return (schoene.length ? schoene : v)[0];
};
Q.sprich = function (testo) {
  if (typeof window.speechSynthesis === "undefined") return;
  try {
    /* nur die Zeichen wegnehmen, die das Vorlesen stören: die
       Umlaute bleiben, wie sie sind — sie sind Deutsch, nicht
       Schmücken. */
    testo = String(testo)
      .replace(/[«»„““”]/g, "'").replace(/[‘’]/g, "'")
      .replace(/[—–]/g, "-").replace(/…/g, "...");
    var u = new SpeechSynthesisUtterance(testo);
    u.lang = "de-DE";
    u.rate = 0.95;
    var v = Q.deutscheStimme();
    if (v) u.voice = v;
    /* Nie cancel, während das Modul synthetisiert: der generische
       Teil von speech-dispatcher stirbt mitten in piper und bleibt
       stumm, bis der Dämon neu startet. Klicks in Folge sprechen
       in der Warteschlange, einer nach dem anderen; über vier
       Wartende gehen die neuen verloren, die Warteschlange wächst
       ohnehin schneller als piper. */
    if ((Q._sprechWarteschlange || 0) < 4) {
      Q._sprechWarteschlange = (Q._sprechWarteschlange || 0) + 1;
      u.onend = u.onerror = function () { Q._sprechWarteschlange = Math.max(0, (Q._sprechWarteschlange || 1) - 1); };
      speechSynthesis.speak(u);
    }
  } catch (e) {}
};
/* Das echte Audio des Wiktionary, wenn das Wort es hat: man sucht
   einmal unter den Commons-Dateien und merkt sich die Adresse;
   sonst spricht die Stimme des Browsers. Die Sätze gehen direkt
   zur Stimme: das aufgenommene Audio ist für einzelne Wörter. */
Q.sucheAudio = function (wort, fertig) {
  var k = String(wort || "").toLowerCase();
  Q.stato.audio = Q.stato.audio || {};
  if (Q.stato.audio[k]) { fertig(Q.stato.audio[k]); return; }
  if (typeof fetch !== "function") { fertig(null); return; }
  var url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrlimit=10&gsrnamespace=6&gsrsearch=" +
    encodeURIComponent('filetype:audio "' + wort + '"') + "&prop=imageinfo&iiprop=url";
  fetch(url).then(function (r) { return r.json(); }).then(function (d) {
    var seiten = d && d.query && d.query.pages ? d.query.pages : {};
    var gute = [];
    Object.keys(seiten).forEach(function (x) {
      var p = seiten[x];
      var t = (p.title || "").toLowerCase();
      if (!p.imageinfo || !p.imageinfo[0] || !p.imageinfo[0].url) return;
      if (t.indexOf(wort.toLowerCase()) === -1) return;
      if (!/\.(ogg|oga|wav|mp3|flac)$/.test(p.imageinfo[0].url.toLowerCase())) return;
      gute.push(p.imageinfo[0].url);
    });
    gute.sort(function (x, y) {
      var g = function (u) { return u.toLowerCase().indexOf("/de-") !== -1 ? 0 : 1; };
      return g(x) - g(y);
    });
    if (gute.length) { Q.stato.audio[k] = gute[0]; Q.speichereZustand(); }
    fertig(gute.length ? gute[0] : null);
  }).catch(function () { fertig(null); });
};
Q.hoere = function (testo) {
  var t = (testo || "").trim();
  if (!t) return;
  var wortAllein = t.split(/\s+/).length === 1;
  if (!wortAllein || typeof window.Audio !== "function" || typeof fetch !== "function") { Q.sprich(t); return; }
  Q.sucheAudio(t, function (url) {
    if (!url) { Q.sprich(t); return; }
    try {
      var klang = new Audio(url);
      klang.play().catch(function () { Q.sprich(t); });
    } catch (e) { Q.sprich(t); }
  });
};
Q.sprichText = function (el) {
  var t = (el.getAttribute("data-parla") || "").trim();
  if (t) Q.hoere(t);
};

/* Die Kartenliste neben der Flashcard: nach Kategorie des
   Lernpfads unterteilt, durchblätterbar, klickbar zum Springen. */
Q.kartengruppe = function (c) {
  if (c.lessico) return "lessico";
  var cat = "sonst";
  Q.LEZIONI.forEach(function (l) {
    if (l.titolo !== c.lezione) return;
    Q.PERCORSO.forEach(function (r) { if (r.chiave === l.argomento) cat = r.cat; });
  });
  return cat;
};

Q.kartenListe = function (s) {
  var gruppi = {};
  s.warteschlange.forEach(function (it, i) {
    var g = Q.kartengruppe(it.c);
    (gruppi[g] = gruppi[g] || []).push({ i: i, c: it.c });
  });
  var ordnung = Q.CATEGORIE.map(function (c) { return c.id; }).concat(["lessico", "sonst"]);
  var html = '<div class="carte-side"><div class="carte-side-h">Die Karten</div><div class="carte-scroll">';
  ordnung.forEach(function (g) {
    if (!gruppi[g]) return;
    var titolo = "";
    Q.CATEGORIE.forEach(function (c) { if (c.id === g) titolo = c.titolo; });
    if (!titolo) titolo = g === "lessico" ? "Lexikon des Notizbuchs" : "Sonstiges";
    html += '<h5 class="grp-h">' + Q.esc(titolo) + '<span class="cat-n">' + gruppi[g].length + "</span></h5>" +
      '<div class="carte-gruppo">' + gruppi[g].map(function (x) {
        return '<button class="carta-riga' + (x.i === s.idx ? " corrente" : "") + '" onclick="Q.geheZuKarte(' + x.i + ')">' + Q.esc(x.c.it) + "</button>";
      }).join("") + "</div>";
  });
  return html + "</div></div>";
};

Q.geheZuKarte = function (i) {
  var s = Q._sess;
  if (!s || i < 0 || i >= s.warteschlange.length) return;
  s.idx = i; s.fatto = false; s.scelta = -1;
  Q._aufdeck = false;
  Q.render();
};

/* 5 Optionen, alles auf Deutsch: vom Wort zur Definition und
   zurück. Die Distraktoren rotieren und kommen nie in derselben
   Ordnung. */
Q.beginne = function (tipo) {
  var warteschlange = Q.baueWarteschlange(tipo);
  Q._sess = { warteschlange: warteschlange, idx: 0, giuste: 0, fatto: false, scelta: -1,
    /* Optionen einmal pro Sitzung gemischt: Antworten werfen sie
       nicht unter den Fingern neu */
    opz: warteschlange.map(function (it) { return it.tipo === "ex" ? Q.uebungsoptionen(it.ex) : null; }) };
  Q.render();
};

Q.annulla = function () { if (Q._antwortTimer) { clearTimeout(Q._antwortTimer); Q._antwortTimer = null; } Q._sess = null; Q._aufdeck = false; Q.render(); };

Q.viewWiederholen = function () {
  if (!Q._sess) {
    var nKarten = Q.carteScadenza().length;
    var nEx = Q.uebungenBereit();
    var mode = function (id, t, n, s1, sn) {
      return '<div class="mode' + (n ? "" : " vuota") + '" onclick="' + (n ? "Q.beginne('" + id + "')" : "") + '">' +
        "<h3>" + t + "</h3><span>" + n + " " + (n === 1 ? s1 : sn) + "</span></div>";
    };
    return '<div class="mode-grid">' +
      mode("karten", "Karten", nKarten, "bereit", "bereit") +
      mode("uebungen", "Übungen", nEx, "bereit", "bereit") +
      "</div>" +
      '<div class="studio-grid">' + Q.karteNotizen() + Q.karteGlossar() + "</div>";
  }
  var s = Q._sess;
  if (!s.warteschlange.length) {
    Q._sess = null;
    return '<div class="empty"><span class="big">&#127807;</span>' + Q.i("Nichts fällig.") + "</div>";
  }
  if (s.idx >= s.warteschlange.length) {
    var p = s.giuste + " / " + s.warteschlange.length;
    Q._sess = null;
    return '<div class="empty"><span class="big">' + (s.giuste === s.warteschlange.length ? "&#10003;" : "&#128218;") + "</span><b>" + p + "</b><br>" +
      '<button class="btn" onclick="Q.vai(\'wiederholen\')">Noch einmal</button></div>';
  }
  var item = s.warteschlange[s.idx];
  var von = item.tipo === "karte" ? (item.c.lezione || "") : (item.lezione || "");
  var html = '<div class="card" style="padding:12px 20px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)">' +
    '<button class="linklike" onclick="Q.annulla()">&larr; Zurück</button>' +
    "<span>" + (s.idx + 1) + " / " + s.warteschlange.length + "</span><span>" + Q.esc(von) + "</span></div></div>";
  if (item.tipo === "karte") {
    var c = item.c;
    html += '<div class="carte-wrap">' + Q.kartenListe(s) + '<div class="carte-studio">' +
      '<div class="flashcard" id="fc" onclick="Q.deckAuf()"><div class="front">' + Q.sprechknoten(c.it, "Wort anhören") + Q.esc(c.it) + "</div>" +
      (Q._aufdeck
        ? '<div class="back">' + Q.sprechknoten(c.def, "Definition anhören") + Q.i(Q.esc(c.def)) + "</div>" + (c.nota ? '<div class="cardnote">' + Q.esc(c.nota) + "</div>" : "")
        : "") +
      "</div>";
    if (Q._aufdeck) {
      html += '<div class="grades">' +
        '<button class="grade no" onclick="Q.bewerte(0)">&#10007;</button>' +
        '<button class="grade si" onclick="Q.bewerte(2)">&#10003;</button></div>' +
        '<button class="btn ghost" style="margin:10px 0 0" onclick="Q.sofortWeiter()">Weiter &rarr;</button>';
    }
    html += '<button class="linklike" style="font-size:12px;color:var(--muted)" onclick="Q.loescheKarte()">Die Karte löschen</button>';
    html += "</div></div>";
  } else {
    var ex = item.ex;
    /* Der Durchgang geht auch schriftlich weiter, wenn die
       Antwort falsch kommt: das Ergebnis muss in der Seite
       bleiben. */
    var e = Q.stato.esercizi[ex.domanda];
    var durchlaeufe = e ? (e.giuste || 0) : 0;
    var schriftlich = durchlaeufe >= 2 || (s.fatto && typeof s.geschriebenRichtig !== "undefined");
    html += '<div class="ex-q">' + (ex.html ? ex.domanda : Q.esc(ex.domanda)) + "</div>";
    if (schriftlich) {
      /* Produktion: zwei Durchgänge mit den Optionen, dann schreibt
         man die Antwort. Falsch, kehren die Optionen für einen
         Nachholversuch zurück: geschafft, ist die Übung gelernt,
         misslungen kehrt sie in den Pool zurück. */
      var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="ex-scritta">';
      if (s.fatto && s.geschriebenRichtig === false && !s.nachgeholt) {
        html += '<p class="esito no">Falsch: die Antwort war „' + Q.esc(ex.risposta) + "“. Versuch es noch einmal:</p>" +
          '<div class="choices">' + opz.map(function (o, i) {
            return '<label onclick="Q.antwortNachholen(' + i + ')">' + Q.esc(o) + "</label>";
          }).join("") + "</div>";
      } else if (s.fatto && s.nachgeholt !== undefined) {
        html += '<p class="esito ' + (s.nachgeholtRichtig ? "si" : "no") + '">' +
          (s.nachgeholtRichtig ? "Nachholen geschafft: „" + Q.esc(ex.risposta) + "“ — man sieht sie wieder in sechs Monaten."
                               : "Noch einmal falsch: die Übung kehrt in den Pool zurück.") + "</p>";
      } else if (s.fatto) {
        html += '<p class="esito si">Richtig: „' + Q.esc(ex.risposta) + "“</p>";
      } else {
        html += '<p class="hint">Diesmal ohne Optionen: schreib die Antwort.</p>' +
          '<input type="text" id="ex-geschrieben" autocomplete="off" placeholder="Schreib die Antwort"' +
          ' onkeydown="if (event.key === &quot;Enter&quot;) { event.preventDefault(); Q.antwortGeschrieben(); }">' +
          '<button class="btn" style="margin-top:8px" onclick="Q.antwortGeschrieben()">Bestätigen</button>';
      }
      html += "</div>";
    } else {
      var kl = "choices" + (s.fatto ? " lock" : "");
      var opzioni = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="' + kl + '">' +
        opzioni.map(function (o, i) {
          var st = "";
          if (s.fatto) {
            if (o === ex.risposta) st = "scelta-si";
            else if (i === s.scelta) st = "scelta-no";
            else st = "scelta-off";
          }
          return '<label class="' + st + '" onclick="Q.antwortWahl(' + i + ')">' + Q.esc(o) + "</label>";
        }).join("") + "</div>";
    }
    html += '<div style="display:flex;align-items:center;gap:12px;margin:10px 0 0">' +
      (s.fatto ? '<button class="btn" onclick="Q.sofortWeiter()">Weiter &rarr;</button>' : "<span></span>") +
      '<button class="linklike" style="font-size:12px;color:var(--muted);margin-left:auto" onclick="Q.loescheUebung()">Die Übung löschen</button></div>';
    /* Die Lektion unter der Übung: auch vor der Antwort aufklappbar
       — man studiert, man macht keinen Zeittest. */
    var lez = null;
    Q.LEZIONI.forEach(function (l) { if (l.titolo === item.lezione) lez = l; });
    html += '<details class="ex-lezione" id="ex-lezione"' + (s.fatto ? " open" : "") + '><summary>Die Lektion</summary>';
    if (lez && lez.grammatica && lez.grammatica.length) {
      lez.grammatica.forEach(function (g) {
        html += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
          '<div class="rule">' + Q.i(Q.esc(g.regola)) + "</div>" +
          (g.esempio ? '<div class="example">' + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
      });
    } else {
      html += '<p class="hint">Diese Lektion hat keine Grammatiknotizen.</p>';
    }
    html += "</details>";
  }
  return html;
};

Q.deckAuf = function () { if (Q._sess && !Q._aufdeck) { Q._aufdeck = true; Q.render(); } };

Q.bewerte = function (g) {
  var s = Q._sess;
  if (!s || !Q._aufdeck || s.fatto) return;
  s.fatto = true;
  if (g) s.giuste++;
  var fc = document.getElementById("fc");
  if (fc) fc.classList.add(g ? "flash-si" : "flash-no");
  var item = s.warteschlange[s.idx];
  if (Q._antwortTimer) clearTimeout(Q._antwortTimer);
  Q._antwortTimer = setTimeout(function () {
    Q.valutaKarte(item.c, g);
    Q.toccaSerie();
    Q._aufdeck = false;
    Q.naechste();
  }, 200);
};

/* Die geschriebene Antwort vergleicht man gründlich: Groß- und
   Kleinschreibung, Leerzeichen, Satzzeichen und Umlaute zählen
   nicht — „ae“ ist „ä“, „ss“ ist „ß“. */
Q.normalisiereAntwort = function (t) {
  return String(t || "").toLowerCase().trim()
    .replace(/[.,;:!?«»„““”'’()]/g, "")
    .replace(/\s+/g, " ")
    .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
};

Q.antwortGeschrieben = function () {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var feld = document.getElementById("ex-geschrieben");
  if (!feld || !feld.value.trim()) return;
  var ex = s.warteschlange[s.idx].ex;
  var korrekt = Q.normalisiereAntwort(feld.value) === Q.normalisiereAntwort(ex.risposta);
  s.fatto = true; s.geschriebenRichtig = korrekt;
  if (korrekt) {
    s.giuste++;
    Q.valutaUebung(ex.domanda, true);
  }
  Q.aufzeichnen(korrekt);
  Q.render();
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

/* Das Nachholen: falsch die geschriebene Antwort, versucht man es
   noch einmal mit den Optionen. Richtig, ist die Übung gelernt
   und man sieht sie wieder in sechs Monaten; noch einmal falsch,
   kehrt sie in den Pool zurück und die Leiter startet wieder bei
   null. */
Q.antwortNachholen = function (i) {
  var s = Q._sess;
  if (!s || !s.fatto || s.geschriebenRichtig !== false || s.nachgeholt) return;
  var ex = s.warteschlange[s.idx].ex;
  var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var korrekt = !!opz[i] && opz[i] === ex.risposta;
  s.nachgeholt = true;
  s.nachgeholtRichtig = korrekt;
  if (korrekt) {
    s.giuste++;
    var e = Q.stato.esercizi[ex.domanda] || { giuste: 0 };
    e.giuste = Q.PASSI_ESERCIZI.length;
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Q.PASSI_ESERCIZI.length - 1]);
    Q.stato.esercizi[ex.domanda] = e;
    Q.speichereZustand();
  } else {
    Q.valutaUebung(ex.domanda, false);
  }
  Q.aufzeichnen(korrekt);
  Q.render();
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

Q.antwortWahl = function (i) {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var ex = s.warteschlange[s.idx].ex;
  /* Man wertet die Option, die in der Seite steht, nicht die an
     derselben Stelle der Tutorliste: die Optionen in der Sitzung
     sind gemischt und aus dem Vorrat gezogen. */
  var gezeigt = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var korrekt = gezeigt[i] === ex.risposta;
  s.fatto = true; s.scelta = i;
  if (korrekt) s.giuste++;
  Q.aufzeichnen(korrekt);
  Q.valutaUebung(ex.domanda, korrekt);
  Q.render();
  /* Verlängerte Zeit, um die Antwort noch einmal zu sehen; und ist
     die Lektion unten offen, wiederholt sie sie in Ruhe: man geht
     weiter, wenn man sie schließt, mit dem Knopf Weiter, oder nach
     der Zeit, wenn sie geschlossen bleibt. */
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

Q.nachAntwort = function () {
  var s = Q._sess;
  if (!s || !s.fatto) return;
  var d = document.getElementById("ex-lezione");
  if (d && d.open) { Q._antwortTimer = setTimeout(Q.nachAntwort, 600); return; }
  Q.naechste();
};

Q.aufzeichnen = function (korrekt) {
  Q.stato.tentativi.push({ tag: Q.oggi(), korrekt: korrekt });
  if (Q.stato.tentativi.length > 500) Q.stato.tentativi = Q.stato.tentativi.slice(-500);
  Q.toccaSerie();
  Q.speichereZustand();
};

Q.naechste = function () {
  var s = Q._sess;
  if (!s) return;
  s.idx++; s.fatto = false; s.scelta = -1;
  Q.render();
};

/* Der Knopf Weiter: man geht im selben Augenblick weiter, ohne
   die Zeit der Antwort zu warten. */
Q.sofortWeiter = function () {
  if (Q._antwortTimer) { clearTimeout(Q._antwortTimer); Q._antwortTimer = null; }
  if (Q._sess) Q.naechste();
};

/* ---------- Notizen und Lexikon: zwei Karten nebeneinander im
   Wiederholen ---------- */
Q.karteNotizen = function () {
  var gruppi = {};
  Q.LEZIONI.forEach(function (l) {
    var cat = "sonst";
    for (var i = 0; i < Q.PERCORSO.length; i++) {
      if (Q.PERCORSO[i].chiave === l.argomento) { cat = Q.PERCORSO[i].cat; break; }
    }
    (l.grammatica || []).forEach(function (g) { (gruppi[cat] = gruppi[cat] || []).push({ l: l, g: g }); });
  });
  var html = '<div class="card" id="karte-notizen"><h3 style="display:flex;align-items:baseline;gap:12px">Notizen ' +
    '<button class="btn' + (Q.tutteNoteAperte() ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiNote()">Alles aufklappen</button></h3>' +
    '<div class="searchbox"><input type="text" placeholder="In den Notizen suchen…" oninput="Q.filterKarte(\'karte-notizen\', this.value)"></div>';
  var cats = Q.CATEGORIE.filter(function (c) { return gruppi[c.id]; });
  if (!cats.length) html += '<p class="hint">' + Q.i("Die Notizen kommen mit den Lektionen.") + "</p>";
  cats.forEach(function (c) {
    var aperta = Q.notaAperta(c.id);
    var items = gruppi[c.id].map(function (x) {
      return '<div class="grammar-item note-item" data-q="' + Q.esc((x.g.titolo + " " + x.g.regola + " " + x.g.esempio).toLowerCase()) + '">' +
        "<b>" + Q.esc(x.g.titolo) + '</b> <span class="badge grey">' + Q.esc(x.l.titolo) + "</span>" +
        '<div class="rule">' + Q.i(Q.esc(x.g.regola)) + "</div>" +
        (x.g.esempio ? '<div class="example">' + Q.i(Q.esc(x.g.esempio)) + "</div>" : "") + "</div>";
    }).join("");
    html += '<div class="nota-blocco"><h4 class="nota-sez cat-h" onclick="Q.toggleNotaCat(\'' + c.id + '\')">' + Q.esc(c.titolo) +
      '<span class="cat-n">' + gruppi[c.id].length + '</span><span class="cat-fre">' + (aperta ? "▾" : "▸") + "</span></h4>" +
      '<div class="nota-items" data-cat="' + c.id + '"' + (aperta ? "" : ' style="display:none"') + ">" + items + "</div></div>";
  });
  return html + "</div>";
};

Q.karteGlossar = function () {
  var gruppi = {};
  Q.lessicoVivo().forEach(function (e) {
    var buchstabe = Q.normalizza(e.parola).charAt(0).toUpperCase();
    if (!/[A-ZÄÖÜ]/.test(buchstabe)) buchstabe = "#";
    (gruppi[buchstabe] = gruppi[buchstabe] || []).push(e);
  });
  var html = '<div class="card" id="karte-glossar"><h3>Lexikon</h3>' +
    '<div class="searchbox"><input type="text" placeholder="Im Lexikon suchen…" oninput="Q.filterKarte(\'karte-glossar\', this.value)"></div>' +
    '<p class="hint">' + Q.i("Die Wörter deiner Lektionen: die Bedeutung beim Überfahren mit der Maus.") + "</p>";
  Object.keys(gruppi).sort().forEach(function (B) {
    html += '<div class="note-gruppo lessico-gruppo"><h4 class="lessico-lettera">' + B + '</h4><div class="lessico-parole">' +
      gruppi[B].map(function (e) {
        return '<span class="lessico note-item" data-significato="' + Q.significatoDi(e.parola) +
          '" data-q="' + Q.esc((e.parola + " " + e.significato).toLowerCase()) +
          '" onclick="Q.toccaLessico(this)">' + Q.esc(e.parola) + "</span>";
      }).join("") + "</div></div>";
  });
  return html + "</div>";
};

Q.filterKarte = function (id, q) {
  q = String(q).toLowerCase();
  var karte = document.getElementById(id);
  if (!karte) return;
  karte.querySelectorAll(".note-item").forEach(function (el) {
    el.style.display = (!q || el.getAttribute("data-q").indexOf(q) !== -1) ? "" : "none";
  });
  karte.querySelectorAll(".note-gruppo, .nota-blocco").forEach(function (gr) {
    var sichtbar = 0;
    gr.querySelectorAll(".note-item").forEach(function (el) { if (el.style.display !== "none") sichtbar++; });
    gr.style.display = (!q || sichtbar) ? "" : "none";
  });
  /* Während man sucht, öffnen sich die geschlossenen Kategorien
     von allein: keine unsichtbaren Treffer in einem zugeklappten
     Block. */
  karte.querySelectorAll(".nota-items").forEach(function (box) {
    box.style.display = (!q || Q.notaAperta(box.getAttribute("data-cat"))) ? "" : "none";
  });
};

/* ---------- Thema des Tages ----------
   Zufällig, aber stabil über den ganzen Tag: Grammatik auf 10%,
   Kultur, Wissenschaft und Lebendiges Deutsch auf 30%. Nur
   Themen, die noch nicht fertig sind. */
Q.themaDesTages = function () {
  var uebrig = Q.PERCORSO.filter(function (r) { return !Q.isFatto(r.chiave); });
  if (!uebrig.length) return null;
  var gewicht = { grammatik: 1, kultur: 3, wissenschaft: 3, lebendig: 3 };
  var g = Q.oggi(), h = 0;
  for (var i = 0; i < g.length; i++) h = (h * 31 + g.charCodeAt(i)) % 99991;
  var cats = Q.CATEGORIE.filter(function (c) {
    return uebrig.some(function (r) { return r.cat === c.id; });
  });
  var gesamt = cats.reduce(function (s, c) { return s + gewicht[c.id]; }, 0);
  var wahl = h % gesamt, ausgewaehlt = cats[cats.length - 1];
  for (var j = 0; j < cats.length; j++) {
    wahl -= gewicht[cats[j].id];
    if (wahl < 0) { ausgewaehlt = cats[j]; break; }
  }
  var drin = uebrig.filter(function (r) { return r.cat === ausgewaehlt.id; });
  return drin[h % drin.length].chiave;
};

Q.titelThema = function (chiave) {
  if (!chiave) return "";
  for (var i = 0; i < Q.PERCORSO.length; i++) {
    if (Q.PERCORSO[i].chiave === chiave) return Q.PERCORSO[i].titolo;
  }
  return chiave;
};

/* ---------- Tutor: den Block exportieren, die Lektion
   importieren ---------- */
Q._blocco = "";

/* Der ganze Titel des Themas, Untertitel mitgerechnet: der Schlüssel
   allein („fluesse-seen“) sagt dem Tutor nichts. */
Q.titelSchluessel = function (chiave) {
  var t = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === chiave) t = r.titolo; });
  return t;
};

Q.niveauSchluessel = function (chiave) {
  var t = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === chiave) t = r.livello; });
  return t || "B2";
};

/* Ein Wort auf dem Lernpfad, das die Stufe wechselt; die Beschreibungen
   der Stufen stehen nur in den Werkzeugen, damit der Pfad schmal bleibt. */
Q.schwierigkeitWahl = function (kompakt) {
  var cur = Q.schwierigkeit();
  var t = '<div style="display:flex;gap:8px;flex-wrap:wrap">';
  Q.SCHWIERIGKEITEN.forEach(function (s) {
    var aktiv = s.id === cur;
    t += '<button type="button" onclick="Q.waehleSchwierigkeit(\'' + s.id + '\')" title="' + Q.esc(s.kurz) + '"' +
      ' style="' + (kompakt ? '' : 'flex:1 1 150px;') + 'cursor:pointer;font-family:inherit;text-align:' + (kompakt ? 'center' : 'left') + ';' +
      'border-radius:10px;padding:' + (kompakt ? '7px 16px' : '9px 13px') + ';' +
      'border:1.5px solid ' + (aktiv ? 'var(--accent)' : 'var(--line)') + ';' +
      'background:' + (aktiv ? 'var(--accent)' : 'var(--bg-soft)') + ';' +
      'color:' + (aktiv ? 'var(--accent-ink)' : 'var(--ink)') + ';font-weight:600;">' +
      '<span style="font-size:14.5px">' + s.nome + '</span>' +
      (kompakt ? '' : '<br><span style="font-size:11.5px;font-weight:400;opacity:.8">' + Q.esc(s.kurz) + '</span>') + '</button>';
  });
  return t + '</div>';
};

Q.tutorBlock = function (proChiave) {
  var fertige = Q.PERCORSO.filter(function (r) { return Q.isFatto(r.chiave); }).map(function (r) { return r.chiave; });
  var faellig = Q.carteScadenza(), schwaech = Q.carteDeboli();
  /* Die Zahl der Übungen wächst mit dem fertiggemachten Pfad: man
     startet mit 6, +1 pro vollendeten Thema, bis 18. */
  var nEx = Math.min(18, 6 + fertige.length);
  var letzte = Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).slice(-3).map(function (l) { return l.titolo; });
  var zeilen = Q.tutorHeader().split("\n");
  zeilen.push("- Topics already completed on the learning path: " + (fertige.length ? fertige.join(", ") : "none yet"));
  if (proChiave) {
    zeilen.push("- Suggested topic for today: " + (Q.titelSchluessel(proChiave) || proChiave) + " (key: " + proChiave + ", level: " + Q.niveauSchluessel(proChiave) + ")");
    zeilen.push("- Align the whole lesson with this topic.");
    var acc = Q.accumulo(proChiave), mangel = Q.mancaAllaQuota(proChiave), mangeln = [];
    if (mangel.parole) mangeln.push(mangel.parole + " more vocabulary words");
    if (mangel.regole) mangeln.push(mangel.regole + " more grammar notes");
    if (mangel.esercizi) mangeln.push(mangel.esercizi + " more exercises for the pool");
    zeilen.push("- Progress so far on this topic: " + acc.lektionen + " lesson(s), " + acc.parole + "/" + Q.QUOTA.parole +
      " words, " + acc.regole + "/" + Q.QUOTA.regole + " grammar notes, " + acc.esercizi + "/" + Q.QUOTA.esercizi +
      " exercises in the pool. Topics need several lessons to count as complete: every new lesson must ADD, not repeat — new angles, new words, deeper rules.");
    zeilen.push("- What this topic still lacks to count as complete: " + (mangeln.length ?
      mangeln.join(", ") + ". Run the lesson as usual; only align the LESSON BLOCK with what is missing — more GRAMMAR entries if the grammar notes are short, more EXERCISES if the exercises are short — and do not pad the block with exercises just because they are easy to generate." :
      "nothing, the quota is full — go deeper or pick a new angle if we keep working on it."));
  } else {
    var wer = Q.themaDesTages();
    zeilen.push("- Suggested topic for today: " + (wer ? (Q.titelSchluessel(wer) || wer) + " (key: " + wer + ", level: " + Q.niveauSchluessel(wer) + ")" : "free choice — the learning path is complete, repeat and extend"));
  }
  var empfohlen = proChiave || Q.themaDesTages();
  var niveau = Q.niveauSchluessel(empfohlen);
  zeilen.push("- Level adjustment: this lesson MUST be taught at " + (niveau ? niveau : "the CEFR level of the suggested topic (see below)") +
    " — the level of the suggested topic. Every sentence you write to me, every example and every exercise must stay in that band: no band-jumping to sound rich. A word or construction above the level appears only if you explain it right away, in German." +
    (niveau ? " In the lesson block set level: " + niveau + "." : ""));
  zeilen.push("- All learning-path keys, by category: " + Q.CATEGORIE.map(function (cat) {
    return cat.id + " [" + Q.PERCORSO.filter(function (r) { return r.cat === cat.id; })
      .map(function (r) { return r.chiave + " (" + r.livello + ")"; }).join(", ") + "]";
  }).join(" | "));
  zeilen.push("- Reviews due now: " + faellig.length + (faellig.length ? " (weave them naturally into the lesson: " +
    faellig.slice(0, 6).map(function (c) { return c.it; }).join("; ") + ")" : ""));
  zeilen.push("- Weakest words: " + (schwaech.length ? schwaech.map(function (c) { return c.it + " (" + (c.def || c.en) + ")"; }).join("; ") : "none recorded yet"));
  zeilen.push("- Exercises in the lesson block: " + nEx + " (mostly type choice, each with its pool of at least 8 wrong answers; fill-blank and translate-en-de / translate-de-en are welcome. German only, grammar in use, never word meanings. An exercise without its pool does not count and leaves the lesson too thin to record). This target grows as I complete more topics, so I keep producing.");
  zeilen.push("- Last lessons: " + (letzte.length ? letzte.join(" | ") : "none yet"));
  zeilen.push("- Today: " + Q.oggi());
  zeilen.push("Begin now with step 1. The lesson block comes only at the end.");
  zeilen.push("[/GERMAN LESSON CONTEXT]");
  zeilen.push("");
  zeilen.push("--- ENDE DES BLOCKS ---");
  return zeilen.join("\n");
};

Q.kopiereLektion = function (chiave, el) {
  Q.kopiere(Q.tutorBlock(chiave), null, function (ok) {
    if (!el) return;
    var alt = el.getAttribute("data-original") || el.textContent;
    el.setAttribute("data-original", alt);
    el.textContent = ok ? "Block kopiert ✓" : "Kopieren fehlgeschlagen";
    setTimeout(function () { el.textContent = el.getAttribute("data-original"); }, 2000);
  });
};

Q.viewWerkzeuge = function () {
  var block = Q.tutorBlock();
  /* Die Karten stellen sich nebeneinander: auf einem breiten
     Bildschirm reichen zwei Spalten, und Werkzeuge liest sich
     ganz ohne Scrollen. */
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(430px,1fr));gap:0 18px;align-items:start">' +
    '<div class="card"><h3>Die Lektion importieren</h3>' +
    '<div class="session-lesson"><b>1.</b> ' + Q.i("Füge unten den Block der Lektion ein.") + "</div>" +
    '<div class="session-lesson"><b>2.</b> ' + Q.i("Drücke <b>Die Lektion importieren</b>: sie kommt sofort in deine Fortschritte.") + "</div>" +
    '<textarea id="paste-area" placeholder="[LEKTION]&#10;title: …&#10;…&#10;[/UEBUNG]"></textarea>' +
    '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">' +
    '<button class="btn" onclick="Q.importiereBlock()">Die Lektion importieren</button>' +
    '<button class="btn ghost" onclick="Q.ladeLektion()">Die Lektion als Kapsel herunterladen</button></div>' +
    '<div id="parse-ergebnis"></div></div>' +
    '<div class="card"><h3>Der Block für den Tutor</h3>' +
    '<p class="sub">' + Q.i("Das Thema wechselt man im Lernpfad. Hier steht der Block zum Einfügen in den Tutor.") + "</p>" +
    '<div style="margin:0 0 12px"><b>Schwierigkeit:</b><div style="margin-top:8px">' + Q.schwierigkeitWahl() + "</div></div>" +
    '<pre class="block" id="tutor-block">' + Q.esc(block) + "</pre>" +
    '<div style="margin-top:12px"><button class="btn" onclick="Q.kopiere(document.getElementById(\'tutor-block\').textContent, this)">In die Zwischenablage kopieren</button>' +
    '<button class="btn ghost" onclick="Q.scaricaTesto(\'block-tutor.txt\', document.getElementById(\'tutor-block\').textContent)">Als .txt herunterladen</button></div>' +
    "</div>" +
    '<div class="card"><h3>Die Stimme</h3>' +
    '<p class="sub">' + Q.i("Die Stimme, die die Wörter liest. „Automatisch“ ist die beste des Rechners.") + "</p>" +
    '<select class="voce-scelta" onchange="Q.waehleStimmeN(parseInt(this.value, 10))">' +
    '<option value="-1"' + (Q.stimme() ? "" : " selected") + '>Automatisch (die beste installierte)</option>' +
    Q.stimmenDeutsch().map(function (v, i) {
      return '<option value="' + i + '"' + ((v.voiceURI || v.name) === Q.stimme() ? " selected" : "") + ">" + Q.esc(v.name) + "</option>";
    }).join("") +
    "</select>" +
    (Q.stimmenDeutsch().length ? "" : '<p class="hint">Keine Stimme gefunden: lade die Seite neu.</p>') +
    "</div>" +
    Q.karteAdoptierte() +
    Q.karteBackup() +
    "</div>";
};

/* Die Lektionen, die durch Ziehen und Ablegen angenommen wurden,
   leben in den Fortschritten: hier listet man sie auf und kann sie
   entfernen. */
Q.karteAdoptierte = function () {  var adoptierte = Q.stato.lezioniAdottate || {};
  var schluessel = Object.keys(adoptierte);
  if (!schluessel.length) return "";
  var html = '<div class="card"><h3>Angenommene Lektionen</h3>' +
    '<p class="sub">' + Q.i("Lektionen, die durch Ziehen hereinkamen: sie leben hier, in den Fortschritten.") + "</p>";
  schluessel.forEach(function (id) {
    var l = adoptierte[id];
    html += '<div class="roadmap-item"><div class="t"><b>' + Q.esc(l.titolo) + "</b>" +
      (l.argomento ? '<br><span style="color:var(--muted);font-size:12.5px">' + Q.esc(Q.titelThema(l.argomento)) + "</span>" : "") + "</div>" +
      '<button class="btn ghost" onclick="Q.frageEntferneAdoptierte(\'' + Q.esc(id) + '\')">Entfernen</button></div>';
  });
  return html + "</div>";
};

Q.frageEntferneAdoptierte = function (id) {
  if (!confirm("Diese Lektion entfernen? Deine Karten und Übungen gehen mit.")) return;
  Q.rimuoviAdoptierte(id);
  Q.render();
};

Q.karteBackup = function () {
  return '<div class="card"><h3>Sicherheitskopien</h3>' +
    '<p class="sub">' + (Q.storageOK
      ? Q.i("Alles speichert sich von allein. Lade von Zeit zu Zeit eine Kopie herunter: darin ist alles.")
      : Q.i("Dieser Browser erinnert sich nicht: sichere eine Kopie bei jeder Sitzung.")) + "</p>" +
    '<div style="margin:14px 0"><button class="btn" style="font-size:15px;padding:10px 18px" onclick="Q.exportiereBackup()">Eine Kopie der Fortschritte speichern</button></div>' +
    '<button class="btn ghost" onclick="Q.kopiere(JSON.stringify(Q.stato), this, function (ok) { if (ok) { Q.stato.lezioniDaBackup = 0; Q.speichereZustand(); } })">Reservetext kopieren</button>' +
    '<h3 style="margin-top:22px">Alles wiederherstellen</h3>' +
    '<p class="sub">' + Q.i("Importiere deine Kopie, um den Zustand der Anwendung wiederherzustellen.") + "</p>" +
    '<input type="file" id="import-file" accept=".json,application/json" style="font-size:13px;margin-bottom:10px">' +
    '<textarea id="import-area" style="min-height:110px" placeholder="…oder füge hier den Text der Kopie ein"></textarea>' +
    '<div style="margin-top:10px"><button class="btn" onclick="Q.importiere()">Die Kopie wiederherstellen</button></div>' +
    '<h3 style="margin-top:22px">Unumkehrbare Aktionen</h3>' +
    '<p class="sub">' + Q.i("Löscht alles, für immer. Zuerst lädt die App eine Kopie herunter.") + "</p>" +
    '<button class="btn danger" onclick="Q.allesZuruecksetzen()">Alles zurücksetzen</button></div>';
};

Q.importiereBlock = function () {
  var box = document.getElementById("parse-ergebnis");
  var t = document.getElementById("paste-area").value;
  if (!t.trim()) {
    box.innerHTML = '<div class="notice">Der Block ist noch nicht da: füge ihn oben ein, dann importiere.</div>';
    return;
  }
  var ergebnis = Q.adottaTesto(t);
  if (ergebnis.ripristinata) {
    box.innerHTML = '<div class="notice"><b>Kopie wiederhergestellt:</b> alles ist, wie es war.</div>';
    document.getElementById("paste-area").value = "";
    Q.render();
    return;
  }
  if (ergebnis.errore || (!ergebnis.aggiunte && !ergebnis.aggiornate)) {
    box.innerHTML = '<div class="notice">' + Q.esc(ergebnis.errore || "Keine Lektion im Block erkannt.") +
      '<p class="hint">' + Q.i("Es ist der Text, den der Tutor am Ende schreibt. Kopiere ihn ganz.") + "</p></div>";
    return;
  }
  var l = Q.parseBlocco(t);
  /* Die Karten entstehen sofort, nicht erst beim nächsten Start. */
  Q.fuegeKartenHinzu(l);
  var teile = [];
  if (l.vocabolario.length) teile.push(l.vocabolario.length + (l.vocabolario.length === 1 ? " Wort" : " Wörter"));
  if (l.grammatica.length) teile.push(l.grammatica.length + (l.grammatica.length === 1 ? " Notiz" : " Notizen"));
  if (l.esercizi.length) teile.push(l.esercizi.length + (l.esercizi.length === 1 ? " Übung" : " Übungen"));
  box.innerHTML = '<div class="notice"><b>Lektion ' + (ergebnis.aggiornate ? "aktualisiert" : "angenommen") + ":</b> " + Q.esc(l.titolo) +
    (teile.length ? " · " + Q.esc(teile.join(" · ")) : "") + "</div>";
  document.getElementById("paste-area").value = "";
  Q.render();
};

Q.ladeLektion = function () {
  var box = document.getElementById("parse-ergebnis");
  var l = Q.parseBlocco(document.getElementById("paste-area").value);
  if (!l.vocabolario.length && !l.grammatica.length && !l.esercizi.length) {
    box.innerHTML = '<div class="notice">Nichts erkannt: die Kapsel wird nicht heruntergeladen. Ein Lektionsblock muss mindestens eine Sektion [VOKAB], [GRAMMATIK] oder [UEBUNG] enthalten.</div>';
    return;
  }
  var num = Math.min(99, Q.maxLektionNum + 1);
  var pad = num < 10 ? "0" : "";
  var name = "lektion-" + pad + num + ".js";
  Q.scaricaTesto(name, Q.lektionZuJS(l));
  box.innerHTML = '<div class="notice"><b>Kapsel heruntergeladen:</b> ' + Q.esc(name) + " — " + Q.esc(l.titolo) + " · " + l.vocabolario.length +
    " Wörter · " + l.grammatica.length + " Grammatiknotizen · " + l.esercizi.length + " Übungen" +
    (l.problemi.length ? "<br>" + Q.esc(l.problemi.join(" ")) : "") +
    '<p class="hint">' + Q.i("Die ganze Lektion in einer Datei: hebe sie auf, oder zieh sie hierher, um sie zu importieren.") + "</p></div>";
};

Q.kopiere = function (testo, btn, callback) {
  function fertig(ok) {
    if (btn) {
      btn.textContent = ok ? "Kopiert ✓" : "Kopieren fehlgeschlagen: markiere den Text und kopiere von Hand";
      setTimeout(function () { btn.textContent = "In die Zwischenablage kopieren"; }, 2500);
    }
    if (callback) callback(ok);
  }
  function notloesung() {
    var ta = document.createElement("textarea");
    ta.value = testo; document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); fertig(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(testo).then(function () { fertig(true); }, notloesung);
  } else notloesung();
};

/* ---------- Reserve (Backup) ---------- */
Q.importiere = function () {
  var datei = document.getElementById("import-file");
  var text = document.getElementById("import-area").value;
  var misslungen = function (probleme) {
    alert(probleme && probleme.length
      ? "Reserve abgelehnt:\n- " + probleme.slice(0, 8).join("\n- ") + (probleme.length > 8 ? "\n- … und weitere " + (probleme.length - 8) : "")
      : "Das sieht nicht nach einer gültigen Reservekopie aus.");
  };
  if (datei && datei.files && datei.files[0]) {
    var r = new FileReader();
    r.onload = function () { if (Q.importiereBackup(r.result, misslungen)) { Q.vai("pfad"); } };
    r.readAsText(datei.files[0]);
  } else if (text.trim()) {
    if (Q.importiereBackup(text, misslungen)) { Q.vai("pfad"); }
  } else {
    alert("Wähle eine Datei, oder füge zuerst den Text der Reserve ein.");
  }
};

Q.allesZuruecksetzen = function () {
  var a = Q.stato.lezioniAdottate || {};
  var leer = !Object.keys(Q.stato.carte).length && !Object.keys(Q.stato.lezioniViste).length &&
    !Q.stato.tentativi.length && !Object.keys(a).length;
  if (leer) {
    if (!confirm("Wirklich ALLES löschen? Das kann man nicht rückgängig machen.")) return;
  } else {
    Q.exportiereBackup();
    if (!confirm("Die Kopie ist heruntergeladen: bewahre sie auf. Wirklich ALLES löschen? Das kann man nicht rückgängig machen.")) return;
  }
  Q.stato = Q.frischerZustand();
  Q.speichereZustand();
  Q._sess = null; Q._aufdeck = false;
  Q.assorbiLektionen();
  Q.vai("pfad");
};

/* ---------- Ziehen und Ablegen ----------
   Eine .js-Lektionsdatei, oder der Lektionsblock des Tutors als
   .txt gespeichert, ins Fenster gezogen: die Lektion kommt in die
   Fortschritte, ohne den Ordner lektionen/ anzutasten. */
Q._dragTiefe = 0;

Q.leseDatei = function (datei, fertig) {
  var r = new FileReader();
  r.onload = function () { fertig(String(r.result)); };
  r.onerror = function () { fertig(null); };
  r.readAsText(datei);
};

Q.initDrag = function () {
  window.addEventListener("dragenter", function (e) {
    e.preventDefault();
    Q._dragTiefe++;
    document.body.classList.add("drag-over");
  });
  window.addEventListener("dragleave", function () {
    Q._dragTiefe--;
    if (Q._dragTiefe <= 0) { Q._dragTiefe = 0; document.body.classList.remove("drag-over"); }
  });
  window.addEventListener("dragover", function (e) { e.preventDefault(); });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    Q._dragTiefe = 0;
    document.body.classList.remove("drag-over");
    var dateien = e.dataTransfer && e.dataTransfer.files;
    if (!dateien || !dateien.length) return;
    var geschafft = [], fehler = [], zuLesen = dateien.length, wiederhergestellt = false;
    Array.prototype.forEach.call(dateien, function (f) {
      Q.leseDatei(f, function (text) {
        if (text == null) {
          fehler.push(f.name + ": nicht lesbar");
        } else {
          var es = Q.adottaTesto(text);
          if (es.errore) fehler.push(f.name + ": " + es.errore);
          else if (es.ripristinata) { wiederhergestellt = true; geschafft.push(f.name); }
          else geschafft.push(f.name + (es.aggiunte ? "" : " (aktualisiert)"));
        }
        if (--zuLesen === 0) {
          var meldung = "";
          if (wiederhergestellt) meldung = "Sicherheitskopie wiederhergestellt: alles ist, wie es war.";
          else if (geschafft.length === 1) meldung = "Lektion angenommen: " + geschafft[0] + ". Jetzt lebt sie in deinen Fortschritten.";
          else if (geschafft.length > 1) meldung = "Lektionen angenommen: " + geschafft.join(", ") + ". Jetzt leben sie in deinen Fortschritten.";
          if (fehler.length) meldung += (meldung ? " " : "") + "Nicht angenommen: " + fehler.join("; ") + ".";
          if (meldung) { Q._hinweis = meldung; Q.vai("pfad"); }
        }
      });
    });
  });
};
/* ---------- Entdecken: die Wörter des Tages ----------
   Beide Wörter kommen aus der lokalen Liste, jedes mit seiner
   Adresse im Wiktionary; die Erklärungen holt das DWDS über den
   Vermittler derselben Domain, sonst der Eintrag im Wiktionary.
   Der frühere Weg über die Hauptseite des Wiktionary (Wort des
   Tages) ist im Versuch stillgelegt: er hatte sich verrannt. */
Q._entdecken = null;

Q.entdeckenEinVersuch = function (t) {
  return new Promise(function (auf, zu) {
    var ctl = (typeof AbortController === "function") ? new AbortController() : null;
    var ablauf = setTimeout(function () { if (ctl) ctl.abort(); zu(new Error("Zeit abgelaufen")); }, t.zeit || 8000);
    var beginn = { headers: t.kopf || {} };
    if (ctl) beginn.signal = ctl.signal;
    fetch(t.url, beginn)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (text) {
        clearTimeout(ablauf);
        if (t.json) {
          try { text = JSON.parse(text).contents || ""; } catch (e) { throw new Error("Antwort nicht lesbar"); }
        }
        auf(text);
      })
      .catch(function (e) { clearTimeout(ablauf); zu(e); });
  });
};

/* Das Wiktionary: seine Schnittstelle schickt die
   CORS-Kopfzeilen, wenn man ihr origin=* mitgibt, also ist die
   Anfrage direkt und schnell. Das Wort des Tages steht auf der
   Hauptseite. Die ganze Seite ist schwer (Hunderte Kilobyte):
   zuerst fragt man nur das Verzeichnis der Sektionen (wenige
   Byte), dann nur die Sektion des Wortes des Tages. Geht etwas
   schief, versucht man es noch einmal mit der ganzen Seite. */
Q.entdeckenWiktionary = function () {
  return Q.entdeckenAbschnittWiktionary().catch(function (e1) {
    if (typeof console !== "undefined" && console.warn) console.warn("Entdecken: Sektion nicht genommen, Versuch mit der ganzen Seite:", e1 && e1.message);
    return Q.entdeckenGanzeSeite();
  });
};

Q.entdeckenAbschnittWiktionary = function () {
  var base = "https://de.wiktionary.org/w/api.php";
  /* der Tagesstempel an der Adresse hält jede Zwischenschicht
     (Browser-Cache, CDN) davon ab, gestern zu antworten: dieselbe
     Adresse gilt nur für denselben Tag */
  var frisch = "&frisch=" + Q.oggi().replace(/-/g, "");
  var verzeichnis = base + "?action=parse&page=Hauptseite&prop=sections&format=json&formatversion=2&origin=*" + frisch;
  return Q.entdeckenEinVersuch({ url: verzeichnis, zeit: 10000 }).then(function (text) {
    var daten = JSON.parse(text);
    var liste = (daten && daten.parse && daten.parse.sections) || [];
    var num = "";
    for (var i = 0; i < liste.length; i++) {
      if (/wort\s+des\s+(tages|woche)/i.test(liste[i].line || "")) { num = liste[i].index; break; }
    }
    if (num === "") throw new Error("Sektion nicht gefunden");
    var sektion = base + "?action=parse&page=Hauptseite&prop=text&section=" + num + "&format=json&formatversion=2&origin=*" + frisch;
    return Q.entdeckenEinVersuch({ url: sektion, zeit: 15000 }).then(function (t2) {
      var d2 = JSON.parse(t2);
      var html = d2 && d2.parse && d2.parse.text;
      if (!html) throw new Error("Unerwartete Antwort");
      var p = Q.entdeckenParse(html);
      if (!p) throw new Error("Wort nicht gefunden");
      return [p];
    });
  });
};

Q.entdeckenGanzeSeite = function () {
  var api = "https://de.wiktionary.org/w/api.php?action=parse&page=Hauptseite&prop=text&format=json&formatversion=2&origin=*&frisch=" + Q.oggi().replace(/-/g, "");
  return Q.entdeckenEinVersuch({ url: api, zeit: 20000 }).then(function (text) {
    var daten = JSON.parse(text);
    var html = daten && daten.parse && daten.parse.text;
    if (!html) throw new Error("Unerwartete Antwort");
    var p = Q.entdeckenParse(html);
    if (!p) throw new Error("Wort nicht gefunden");
    return [p];
  });
};

Q.entdeckenParse = function (html) {
  html = String(html || "");
  /* die echte Kopfzeile der Sektion, nicht der Eintrag, der oben
     auf der Seite ihren Index hat */
  var mh = null, m, reH = /<h[23][^>]*>[\s\S]*?<\/h[23]>/g;
  while ((m = reH.exec(html))) {
    if (/wort\s+des\s+(tages|woche)/i.test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
  }
  /* ohne gefundene Kopfzeile ist das angekommene Stück die ganze
     Hauptseite: daraus nur das Wort, keine Erklärung — die wäre
     Gerümpel aus Referenzen und Navigation. Die echte Definition
     holt Q.entdeckenDefinition gleich nach. */
  var gebunden = !!mh, sektion;
  if (!mh) {
    if (!/<a\s[^>]*href="\/wiki\//.test(html) && html.indexOf("Weiterlesen") === -1) return null;
    sektion = html;
  } else {
    sektion = html.slice(mh.index);
    var danach = sektion.slice(mh[0].length).search(/<h[23][^>]*>/);
    if (danach > 0) sektion = sektion.slice(0, mh[0].length + danach);
  }
  /* das Wort: der Verbindung „Weiterlesen“ wenn es ihn gibt,
     sonst der letzte interne Link; die Hauptseite ist nie das
     Wort des Tages */
  var slug = null, lies = sektion.match(/<a\s[^>]*href="(\/wiki\/[^":#]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?Weiterlesen/i);
  if (lies && lies[1] !== "/wiki/Hauptseite") slug = lies[1].replace(/^\/wiki\//, "");
  /* das Wort des Tages steht fett: der erste Link in <b>, bevor
     man den letzten der Sektion nimmt — die Beschreibung verweist
     gern auf andere Wörter */
  if (!slug) {
    var fett = sektion.match(/<b[^>]*>\s*<a\s[^>]*href="\/wiki\/([^":#]+)"/i);
    if (fett && fett[1] !== "Hauptseite") slug = fett[1];
  }
  if (!slug) {
    var alle = (sektion.match(/<a\s[^>]*href="\/wiki\/([^":#]+)"/g) || [])
      .filter(function (a) { return a.indexOf("Hauptseite") === -1; });
    if (!alle.length) return null;
    slug = alle[alle.length - 1].match(/href="\/wiki\/([^":#]+)"/)[1];
  }
  var wort = Q.entdeckenDekodieren(slug.replace(/_/g, " ")).trim();
  if (!wort) return null;
  return { wort: wort, slug: slug, url: "https://de.wiktionary.org/wiki/" + slug,
           quelle: "Wiktionary", spiega: gebunden ? Q.entdeckenErklaeren(sektion, wort) : "" };
};

/* Die echte Definition, aus dem Eintrag des Wortes: in der
   Sektion auf Deutsch, die erste geordnete Liste (die unter
   „Substantiv“, „Verb“, „Adjektiv“…), und nur ihr erster Punkt. */
Q.entdeckenDefinition = function (slug) {
  if (!slug) return Promise.reject(new Error("kein Wort"));
  var url = "https://de.wiktionary.org/w/api.php?action=parse&page=" + encodeURIComponent(slug) +
    "&prop=text&format=json&formatversion=2&origin=*&redirects=1";
  return Q.entdeckenEinVersuch({ url: url, zeit: 15000 }).then(function (text) {
    var daten = JSON.parse(text);
    var html = daten && daten.parse && daten.parse.text;
    if (!html) throw new Error("Unerwartete Antwort");
    var def = Q.entdeckenErsteDefinition(html);
    if (!def) throw new Error("keine Definition");
    return def;
  });
};

/* DWDS: das beste Woerterbuch des Deutschen, prima Quelle der
   Definition. Der Weg läuft über den Vermittler derselben Domain
   (functions/dwds), denn das DWDS selbst schickt keine
   CORS-Kopfzeilen. Die Schnittstelle des DWDS schickt nur Be-
   schreibungen, der Vermittler holt daher die Bedeutungen aus
   der Eintrittsseite. Liegt der Vermittler krank oder kennt das
   Wort nicht, bleibt das Wiktionary. */
Q.entdeckenDwds = function (wort) {
  if (!wort) return Promise.reject(new Error("kein Wort"));
  var url = "/dwds/api/wb/snippet?format=json&q=" + encodeURIComponent(wort);
  return Q.entdeckenEinVersuch({ url: url, zeit: 12000, kopf: { "X-Notizbuch": "1" } }).then(function (text) {
    var daten = JSON.parse(text);
    if (!Array.isArray(daten)) throw new Error("Unerwartete Antwort");
    for (var i = 0; i < daten.length; i++) {
      var liste = daten[i] && daten[i].bedeutungen;
      if (liste && liste.length) return liste.slice(0, 2).join(" · ");
    }
    throw new Error("keine Definition");
  });
};

Q.entdeckenErsteDefinition = function (html) {
  var h = String(html || "");
  /* die Sektion auf Deutsch, bis zur nächsten Sprache */
  var mh = null, m, reH = /<h([234])[^>]*>[\s\S]*?<\/h\1>/g;
  while ((m = reH.exec(h))) {
    if (/^\s*deutsch\s*$/i.test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
  }
  /* ohne die deutsche Sektion besser gar nichts: der Eintrag
     könnte nur in anderen Sprachen sein */
  var deu = mh ? h.slice(mh.index) : "";
  if (mh) {
    var reEnde = mh[1] === "2" ? /<h2[\s>]/ : mh[1] === "3" ? /<h[23][\s>]/ : /<h[234][\s>]/;
    var danach = deu.slice(mh[0].length).search(reEnde);
    if (danach > 0) deu = deu.slice(0, mh[0].length + danach);
  }
  var ol = deu.match(/<ol[^>]*>[\s\S]*?<\/ol>/i);
  if (!ol) return "";
  /* die Unterlisten weg, bevor man den ersten Punkt nimmt:
     sonst würde die ganze Liste gelöscht */
  var koerper = ol[0].slice(ol[0].indexOf(">") + 1).replace(/<(ol|ul)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  var li = koerper.match(/<li[^>]*>([\s\S]*?)<\/li>/i);
  if (!li) return "";
  var vor = deu.slice(0, deu.indexOf(ol[0]));
  var unterzeile = "", sm, hs = /<h[345][^>]*>[\s\S]*?<\/h[345]>/gi;
  while ((sm = hs.exec(vor))) unterzeile = sm[0].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  var text = Q.entdeckenDekodieren(li[1].replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
  if (!text) return "";
  if (text.length > 400) {
    var schnitt = text.slice(60).search(/[.;]/);
    text = schnitt >= 0 ? text.slice(0, 61 + schnitt) : text.slice(0, 300);
  }
  return (unterzeile ? unterzeile + " — " : "") + text;
};

Q.entdeckenDekodieren = function (s) {
  return String(s || "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&auml;/g, "ä").replace(/&ouml;/g, "ö").replace(/&uuml;/g, "ü").replace(/&szlig;/g, "ß")
    .replace(/&Auml;/g, "Ä").replace(/&Ouml;/g, "Ö").replace(/&Uuml;/g, "Ü")
    .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); });
};

/* Die Erklärung: die Tags weg, BEVOR man die Zeichen putzt,
   sonst bleiben die `<a href=…>` halb und landen in der Seite. */
Q.entdeckenErklaeren = function (text, wort) {
  text = String(text || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<title[\s\S]*?<\/title>/gi, " ")
    .replace(/<a[^>]*class="[^"]*extiw[^"]*"[^>]*>[\s\S]*?<\/a>/gi, " ")
    .replace(/<sup[\s\S]*?<\/sup>/gi, " ")
    .replace(/^Title:.*$/gim, " ")
    .replace(/^URL Source:.*$/gim, " ")
    .replace(/^Markdown Content:\s*$/gim, " ")
    .replace(/<[^>]*>/g, " ");
  text = Q.entdeckenDekodieren(text)
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*`>|]+/g, " ");
  /* Suche ohne Umlaute: der Eintrag heißt „Goß“, die Adresse „Gross“ */
  var ohneUmlaute = function (s) {
    return String(s).replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
  };
  var t = text.replace(/\s+/g, " ").trim();
  var tn = ohneUmlaute(t).toLowerCase();
  var original = (tn.length === t.length) ? t : tn;
  var ziel = ohneUmlaute(wort).toLowerCase();
  var stark = /[–\[]|\bs\.\s*[fmn]\.|\bsubst\.|\bverb\.|\badj\.|\badv\b/;
  var mm, besser = "", fast = "", lang = "";
  var re = new RegExp(ziel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
  while ((mm = re.exec(tn))) {
    var stueck = original.slice(mm.index, mm.index + 460);
    var schnitt = stueck.slice(60).search(/[.;]/);
    if (schnitt >= 0) stueck = stueck.slice(0, 61 + schnitt);
    else stueck = stueck.slice(0, 300);
    stueck = stueck.trim();
    if (stueck.length < 60 || /https?:|markdown|javascript|weiterführende|wikipedia-artikel|free dictionary|spiegel online/i.test(stueck)) continue;
    if (!lang || stueck.length > lang.length) lang = stueck;
    if (!fast && /:/.test(stueck.slice(0, 40))) fast = stueck;
    if (!besser && stark.test(stueck.slice(0, 60))) besser = stueck;
    if (besser) return besser;
  }
  return fast || lang;
};

/* Die lokale Liste: das zweite Wort jedes Tages, und die Reserve,
   wenn das Wiktionary nicht antwortet. Jedes Wort verweist auf
   seine Wiktionary-Seite; hier nur die Adresse, keine
   Definitionen. */
Q.ENTDECKEN_FALLBACK = ["Sehnsucht", "Fernweh", "Alltag", "Ehrgeiz", "Gelassenheit", "Torschlusspanik",
  "Zeitgefühl", "Heimweh", "Vorfreude", "Geduld", "Neugier", "Zweifel",
  "Entschlossenheit", "Wanderlust", "Geborgenheit", "Schmetterling", "Blumenkohl", "Kartoffel",
  "Brötchen", "Spaziergang", "Feierabend", "Wochenende", "Handschuh", "Fernseher",
  "Kühlschrank", "Wattwurm", "Leuchtturm", "Herberge", "Mühle", "Zäsur"];

Q.entdeckenFallback = function () {
  var g = Q.oggi(), n = 0;
  for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
  return [Q.ENTDECKEN_FALLBACK[n % Q.ENTDECKEN_FALLBACK.length],
          Q.ENTDECKEN_FALLBACK[(n + 7) % Q.ENTDECKEN_FALLBACK.length]].map(function (p) {
    return { wort: p, url: "https://de.wiktionary.org/wiki/" + encodeURIComponent(p),
             quelle: "Notizbuch (lokale Liste)" };
  });
};

Q.entdeckenCache = function () {
  try {
    var c = JSON.parse(localStorage.getItem("notizbuch-entdecken") || "null");
    /* v 11: die Caches alter Versionen (auch mit dem heutigen
       Datum) gelten nicht mehr. Und die Reservecaches (Web aus)
       bleiben nicht: beim nächsten Start versucht man das Web
       wieder. */
    if (c && c.v === 11 && !c.fallback && c.tag === Q.oggi() && c.woerter && c.woerter.length) return c;
  } catch (e) {}
  return null;
};

Q.entdeckenZufall = function (n) {
  var url = "/dwds/api/wb/zufall?tag=" + Q.oggi() + "&n=" + (n || 8);
  return Q.entdeckenEinVersuch({ url: url, zeit: 15000, kopf: { "X-Notizbuch": "1" } }).then(function (text) {
    var daten = JSON.parse(text);
    if (!Array.isArray(daten)) throw new Error("Unerwartete Antwort");
    return daten.filter(function (e) { return e && e.lemma; });
  });
};

/* Der Verlauf: jedes gezeigte Wort mit seinem Tag, ein Jahr
   lang stumm — erst danach darf das Zufallswort es wieder
   bringen. Nur das Zufallswort gehorcht: die lokale Liste ist
   klein, sie würde sich sonst leerlaufen. */
Q.entdeckenVerlauf = function () {
  try {
    var liste = JSON.parse(localStorage.getItem("notizbuch-entdecken-verlauf") || "[]");
    if (!Array.isArray(liste)) return [];
    var grenze = new Date(Q.oggi());
    grenze.setDate(grenze.getDate() - 365);
    return liste.filter(function (e) { return e && e.wort && new Date(e.tag) >= grenze; });
  } catch (e) { return []; }
};

Q.entdeckenVerlaufMerken = function (woerter) {
  try {
    var liste = Q.entdeckenVerlauf();
    woerter.forEach(function (p) {
      if (p && p.wort) liste.push({ wort: String(p.wort).toLowerCase(), tag: Q.oggi() });
    });
    localStorage.setItem("notizbuch-entdecken-verlauf", JSON.stringify(liste));
  } catch (e) {}
};

Q.entdeckenLaden = function () {
  /* Das erste Wort kommt vom Wiktionary (das Wort der Woche der
     Hauptseite), das zweite sucht der Zufall beim DWDS — Wörter,
     die ein Jahr lang nicht da waren; hält das nicht, springt
     die lokale Liste ein. Die Erklärungen kommen erst aus dem
     DWDS, sonst aus dem deutschen Teil des Wiktionary-Eintrags;
     was nicht kommt, kommt nicht, die Karte bleibt trotzdem. */
  if (typeof fetch !== "function") {
    Q._entdecken = "fehler";
    if (Q.vista === "entdecken") Q.render();
    return;
  }
  Q.entdeckenWiktionary().catch(function (e) {
    if (typeof console !== "undefined" && console.warn) console.warn("Entdecken: das Wiktionary antwortet nicht:", e && e.message);
    return [];
  }).then(function (web) {
    if (!web.length) {
      /* der Missgriff bleibt nicht im Gedächtnis: kaum startet
         die App neu, macht sich die Anfrage ans Wiktionary von
         selbst */
      Q._entdecken = "fehler";
      try { localStorage.removeItem("notizbuch-entdecken"); } catch (e) {}
      if (Q.vista === "entdecken") Q.render();
      return;
    }
    var p = web[0];
    var verlauf = Q.entdeckenVerlauf().map(function (e) { return e.wort; });
    Q.entdeckenZufall(8).catch(function () { return []; }).then(function (kandidaten) {
      var frische = kandidaten.filter(function (k) {
        return verlauf.indexOf(String(k.lemma).toLowerCase()) < 0 &&
          String(k.lemma).toLowerCase() !== p.wort.toLowerCase();
      });
      var zwei;
      if (frische.length) {
        var k = frische[Math.floor(Math.random() * frische.length)];
        zwei = { wort: k.lemma, url: k.url || ("https://www.dwds.de/wb/" + encodeURIComponent(k.lemma)), quelle: "DWDS" };
      } else {
        var freie = Q.entdeckenFallback().filter(function (f) {
          return p.wort.toLowerCase() !== f.wort.toLowerCase();
        });
        zwei = freie[0] || Q.entdeckenFallback()[0];
      }
      var woerter = [p, zwei];
      Q._entdecken = null;
      try { localStorage.setItem("notizbuch-entdecken", JSON.stringify({ v: 11, tag: Q.oggi(), woerter: woerter, fallback: false })); } catch (e) {}
      Q.entdeckenVerlaufMerken(woerter);
      if (Q.vista === "entdecken") Q.render();
      woerter.forEach(function (p, idx) {
        var merke = function (feld, wert) {
          try {
            var c = Q.entdeckenCache();
            if (c && c.woerter[idx] && c.woerter[idx].wort === p.wort) {
              c.woerter[idx][feld] = wert;
              localStorage.setItem("notizbuch-entdecken", JSON.stringify(c));
            }
          } catch (e) {}
          if (Q.vista === "entdecken") Q.render();
        };
        if (typeof fetch !== "function") return;
        Q.entdeckenDwds(p.wort)
          .catch(function () { return Q.entdeckenDefinition(p.slug || p.wort); })
          .then(function (def) { p.spiega = def; merke("spiega", def); }, function () {});
      });
    });
  });
};

/* Die Suche startet beim Aufstarten: mit einer einzigen schnellen
   Anfrage ist sie schon bereit, wenn man die Karte öffnet. */
Q.entdeckenStarten = function () {
  if (Q.entdeckenCache() || Q._entdecken === "im Gang") return;
  Q._entdecken = "im Gang";
  Q.entdeckenLaden();
};

Q.entdeckenNochmal = function () {
  Q._entdecken = null;
  try { localStorage.removeItem("notizbuch-entdecken"); } catch (e) {}
  Q.render();
};

Q.entdeckenKarte = function (woerter, fallback) {
  var rest = fallback
    ? '<p class="hint">' + Q.i("Das Wiktionary antwortet nicht: Wörter aus der lokalen Liste.") + ' <button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.entdeckenNochmal()">Noch einmal versuchen</button></p>'
    : "";
  var sorgenti = Q.i("Ein Wort kommt vom ") +
    '<a href="https://de.wiktionary.org" target="_blank" rel="noopener noreferrer">Wiktionary</a>' +
    Q.i(" (Wort der Woche), ein Wort sucht der Zufall beim ") +
    '<a href="https://www.dwds.de" target="_blank" rel="noopener noreferrer">DWDS</a>' +
    Q.i("; Erklärungen aus dem DWDS, sonst aus dem Wiktionary. Kein Wort kehrt binnen eines Jahres wieder.");
  return '<div class="card"><h3>Wörter von heute</h3>' +
    '<p class="sub scopri-sorgenti">' + sorgenti + '</p>' +
    '<div class="scopri-griglia">' + woerter.map(function (p) {
      return '<div class="scopri-parola"><span class="scopri-fonte">' + Q.esc(p.quelle) + "</span>" +
        '<div class="scopri-voce">' + Q.sprechknoten(p.wort, "Wort anhören") + '<a href="' + Q.esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + Q.esc(p.wort) + "</a></div>" +
        (p.spiega ? '<div class="scopri-spiega">' + Q.esc(p.spiega) + "</div>" : "") +
        "</div>";
    }).join("") + "</div>" + rest + "</div>";
};

Q.viewEntdecken = function () {
  var c = Q.entdeckenCache();
  var karte;
  if (c) karte = Q.entdeckenKarte(c.woerter, !!c.fallback);
  /* das Web antwortet jetzt nicht: die lokalen Wörter, mit Noch
     einmal versuchen; beim nächsten Start der App versucht man es
     von selbst */
  else if (Q._entdecken === "fehler") karte = Q.entdeckenKarte(Q.entdeckenFallback(), true);
  else {
    if (Q._entdecken !== "im Gang") { Q._entdecken = "im Gang"; Q.entdeckenLaden(); }
    karte = '<div class="card"><h3>Wörter von heute</h3><p class="hint">' + Q.i("Ich suche sie im Netz… einen Augenblick.") + "</p></div>";
  }
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:0 18px;align-items:start">' +
    karte + Q.cardFalsi() + "</div>";
};

/* ---------- Aufstarten ---------- */
Q.VISTE = {
  pfad: Q.viewPfad, wiederholen: Q.viewWiederholen,
  verben: Q.viewVerbi, entdecken: Q.viewEntdecken,
  werkzeuge: Q.viewWerkzeuge
};

/* Die Karten und die Übungsurteile, die die Beispiele in den
   Fortschritten hinterlassen haben, gehen raus: die Beispiele
   gelten nichts. */
Q.pulisciBeispiele = function () {
  var titel = {};
  Q.LEZIONI.forEach(function (l) { if (Q.lezioneEsempio(l)) titel[l.titolo] = true; });
  var weg = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione && titel[c.lezione]) { delete Q.stato.carte[k]; weg++; }
    /* Die Karten der alten Schnittwörter („Lexikon des
       Notizbuchs“) gehen raus: das Lexikon ist jetzt der echte
       Wortschatz. */
    if (c.lessico) { delete Q.stato.carte[k]; weg++; }
  });
  Object.keys(Q.stato.esercizi).forEach(function (d) {
    var ausBeispiel = Q.LEZIONI.some(function (l) {
      return Q.lezioneEsempio(l) && (l.esercizi || []).some(function (e) { return e.domanda === d; });
    });
    if (ausBeispiel) { delete Q.stato.esercizi[d]; weg++; }
  });
  if (weg) Q.speichereZustand();
  return weg;
};

Q.start = function () {
  Q.applicaTema(Q.tema());
  Q.animazioni();
  /* Die Stimmen des Systems kommen auch nach dem Start: schaut
     der Nutzer in Werkzeuge auf die Liste, erneuert sie sich von
     selbst. */
  if (typeof window.speechSynthesis !== "undefined") {
    try { speechSynthesis.onvoiceschanged = function () { if (Q.vista === "werkzeuge") Q.render(); }; } catch (e) {}
  }
  Q.ripristinaSpecchio(function () {
    Q.initDrag();
    Q.entdeckenStarten();
    Q.caricaLektionen(function () {
      Q.pulisciBeispiele();
      Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).forEach(function (l) { Q.fuegeKartenHinzu(l); });
      Q.vai(Q.VISTE[Q.ui().vista] ? Q.ui().vista : "pfad");
    });
  });
};

Q.start();
