import { getStore } from "@netlify/blobs";
// World Juniors results, read from the public Wikipedia tournament page (updated by editors during each game).
// GET /api/wjc -> { at, games: [{ date, time, t1, t2, s1, s2, ot, periods, shots1, shots2, goalie1, goalie2, goals1, goals2, attendance }] }
const PAGES = (process.env.WJC_WIKI_PAGE || "2027_World_Junior_Ice_Hockey_Championships|2027_IIHF_World_Junior_Championship").split("|");
let PAGE = PAGES[0];
const UA = "DailyHQ/1.0 (https://dean-daily-hq.netlify.app; personal dashboard)";
let cache: { at: number; body: string } | null = null;

// ---- Optional real-time feed: API-SPORTS Hockey (set APISPORTS_KEY in Netlify). Shared cache in Netlify Blobs keeps
// calls inside the plan: free plan (100/day) refreshes every 6 minutes during games, APISPORTS_PLAN=pro every 30 s.
const NAME2CODE: Record<string, string> = { canada: "CAN", usa: "USA", "united states": "USA", sweden: "SWE", finland: "FIN", czechia: "CZE", "czech republic": "CZE", slovakia: "SVK", switzerland: "SUI", germany: "GER", latvia: "LAT", norway: "NOR", denmark: "DEN", kazakhstan: "KAZ", austria: "AUT" };
const nameCode = (n = "") => NAME2CODE[n.toLowerCase().replace(/\s*u-?20\s*/g, "").replace(/\s*w$/, "").trim()] || "";
const LIVE = new Set(["P1", "P2", "P3", "OT", "PT", "BT", "IN", "LIVE"]), DONE = new Set(["FT", "AOT", "AP", "AET", "PEN"]);
const albertaDay = (ts: number) => new Date(ts * 1000 - 6 * 3600e3).toISOString().slice(0, 10);
const albertaHM = (ts: number) => new Date(ts * 1000 - 6 * 3600e3).toISOString().slice(11, 16);
async function apiSports(path: string, key: string) {
  const r = await fetch(`https://v1.hockey.api-sports.io${path}`, { headers: { "x-apisports-key": key }, signal: AbortSignal.timeout(8000) });
  return r.json();
}
async function liveGames(): Promise<any[]> {
  const key = process.env.APISPORTS_KEY;
  if (!key) return [];
  const st = getStore({ name: "dailyhq-wjc", consistency: "strong" });
  const season = +(process.env.WJC_SEASON || 2026);
  let league = (await st.get("league", { type: "json" }).catch(() => null)) as { id: number } | null;
  if (!league) {
    const d = await apiSports(`/leagues?search=${encodeURIComponent("WCH U20")}&season=${season}`, key);
    const hit = (d.response || []).find((l: any) => /^WCH U20$/i.test(l.name)) || (d.response || []).find((l: any) => /U20/i.test(l.name) && !/I{1,3}[AB]?$|Qualif/i.test(l.name));
    if (!hit) return [];
    league = { id: hit.id };
    await st.setJSON("league", league);
  }
  const every = /pro|ultra|mega/i.test(process.env.APISPORTS_PLAN || "") ? 30e3 : 6 * 60e3;
  const prev = (await st.get("live", { type: "json" }).catch(() => null)) as { at: number; games: any[] } | null;
  const now = Date.now();
  const anyOn = (gs: any[]) => gs.some((g) => LIVE.has(g.status) || (!DONE.has(g.status) && now > g.ts * 1000 - 10 * 60e3 && now < g.ts * 1000 + 5 * 3600e3));
  const due = !prev || now - prev.at > (prev.games.length && !anyOn(prev.games) ? 60 * 60e3 : every);
  if (!due) return prev!.games;
  const day = albertaDay(now / 1000);
  const d = await apiSports(`/games?league=${league.id}&season=${season}&date=${day}&timezone=America/Regina`, key);
  const games = (d.response || []).map((g: any) => ({
    ts: g.timestamp, date: albertaDay(g.timestamp), time: albertaHM(g.timestamp),
    t1: nameCode(g.teams?.home?.name), t2: nameCode(g.teams?.away?.name),
    s1: g.scores?.home ?? null, s2: g.scores?.away ?? null,
    status: g.status?.short || "", statusLong: g.status?.long || "", timer: g.timer || "",
    periods: [g.periods?.first, g.periods?.second, g.periods?.third, g.periods?.overtime].filter(Boolean).join(", "),
    ot: g.status?.short === "AP" ? "SO" : g.status?.short === "AOT" ? "OT" : "",
  })).filter((g: any) => g.t1 && g.t2);
  // keep yesterday's late games too
  const keep = (prev?.games || []).filter((g) => g.date !== day && now - g.ts * 1000 < 36 * 3600e3);
  const all = [...keep, ...games];
  await st.setJSON("live", { at: now, games: all });
  return all;
}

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
  if (!dbg && cache && Date.now() - cache.at < (process.env.APISPORTS_KEY ? 20e3 : 45e3)) return new Response(cache.body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=30" } });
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
    // real-time feed (if connected) wins over the Wikipedia copy for the same game
    let live: any[] = [];
    try { live = await liveGames(); } catch {}
    for (const lg of live) {
      const i = games.findIndex((g) => g.date === lg.date && [g.t1, g.t2].sort().join() === [lg.t1, lg.t2].sort().join());
      const base = i >= 0 ? games[i] : { date: lg.date, time: lg.time, t1: lg.t1, t2: lg.t2, periods: "", shots1: "", shots2: "", goalie1: "", goalie2: "", goals1: "", goals2: "", attendance: "", ot: "" };
      const flip = i >= 0 && base.t1 !== lg.t1;
      const merged: any = { ...base, live: LIVE.has(lg.status), done: DONE.has(lg.status), status: lg.status, statusLong: lg.statusLong, timer: lg.timer, feed: "api-sports" };
      if (lg.s1 != null && lg.s2 != null) { merged.s1 = flip ? lg.s2 : lg.s1; merged.s2 = flip ? lg.s1 : lg.s2; }
      if (lg.ot) merged.ot = lg.ot;
      if (i >= 0) games[i] = merged; else games.push(merged);
    }
    const body = JSON.stringify({ at: Date.now(), source: `https://en.wikipedia.org/wiki/${PAGE}`, realtime: !!process.env.APISPORTS_KEY, games });
    cache = { at: Date.now(), body };
    return new Response(body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=30" } });
  } catch {
    return new Response(JSON.stringify({ error: "Results unavailable right now", games: [] }), { status: 502, headers: { "content-type": "application/json" } });
  }
};
export const config = { path: "/api/wjc" };
