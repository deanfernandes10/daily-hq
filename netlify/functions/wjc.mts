// World Juniors results, read from the public Wikipedia tournament page (updated by editors during each game).
// GET /api/wjc -> { at, games: [{ date, time, t1, t2, s1, s2, ot, periods, shots1, shots2, goalie1, goalie2, goals1, goals2, attendance }] }
const PAGES = (process.env.WJC_WIKI_PAGE || "2027_World_Junior_Ice_Hockey_Championships|2027_IIHF_World_Junior_Championship").split("|");
let PAGE = PAGES[0];
const UA = "DailyHQ/1.0 (https://dean-daily-hq.netlify.app; personal dashboard)";
let cache: { at: number; body: string } | null = null;

const clean = (v = "") =>
  v
    .replace(/<ref[^>]*\/>|<ref[^>]*>[\s\S]*?<\/ref>/g, "")
    .replace(/\{\{(?:nowrap|small|nobr)\|([^{}]*)\}\}/gi, "$1")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
    .replace(/\[https?:\/\/\S+\s([^\]]*)\]/g, "$1")
    .replace(/'''?/g, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/[ \t]+/g, " ")
    .trim();
const code = (v = "") => (v.match(/\{\{\s*(?:ih|ice ?hockey|flagicon)[^|}]*\|\s*([A-Z]{3})/i) || v.match(/\b(CAN|USA|SWE|FIN|CZE|SVK|SUI|GER|LAT|NOR|DEN|KAZ|AUT)\b/))?.[1]?.toUpperCase() || "";

const MON: Record<string, string> = { january: "01", february: "02", march: "03", april: "04", may: "05", june: "06", july: "07", august: "08", september: "09", october: "10", november: "11", december: "12" };
const isoDay = (d: string) => { const x = d.toLowerCase().replace(/,/g, " "); let m = x.match(/(\d{4})-(\d\d)-(\d\d)/); if (m) return m[0]; m = x.match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/); if (m && MON[m[2]]) return `${m[3]}-${MON[m[2]]}-${m[1].padStart(2, "0")}`; m = x.match(/([a-z]+)\s+(\d{1,2})\s+(\d{4})/); if (m && MON[m[1]]) return `${m[3]}-${MON[m[1]]}-${m[2].padStart(2, "0")}`; return d; };
const to24 = (t: string) => { const m = t.match(/(\d{1,2})(?::(\d\d))?\s*([ap])\.?m?/i) || t.match(/(\d{1,2}):(\d\d)/); if (!m) return t; let h = +m[1]; const mm = m[2] || "00"; if (m[3]) { const pm = /p/i.test(m[3]); if (pm && h < 12) h += 12; if (!pm && h === 12) h = 0; } return `${String(h).padStart(2, "0")}:${mm}`; };
function blocks(wt: string) {
  const out: string[] = [];
  let i = 0;
  while ((i = wt.search(/\{\{\s*Ice ?hockey ?box/i)) >= 0) {
    let depth = 0, j = i;
    for (; j < wt.length - 1; j++) {
      if (wt[j] === "{" && wt[j + 1] === "{") { depth++; j++; }
      else if (wt[j] === "}" && wt[j + 1] === "}") { depth--; j++; if (!depth) break; }
    }
    out.push(wt.slice(i, j + 1));
    wt = wt.slice(j + 1);
  }
  return out;
}
function fields(b: string) {
  const f: Record<string, string> = {};
  let depth = 0, cur = "", parts: string[] = [];
  const body = b.replace(/^\{\{\s*Ice ?hockey ?box/i, "").replace(/\}\}$/, "");
  for (let k = 0; k < body.length; k++) {
    const two = body.slice(k, k + 2);
    if (two === "{{" || two === "[[") { depth++; cur += two; k++; continue; }
    if (two === "}}" || two === "]]") { depth--; cur += two; k++; continue; }
    if (body[k] === "|" && depth === 0) { parts.push(cur); cur = ""; continue; }
    cur += body[k];
  }
  parts.push(cur);
  for (const p of parts) { const m = p.match(/^\s*([a-z0-9_]+)\s*=([\s\S]*)$/i); if (m) f[m[1].toLowerCase()] = m[2].trim(); }
  return f;
}

export default async (req: Request) => {
  const dbg = new URL(req.url).searchParams.has("debug");
  if (!dbg && cache && Date.now() - cache.at < 45e3) return new Response(cache.body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=30" } });
  try {
    let d: any = null;
    for (const pg of PAGES) {
      const u = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(pg)}&prop=wikitext&format=json&formatversion=2&redirects=1`;
      d = await (await fetch(u, { headers: { "user-agent": UA, "api-user-agent": UA }, signal: AbortSignal.timeout(8000) })).json();
      if (d?.parse?.wikitext) { PAGE = d.parse.title?.replace(/ /g, "_") || pg; break; }
    }
    const wt: string = d?.parse?.wikitext || "";
    const games = blocks(wt).map((b) => {
      const f = fields(b);
      const sc = clean(f.score || "").match(/(\d+)\s*[–—−-]\s*(\d+)/);
      const extra = `${f.score || ""} ${f.periods || ""} ${f.progression || ""}`;
      return {
        date: isoDay(clean(f.date || "")), time: to24(clean(f.time || "")),
        t1: code(f.team1), t2: code(f.team2),
        s1: sc ? +sc[1] : null, s2: sc ? +sc[2] : null,
        ot: /\bGWS\b|\bSO\b|shoot/i.test(extra) ? "SO" : /\bOT\b|overtime/i.test(extra) ? "OT" : "",
        periods: clean(f.periods || ""), shots1: clean(f.shots1 || ""), shots2: clean(f.shots2 || ""),
        goalie1: clean(f.goalie1 || ""), goalie2: clean(f.goalie2 || ""),
        goals1: clean(f.goals1 || ""), goals2: clean(f.goals2 || ""), attendance: clean(f.attendance || ""),
      };
    }).filter((g) => g.t1 && g.t2);
    if (dbg) {
      const names = [...new Set([...wt.matchAll(/\{\{\s*([^|{}\n]+?)\s*\n?\|/g)].map((m) => m[1].trim()))].slice(0, 80);
      const i = wt.search(/team1\s*=/);
      return new Response(JSON.stringify({ title: d?.parse?.title, len: wt.length, error: d?.error, names, sample: i >= 0 ? wt.slice(Math.max(0, i - 400), i + 900) : wt.slice(0, 1500) }), { headers: { "content-type": "application/json" } });
    }
    const body = JSON.stringify({ at: Date.now(), source: `https://en.wikipedia.org/wiki/${PAGE}`, games });
    cache = { at: Date.now(), body };
    return new Response(body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=30" } });
  } catch {
    return new Response(JSON.stringify({ error: "Results unavailable right now", games: [] }), { status: 502, headers: { "content-type": "application/json" } });
  }
};
export const config = { path: "/api/wjc" };
