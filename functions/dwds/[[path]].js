/* Der Vermittler zum DWDS: die Seite darf das DWDS nicht direkt
   lesen (es schickt keine CORS-Kopfzeilen), dieser Weg auf der-
   selben Domain holt es herüber. Er nimmt nur GET, nur bekann-
   te Wege, und nur Anfragen, die die App mit dem Kopfzeilen-
   stück X-Notizbuch: 1 schickt — so bleibt er kein offenes Tor
   für fremde Seiten. Kein Keks geht hin und her, nichts wird
   geschrieben, es ist nur ein Blick ins Wörterbuch. */

const ZIEL = "https://www.dwds.de";
const WEGE = [/^api\/wb\/snippet$/, /^api\/q\//];

export async function onRequestGet(context) {
  const anfrage = context.request;
  const url = new URL(anfrage.url);
  if (anfrage.headers.get("x-notizbuch") !== "1") {
    return new Response("Verweigert", { status: 403 });
  }
  const weg = (context.params.path || []).join("/");
  if (!WEGE.some(function (re) { return re.test(weg); })) {
    return new Response("Unbekannter Weg", { status: 404 });
  }
  const cache = caches.default;
  const imGedaechtnis = await cache.match(anfrage);
  if (imGedaechtnis) return imGedaechtnis;
  const antwort = await fetch(ZIEL + "/" + weg + url.search, {
    headers: { "User-Agent": "Notizbuch (private Lern-App)" }
  });
  if (antwort.status !== 200) {
    return new Response("DWDS antwortet " + antwort.status, { status: 502 });
  }
  const weiter = new Response(antwort.body, antwort);
  weiter.headers.delete("set-cookie");
  weiter.headers.set("Cache-Control", "public, max-age=600");
  weiter.headers.set("Access-Control-Allow-Origin", url.origin);
  await cache.put(anfrage, weiter.clone());
  return weiter;
}
