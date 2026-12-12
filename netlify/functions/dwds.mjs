/* Der Vermittler zum DWDS, für Netlify: dieselben Regeln wie die
   Cloudflare-Fassung in functions/dwds — nur GET, nur bekannte
   Wege, nur Anfragen mit dem Kopfzeilenstück X-Notizbuch: 1. */

const ZIEL = "https://www.dwds.de";
const WEGE = [/^api\/wb\/snippet$/, /^api\/q\//];

export default async function (anfrage) {
  const url = new URL(anfrage.url);
  if (anfrage.headers.get("x-notizbuch") !== "1") {
    return new Response("Verweigert", { status: 403 });
  }
  const weg = url.pathname.replace(/^\/dwds\//, "").replace(/\/$/, "");
  if (!WEGE.some(function (re) { return re.test(weg); })) {
    return new Response("Unbekannter Weg", { status: 404 });
  }
  const antwort = await fetch(ZIEL + "/" + weg + url.search, {
    headers: { "User-Agent": "Notizbuch (private Lern-App)" }
  });
  if (antwort.status !== 200) {
    return new Response("DWDS antwortet " + antwort.status, { status: 502 });
  }
  const weiter = new Response(antwort.body, antwort);
  weiter.headers.delete("set-cookie");
  weiter.headers.set("Cache-Control", "public, max-age=600");
  return weiter;
}

export const config = { path: ["/dwds/*"] };
