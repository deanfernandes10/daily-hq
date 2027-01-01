/* Daily HQ — one-screen daily dashboard. Vanilla JS, no build step. */

// ============================================================ catalogs
const LEAGUES = {
  nfl: { name: "NFL", path: "football/nfl", icon: "🏈" },
  ncaaf: { name: "College Football", path: "football/college-football", icon: "🏈" },
  nba: { name: "NBA", path: "basketball/nba", icon: "🏀" },
  wnba: { name: "WNBA", path: "basketball/wnba", icon: "🏀" },
  ncaam: { name: "Men's College Basketball", path: "basketball/mens-college-basketball", icon: "🏀" },
  nhl: { name: "NHL", path: "hockey/nhl", icon: "🏒" },
  pwhl: { name: "PWHL", path: "hockey/pwhl", icon: "🏒" },
  mlb: { name: "MLB", path: "baseball/mlb", icon: "⚾" },
  mls: { name: "MLS", path: "soccer/usa.1", icon: "⚽" },
  epl: { name: "Premier League", path: "soccer/eng.1", icon: "⚽" },
  ucl: { name: "Champions League", path: "soccer/uefa.champions", icon: "⚽" },
  laliga: { name: "La Liga", path: "soccer/esp.1", icon: "⚽" },
  seriea: { name: "Serie A", path: "soccer/ita.1", icon: "⚽" },
  bundesliga: { name: "Bundesliga", path: "soccer/ger.1", icon: "⚽" },
  ligue1: { name: "Ligue 1", path: "soccer/fra.1", icon: "⚽" },
  pga: { name: "PGA Tour", path: "golf/pga", icon: "⛳", kind: "golf" },
  lpga: { name: "LPGA Tour", path: "golf/lpga", icon: "⛳", kind: "golf" },
  cricket: { name: "Cricket", path: "cricket/scorepanel", icon: "🏏", kind: "cricket" },
};
// ---------- Special events & tournaments (World Juniors, etc.)
// Each one shows up as an option under Customize → Sports from `listFrom` until it ends, and Daily HQ suggests it on the
// Sports page. Times are Eastern (ISO with offset). Add new tournaments here as they're scheduled.
const WJ_FLAGS = { CAN: "ca", USA: "us", SWE: "se", FIN: "fi", CZE: "cz", SVK: "sk", SUI: "ch", GER: "de", LAT: "lv", NOR: "no" };
const WJ_NAMES = { CAN: "Canada", USA: "United States", SWE: "Sweden", FIN: "Finland", CZE: "Czechia", SVK: "Slovakia", SUI: "Switzerland", GER: "Germany", LAT: "Latvia", NOR: "Norway" };
const TOURNAMENTS = {
  wjc2027: {
    name: "World Juniors 2027", short: "World Juniors", icon: "🏒", sport: "hockey",
    blurb: "IIHF World Junior Championship · Edmonton & Red Deer, Alberta · Dec 26 – Jan 5",
    listFrom: "2026-11-01", start: "2026-12-26", end: "2027-01-06",
    gameMins: 165, // a hockey game runs about 2¾ hours
    teams: WJ_NAMES, flags: WJ_FLAGS, favs: ["CAN"], hcBase: 5803, // Hockey Canada game-summary ids (game 1 = 5803)
    hcUrl: "https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27/world-championship/stats/game-summary/",
    tv: ["TSN", "RDS", "NHL Network"], // TSN/RDS in Canada, NHL Network in the US
    links: [["Hockey Canada", "https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27/world-championship"], ["TSN World Juniors", "https://www.tsn.ca/world-juniors"]],
    liveUrl: "https://www.tsn.ca/world-juniors/scores", // TSN's live scoreboard, recaps and box scores
    tsn: { schedule: "https://www.tsn.ca/world-juniors/schedule", standings: "https://www.tsn.ca/world-juniors/standings", news: "https://www.tsn.ca/world-juniors", watch: "https://www.tsn.ca/live" },
    news: "World Juniors hockey",
    // Times are Alberta local (ABT = UTC-6 year-round since Nov 2026), from Hockey Canada's schedule
    games: [
      // pre-tournament (exhibitions)
      ["2026-12-17T19:00-06:00", "GER", "SUI", "Pre-tournament", "Cold Lake"], ["2026-12-18T19:30-06:00", "CAN", "FIN", "Pre-tournament", "Red Deer"],
      ["2026-12-19T13:00-06:00", "SUI", "SVK", "Pre-tournament", "Camrose"], ["2026-12-19T19:00-06:00", "LAT", "GER", "Pre-tournament", "Lloydminster"],
      ["2026-12-20T17:00-06:00", "CAN", "SWE", "Pre-tournament", "Red Deer"], ["2026-12-20T19:30-06:00", "SVK", "CZE", "Pre-tournament", "Red Deer"],
      ["2026-12-21T19:00-06:00", "NOR", "GER", "Pre-tournament", "Blackfalds"], ["2026-12-21T19:00-06:00", "USA", "LAT", "Pre-tournament", "Red Deer"],
      ["2026-12-22T17:00-06:00", "CAN", "SWE", "Pre-tournament", "Edmonton"], ["2026-12-22T19:00-06:00", "SUI", "FIN", "Pre-tournament", "Camrose"],
      ["2026-12-23T13:00-06:00", "NOR", "SVK", "Pre-tournament", "Blackfalds"], ["2026-12-23T19:00-06:00", "CZE", "USA", "Pre-tournament", "Blackfalds"],
      // preliminary round — Group A in Red Deer (Marchant Crane Centrium), Group B in Edmonton (Rogers Place)
      ["2026-12-26T12:00-06:00", "CZE", "NOR", "Group B", "Rogers Place, Edmonton"], ["2026-12-26T14:30-06:00", "SWE", "FIN", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-26T17:00-06:00", "CAN", "SUI", "Group B", "Rogers Place, Edmonton"], ["2026-12-26T19:30-06:00", "USA", "GER", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-27T12:00-06:00", "LAT", "CZE", "Group B", "Rogers Place, Edmonton"], ["2026-12-27T14:30-06:00", "SVK", "SWE", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-27T17:00-06:00", "SUI", "NOR", "Group B", "Rogers Place, Edmonton"], ["2026-12-27T19:30-06:00", "GER", "FIN", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-28T14:30-06:00", "SVK", "USA", "Group A", "Marchant Crane Centrium, Red Deer"], ["2026-12-28T17:00-06:00", "CAN", "LAT", "Group B", "Rogers Place, Edmonton"],
      ["2026-12-29T12:00-06:00", "SUI", "CZE", "Group B", "Rogers Place, Edmonton"], ["2026-12-29T14:30-06:00", "FIN", "USA", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-29T17:00-06:00", "NOR", "CAN", "Group B", "Rogers Place, Edmonton"], ["2026-12-29T19:30-06:00", "SWE", "GER", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-30T13:00-06:00", "NOR", "LAT", "Group B", "Rogers Place, Edmonton"], ["2026-12-30T16:30-06:00", "GER", "SVK", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-31T12:00-06:00", "LAT", "SUI", "Group B", "Rogers Place, Edmonton"], ["2026-12-31T14:30-06:00", "FIN", "SVK", "Group A", "Marchant Crane Centrium, Red Deer"],
      ["2026-12-31T17:00-06:00", "CZE", "CAN", "Group B", "Rogers Place, Edmonton"], ["2026-12-31T19:30-06:00", "USA", "SWE", "Group A", "Marchant Crane Centrium, Red Deer"],
      // playoffs (matchups set after the group stage)
      ["2027-01-02T10:00-06:00", "", "", "Relegation game · 5th A vs 5th B", "Rogers Place, Edmonton"],
      ["2027-01-02T12:00-06:00", "", "", "Quarterfinal 1", "Marchant Crane Centrium, Red Deer"], ["2027-01-02T14:30-06:00", "", "", "Quarterfinal 2", "Rogers Place, Edmonton"],
      ["2027-01-02T17:00-06:00", "", "", "Quarterfinal 3", "Marchant Crane Centrium, Red Deer"], ["2027-01-02T19:30-06:00", "", "", "Quarterfinal 4", "Rogers Place, Edmonton"],
      ["2027-01-04T15:30-06:00", "", "", "Semifinal 1", "Rogers Place, Edmonton"], ["2027-01-04T19:30-06:00", "", "", "Semifinal 2", "Rogers Place, Edmonton"],
      ["2027-01-05T15:30-06:00", "", "", "Bronze medal game", "Rogers Place, Edmonton"], ["2027-01-05T19:30-06:00", "", "", "Gold medal game", "Rogers Place, Edmonton"],
    ],
  },
};
const evTZ = (t) => (/[+-]\d\d:\d\d$|Z$/.test(t) ? t : `${t}:00${(+t.slice(5, 7) >= 4 && +t.slice(5, 7) <= 10) ? "-04:00" : "-05:00"}`); // Eastern time
const tourDone = (T) => Date.now() > new Date(`${T.end}T23:59:00-05:00`).getTime();
const tourListed = (T) => Date.now() >= new Date(`${T.listFrom}T00:00:00-05:00`).getTime() && !tourDone(T);
for (const [k, T] of Object.entries(TOURNAMENTS)) if (tourListed(T)) LEAGUES[k] = { name: T.name, path: `event/${k}`, icon: T.icon, kind: "event", tour: k };
const isListKind = (m) => !!m && (m.kind === "cricket" || m.kind === "event");
// Live results for tournaments: /api/wjc reads the public Wikipedia page that editors update during games
const evRes = { list: [], at: 0, src: "" };
const MONTHS = { january: "01", february: "02", march: "03", april: "04", may: "05", june: "06", july: "07", august: "08", september: "09", october: "10", november: "11", december: "12" };
// Wikipedia dates come as "26 December 2026", "December 26, 2026" or 2026-12-26
const wikiDay = (d) => {
  const x = String(d).toLowerCase().replace(/,/g, " ");
  let m = x.match(/(\d{4})-(\d\d)-(\d\d)/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = x.match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/); if (m && MONTHS[m[2]]) return `${m[3]}-${MONTHS[m[2]]}-${m[1].padStart(2, "0")}`;
  m = x.match(/([a-z]+)\s+(\d{1,2})\s+(\d{4})/); if (m && MONTHS[m[1]]) return `${m[3]}-${MONTHS[m[1]]}-${m[2].padStart(2, "0")}`;
  return "";
};
async function loadEvRes() {
  if (!Object.keys(LEAGUES).some((k) => LEAGUES[k].kind === "event" && cfg.sports.leagues.some((L) => L.key === k))) return;
  evRes.at = Date.now(); // don't ask twice at once
  try {
    const d = await (await fetch("/api/wjc")).json();
    if (!Array.isArray(d.games)) return;
    const sig = JSON.stringify(d.games.map((g) => [g.t1, g.t2, g.s1, g.s2, g.ot, g.status, g.timer]));
    const changed = sig !== evRes.sig;
    Object.assign(evRes, { list: d.games, at: Date.now(), src: d.source || "", sig, realtime: !!d.realtime });
    if (changed) refreshEventLeagues();
  } catch {}
}
function refreshEventLeagues() {
  let any = false;
  for (const r of data.sports || []) { const m = LEAGUES[r.L.key]; if (m?.kind === "event") { r.events = fetchEvent(m); any = true; } }
  if (!any) return;
  renderSports(); queueToday();
  const md = $("#modal"); if (md && !md.hidden && md.dataset.evopen) openEventGame(md.dataset.evopen);
}
// poll: every minute while a game is on (or about to be), every 10 minutes otherwise
function evPoll() {
  const live = (data.sports || []).some((r) => LEAGUES[r.L.key]?.kind === "event" && (r.events || []).some((e) => { const t = new Date(e.date).getTime(); return Date.now() > t - 10 * 60e3 && Date.now() < t + 4 * 3600e3 && !(e.state === "post" && e.final); }));
  clearTimeout(evPoll.t); evPoll.t = setTimeout(() => { if (!document.hidden) loadEvRes(); evPoll(); }, live ? (evRes.realtime ? 30e3 : 60e3) : 10 * 60e3);
}
setTimeout(() => { loadEvRes(); evPoll(); }, 2500);
document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - evRes.at > 50e3) loadEvRes(); });
function evResultFor(T, t, a, h) {
  const day = t.slice(0, 10), hhmm = t.slice(11, 16);
  return evRes.list.find((g) => wikiDay(g.date) === day && (a && h ? [g.t1, g.t2].sort().join() === [a, h].sort().join() : g.time.replace(/^(\d):/, "0$1:").slice(0, 5) === hhmm));
}
function fetchEvent(m) {
  const T = TOURNAMENTS[m.tour], now = Date.now();
  if (now - evRes.at > 55e3 && !evRes.busy) { evRes.busy = 1; setTimeout(() => loadEvRes().finally(() => { evRes.busy = 0; evPoll(); }), 0); }
  return T.games.map(([t, a0, h0, round, venue], i) => {
    const start = new Date(evTZ(t)).getTime(), end = start + (T.gameMins || 150) * 60e3;
    const res = evResultFor(T, t, a0, h0);
    let a = a0, h = h0;
    if (!a && res) { a = res.t1; h = res.t2; } // playoff matchup filled in from results
    const flip = res && a0 && res.t1 === h0; // the result lists the teams the other way round
    const sc = res && res.s1 != null ? (flip ? [res.s2, res.s1] : [res.s1, res.s2]) : null;
    const final = !!sc && (res?.done || (now > end && !res?.live));
    // after the usual game length: final if there's a score, otherwise keep it "on now" a while longer (overtime, delays)
    const state = res?.live ? "in" : res?.done && sc ? "post" : now < start ? "pre" : now < end ? "in" : sc ? "post" : now < end + 90 * 60e3 ? "in" : "post";
    const PER = { P1: "1st", P2: "2nd", P3: "3rd", OT: "OT", PT: "Shootout", BT: "Intermission" };
    const clock = res?.live ? (res.status === "BT" ? "Intermission" : `${PER[res.status] || "Live"}${res.timer ? ` · ${res.timer}'` : ""}`) : "";
    const team = (ab, ha, k) => ({ abbr: ab, name: ab ? T.teams[ab] || ab : "TBD", logo: ab && T.flags?.[ab] ? `https://flagcdn.com/w80/${T.flags[ab]}.png` : "", homeAway: ha, score: sc ? String(sc[k]) : "", winner: final && sc && sc[k] > sc[1 - k] });
    const title = a && h ? `${T.teams[a]} vs ${T.teams[h]}` : `${T.short} ${round}`;
    return {
      id: `${m.tour}-${i}`, date: new Date(start).toISOString(), name: title, list: true, tour: m.tour, round,
      state, final, ot: res?.ot || "", res: res ? { ...res, flip } : null, hcId: T.hcBase && !round.startsWith("Pre-") ? T.hcBase + T.games.filter((g) => !g[3].startsWith("Pre-")).findIndex((g) => g === T.games[i]) : 0,
      detail: state === "in" ? clock || (sc ? "Live" : "On now") : state === "post" ? (sc ? `Final${res.ot ? `/${res.ot}` : ""}` : "Played") : "", clock,
      venue, note: round, broadcasts: round.startsWith("Pre-") ? [] : T.tv,
      teams: [team(a, "away", 0), team(h, "home", 1)],
      liveUrl: T.liveUrl || "",
      scoreLink: T.liveUrl || T.links?.[0]?.[1] || "", // TSN World Juniors scoreboard (live scores, recaps, box scores)
    };
  });
}
// Tournament times are always shown in Eastern Time
const ET = "America/New_York";
const etTime = (iso) => `${new Date(iso).toLocaleTimeString("en-US", { timeZone: ET, hour: "numeric", minute: "2-digit" })} ET`;
const etDayKey = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: ET });
const etDayLabel = (iso) => { const k = etDayKey(iso); return k === etDayKey(new Date()) ? "Today" : k === etDayKey(addDays(-1)) ? "Yesterday" : new Date(iso).toLocaleDateString("en-US", { timeZone: ET, weekday: "short", month: "short", day: "numeric" }); };
function etWhen(iso) {
  const k = etDayKey(iso), today = etDayKey(new Date()), tmr = etDayKey(addDays(1));
  const day = k === today ? "Today" : k === tmr ? "Tomorrow" : new Date(iso).toLocaleDateString("en-US", { timeZone: ET, weekday: "short", month: "short", day: "numeric" });
  return `${day} ${etTime(iso)}`;
}
const findEventGame = (id) => { for (const r of data.sports || []) { const e = (r.events || []).find((x) => x.id === id); if (e) return { e, L: r.L }; } return null; };
function openEventGame(id) {
  const hit = findEventGame(id); if (!hit) return;
  const { e, L } = hit, T = TOURNAMENTS[e.tour] || {}, mine = L.teams || [];
  const [a, h] = e.teams;
  const team = (t) => `<div class="evd-team ${mine.includes(t.abbr) ? "mine" : ""}">${t.logo ? `<img src="${esc(t.logo)}" alt="">` : `<span class="evd-tbd">?</span>`}<b>${esc(t.name)}</b>${mine.includes(t.abbr) ? `<small>★ Your team</small>` : ""}</div>`;
  const hasSc = a.score !== "";
  const status = hasSc ? `<div class="evd-score-big"><b class="${a.winner ? "w" : ""}">${esc(a.score)}</b><i>–</i><b class="${h.winner ? "w" : ""}">${esc(h.score)}</b></div><span class="pill ${e.state === "in" ? "live" : "final"}">${esc(e.detail)}</span>` : e.state === "in" ? `<span class="pill live">ON NOW</span>` : e.state === "post" ? `<span class="pill final">Played</span>` : `<span class="pill">${esc(etWhen(e.date))}</span>`;
  const R = e.res, fl = R?.flip;
  const pick = (x1, x2) => (fl ? [x2, x1] : [x1, x2]);
  const statsHTML = R && hasSc ? (() => {
    const [sh1, sh2] = pick(R.shots1, R.shots2), [g1, g2] = pick(R.goalie1, R.goalie2), [go1, go2] = pick(R.goals1, R.goals2);
    const goals = (txt, t) => (txt || "").split("\n").map((x) => x.trim()).filter(Boolean).map((x) => `<li><img src="${esc(t.logo)}" alt=""><span>${esc(x)}</span></li>`).join("");
    const gl = goals(go1, a) + goals(go2, h);
    return `<h4 class="gd-h">${e.state === "in" ? "Live game" : "Game summary"}</h4>
      ${R.periods ? `<p class="evd-per">By period: ${esc(fl ? R.periods.replace(/(\d+)–(\d+)/g, "$2–$1") : R.periods)}</p>` : ""}
      ${sh1 || sh2 ? `<div class="evd-stat"><span>${esc(sh1 || "–")}</span><small>Shots</small><span>${esc(sh2 || "–")}</span></div>` : ""}
      ${g1 || g2 ? `<div class="evd-stat"><span>${esc(g1 || "–")}</span><small>Goalies</small><span>${esc(g2 || "–")}</span></div>` : ""}
      ${gl ? `<ul class="evd-goals">${gl}</ul>` : ""}
      ${R.attendance ? `<p class="hint">Attendance: ${esc(R.attendance)}</p>` : ""}
      <p class="hint evd-src">${R.feed ? "Live score from API-SPORTS; game" : "Game"} details from the public <a href="${esc(evRes.src)}" target="_blank" rel="noopener">Wikipedia tournament page</a>. Official numbers on Hockey Canada.</p>`;
  })() : "";
  const grp = /^Group [AB]$/.test(e.round) ? e.round : "";
  const standHTML = grp ? (() => {
    const games = findLeagueEvents(L.key).filter((x) => x.round === grp);
    const tb = {};
    for (const x of games) for (const t of x.teams) tb[t.abbr] ||= { t, gp: 0, w: 0, otw: 0, otl: 0, l: 0, gf: 0, ga: 0, pts: 0 };
    for (const x of games.filter((x) => x.final)) {
      const [p, q] = x.teams, sp = +p.score, sq = +q.score, ot = !!x.ot;
      for (const [me, op, m, o] of [[p, q, sp, sq], [q, p, sq, sp]]) {
        const r = tb[me.abbr]; r.gp++; r.gf += m; r.ga += o;
        if (m > o) { ot ? r.otw++ : r.w++; r.pts += ot ? 2 : 3; } else { ot ? r.otl++ : r.l++; r.pts += ot ? 1 : 0; }
      }
    }
    const rows = Object.values(tb).sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf);
    return `<h4 class="gd-h">${esc(grp)} standings</h4><table class="evd-tbl"><tr><th></th><th>GP</th><th>W</th><th>OTW</th><th>OTL</th><th>L</th><th>GD</th><th>PTS</th></tr>${rows.map((r, i) => `<tr class="${mine.includes(r.t.abbr) ? "mine" : ""} ${i === 3 ? "cut" : ""}"><td><img src="${esc(r.t.logo)}" alt="">${esc(r.t.abbr)}</td><td>${r.gp}</td><td>${r.w}</td><td>${r.otw}</td><td>${r.otl}</td><td>${r.l}</td><td>${r.gf - r.ga > 0 ? "+" : ""}${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`).join("")}</table><p class="hint">Top 4 in each group reach the quarterfinals. 3 points for a regulation win, 2 for an OT/shootout win, 1 for an OT/shootout loss.</p>`;
  })() : "";
  const others = (ab) => { if (!ab) return ""; const list = (findLeagueEvents(L.key) || []).filter((x) => x.id !== e.id && x.teams.some((t) => t.abbr === ab)); return list.length ? `<h4 class="gd-h">${esc(T.teams?.[ab] || ab)}'s games</h4><div class="evd-list">${list.map((x) => { const o = x.teams.find((t) => t.abbr !== ab); return `<button class="evd-row ${x.state}" data-evgame="${esc(x.id)}"><span>${esc(x.state === "post" ? "Played" : etWhen(x.date))}</span><span>${o?.logo ? `<img src="${esc(o.logo)}" alt="">` : ""}vs ${esc(o?.name || "TBD")}</span><small>${esc(x.round)}</small></button>`; }).join("")}</div>` : ""; };
  const city = /Edmonton/.test(e.venue) ? "Edmonton, AB" : /Red Deer/.test(e.venue) ? "Red Deer, AB" : "";
  setTimeout(() => { const md = $("#modal"); if (md) md.dataset.evopen = id; }, 0);
  if (Date.now() - evRes.at > 50e3) loadEvRes();
  openModal(`${T.icon || "🏒"} ${esc(T.short || "Tournament")}`, `
    <div class="evd-head">${team(a)}<div class="evd-mid">${status}<small>${esc(e.round)}</small></div>${team(h)}</div>
    ${statsHTML}
    ${e.state !== "pre" ? `<a class="btn primary wide evd-score" href="${esc(e.scoreLink)}" target="_blank" rel="noopener">${e.state === "in" ? "🔴 Live on TSN — score, clock & watch" : "📊 TSN recap & box score"} ${ic("external-link", "xs")}</a>` : ""}
    <div class="evd-facts"><div><span>🕒</span><b>${esc(etWhen(e.date))}</b><small>${esc(new Date(e.date).toLocaleTimeString("en-US", { timeZone: "America/Regina", hour: "numeric", minute: "2-digit" }))} Alberta time</small></div>
      <div><span>📍</span><b>${esc(e.venue.split(",")[0])}</b><small>${esc(city)}</small></div>
      <div><span>🏆</span><b>${esc(e.round)}</b><small>${esc(T.name || "")}</small></div></div>
    ${watchBlock(e.broadcasts.length ? e.broadcasts : [], e.name, e.state).replace(/href="https:\/\/www\.google\.com\/search\?q=[^"]*"/g, `href="${esc(T.tsn?.watch || T.liveUrl)}"`).replace("Find more ways to watch", "Watch on TSN+").replace("Search for streams and channels", "Stream live on TSN's site or app")}
    ${e.broadcasts.length ? `<p class="hint">In Canada: TSN and RDS (French). In the US: NHL Network.</p>` : ""}
    ${standHTML}
    ${others(mine.find((x) => x === a.abbr || x === h.abbr)) || others(a.abbr)}
    <h4 class="gd-h">More</h4><div class="evd-links">${e.hcId > 0 && T.hcUrl ? `<a href="${esc(T.hcUrl + e.hcId)}" target="_blank" rel="noopener">📋 Official game summary ${ic("external-link", "xs")}</a>` : ""}${(T.links || []).filter(([l]) => !T.tsn || !/TSN/.test(l)).map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ${ic("external-link", "xs")}</a>`).join("")}${T.tsn ? `<a href="${esc(T.tsn.standings)}" target="_blank" rel="noopener">🏆 TSN standings ${ic("external-link", "xs")}</a><a href="${esc(T.tsn.schedule)}" target="_blank" rel="noopener">📅 TSN schedule ${ic("external-link", "xs")}</a><a href="${esc(T.tsn.news)}" target="_blank" rel="noopener">📰 TSN news ${ic("external-link", "xs")}</a>` : ""}</div>`);
}
const findLeagueEvents = (key) => (data.sports || []).find((r) => r.L.key === key)?.events || [];
// Tournament games use the same card as NHL games (flags in place of logos, ET times)
function eventHTML(e, watched) {
  const T = TOURNAMENTS[e.tour] || {};
  const g = { ...e, detail: e.state === "in" ? e.clock || "" : e.detail, note: e.round, link: e.state !== "pre" ? e.scoreLink : "", broadcasts: e.state === "post" ? [] : e.broadcasts, venue: e.state === "pre" ? e.venue.split(",")[0] : "" };
  let html = gameHTML(g, watched)
    .replace(/data-game="[^"]*" data-path="[^"]*"/, `data-evgame="${esc(e.id)}"`)
    .replace('class="game ', 'class="game ev-game ')
    .replace(`<span class="pill">${esc(when(e.date))}</span>`, `<span class="pill">${esc(etWhen(e.date))}</span>`)
    .replace(`${esc(dayLabel(e.date))}`, esc(etDayLabel(e.date)));
  if (e.state === "pre" && !e.broadcasts.length) html = html.replace('<div class="g-meta">', `<div class="g-meta"><a class="watch-chip" href="${esc(T.tsn?.watch || T.liveUrl)}" target="_blank" rel="noopener">${ic("play", "xs")}TSN</a><span>·</span>`);
  return html.replace(">Game " , ">" + (e.state === "in" ? "Live on TSN " : "TSN recap "));
}
const listGameHTML = (g, watched) => (g.list ? eventHTML(g, watched) : cricketHTML(g, watched));
function eventPick(L, events) {
  // your teams' games first; otherwise everything on now, then today's and the next few
  const mine = new Set(L.teams || []);
  const rank = { in: 0, pre: 1, post: 2 };
  let pool = mine.size ? events.filter((e) => e.teams.some((t) => mine.has(t.abbr)) || (!e.teams[0].abbr && e.state !== "post")) : events;
  const live = pool.filter((e) => e.state === "in");
  const last = pool.filter((e) => e.state === "post").slice(-(mine.size ? 2 : 3));
  const next = pool.filter((e) => e.state === "pre").slice(0, mine.size ? 3 : 4);
  return [...live, ...next, ...last.reverse()].sort((a, b) => rank[a.state] - rank[b.state]);
}
function eventLinks(k) {
  const T = TOURNAMENTS[k]; if (!T) return "";
  return `<div class="lg-links">${T.links.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${ic("external-link", "xs")} ${esc(l)}</a>`).join("")}${T.tsn ? `<a href="${esc(T.liveUrl)}" target="_blank" rel="noopener">${ic("trophy", "xs")} TSN scores</a><a href="${esc(T.tsn.standings)}" target="_blank" rel="noopener">${ic("list-ordered", "xs")} TSN standings</a>` : `<a href="https://news.google.com/search?q=${encodeURIComponent(T.news || T.name)}" target="_blank" rel="noopener">${ic("newspaper", "xs")} News</a>`}</div>`;
}
function eventSuggestHTML() {
  const have = new Set(cfg.sports.leagues.map((L) => L.key)), hid = cfg.sports.hideEvents || [];
  const list = Object.entries(TOURNAMENTS).filter(([k, T]) => LEAGUES[k] && !have.has(k) && !hid.includes(k));
  return list.map(([k, T]) => `<div class="ev-suggest"><span class="ev-s-ic">${T.icon}</span><span class="ev-s-t"><b>${esc(T.name)}</b><small>${esc(T.blurb)}</small></span><span class="ev-s-b"><button class="btn primary sm" data-ev-add="${k}">Add</button><button class="btn sm" data-ev-hide="${k}">Not now</button></span></div>`).join("");
}
// Cricket: ESPN lists every match worldwide; keep internationals, major leagues and anything with a team you follow.
const CRICKET_MAJOR = /world cup|champions trophy|indian premier league|caribbean premier|bangladesh premier|lanka premier|big bash|pakistan super league|the hundred|sa20|major league cricket|ilt20|test championship|asia cup/i;
const CRICKET_TEAMS = [["IND", "India"], ["AUS", "Australia"], ["ENG", "England"], ["PAK", "Pakistan"], ["NZ", "New Zealand"], ["SA", "South Africa"], ["SL", "Sri Lanka"], ["BAN", "Bangladesh"], ["AFG", "Afghanistan"], ["WI", "West Indies"], ["IRE", "Ireland"], ["ZIM", "Zimbabwe"], ["CAN", "Canada"], ["USA", "United States"], ["NED", "Netherlands"]];

const gnews = (q) => `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
const SUGGESTED_FEEDS = {
  general: [
    ["NPR", "https://feeds.npr.org/1001/rss.xml"],
    ["BBC News", "https://feeds.bbci.co.uk/news/rss.xml"],
    ["Google News – US", "https://news.google.com/rss?hl=en-US&gl=US&ceid=US:en"],
    ["CBC Top Stories", "https://www.cbc.ca/webfeed/rss/rss-topstories"],
    ["The Guardian – World", "https://www.theguardian.com/world/rss"],
    ["CBS News", "https://www.cbsnews.com/latest/rss/main"],
    ["AP Top News", gnews("site:apnews.com")],
    ["Axios", gnews("site:axios.com")],
    ["The Guardian – US", "https://www.theguardian.com/us-news/rss"],
    ["Global News (Canada)", "https://globalnews.ca/feed/"],
    ["CTV News (Canada)", gnews("site:ctvnews.ca")],
    ["The Globe and Mail", gnews("site:theglobeandmail.com")],
  ],
  sports: [
    ["CBS Sports", "https://www.cbssports.com/rss/headlines/"],
    ["Yahoo Sports", "https://sports.yahoo.com/rss/"],
    ["Google News – Sports", "https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-US&gl=US&ceid=US:en"],
    ["NHL news", gnews("NHL")],
    ["NFL news", gnews("NFL")],
    ["NBA news", gnews("NBA")],
    ["Devils", gnews("New Jersey Devils")],
    ["Maple Leafs", gnews("Toronto Maple Leafs")],
    ["Rangers", gnews("New York Rangers")],
    ["NHL trades & rumors", gnews("NHL trade")],
    ["PWHL news", gnews("PWHL")],
    ["Sportsnet NHL", gnews("site:sportsnet.ca NHL")],
  ],
  ai: [
    ["The Verge – AI", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"],
    ["TechCrunch – AI", "https://techcrunch.com/category/artificial-intelligence/feed/"],
    ["MIT Technology Review", "https://www.technologyreview.com/feed/"],
    ["Ars Technica", "https://feeds.arstechnica.com/arstechnica/index"],
    ["Hacker News – Front page", "https://hnrss.org/frontpage"],
    ["VentureBeat – AI", "https://venturebeat.com/category/ai/feed/"],
    ["Simon Willison", "https://simonwillison.net/atom/everything/"],
    ["Import AI", "https://importai.substack.com/feed"],
    ["Google AI blog", "https://blog.google/technology/ai/rss/"],
    ["Anthropic news", gnews("Anthropic Claude")],
    ["OpenAI news", gnews("OpenAI")],
    ["The Verge", "https://www.theverge.com/rss/index.xml"],
    ["TechCrunch", "https://techcrunch.com/feed/"],
    ["Wired", "https://www.wired.com/feed/rss"],
    ["Engadget", "https://www.engadget.com/rss.xml"],
  ],
  markets: [
    ["CNBC Top News", "https://www.cnbc.com/id/100003114/device/rss/rss.html"],
    ["MarketWatch", "https://feeds.content.dowjones.io/public/rss/mw_topstories"],
    ["Google News – Business", "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en"],
    ["CNBC Markets", "https://www.cnbc.com/id/15839069/device/rss/rss.html"],
    ["Federal Reserve", "https://www.federalreserve.gov/feeds/press_all.xml"],
    ["Bank of Canada", gnews("Bank of Canada interest rate")],
    ["Earnings", gnews("earnings beat estimates")],
    ["Morning Brew", gnews("site:morningbrew.com")],
    ["Bloomberg", gnews("site:bloomberg.com markets")],
    ["Globe and Mail – Business", gnews("site:theglobeandmail.com business")],
  ],
  science: [
    ["ScienceDaily", "https://www.sciencedaily.com/rss/top.xml"],
    ["NASA", "https://www.nasa.gov/news-release/feed/"],
    ["Ars Technica – Science", "https://feeds.arstechnica.com/arstechnica/science"],
    ["Google News – Science", "https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=en-US&gl=US&ceid=US:en"],
  ],
  health: [
    ["STAT News", "https://www.statnews.com/feed/"],
    ["NPR Health", "https://feeds.npr.org/1128/rss.xml"],
    ["Google News – Health", "https://news.google.com/rss/headlines/section/topic/HEALTH?hl=en-US&gl=US&ceid=US:en"],
  ],
  gaming: [
    ["Polygon", "https://www.polygon.com/rss/index.xml"],
    ["IGN", gnews("site:ign.com")],
    ["Kotaku", "https://kotaku.com/rss"],
  ],
  travel: [
    ["The Points Guy", "https://thepointsguy.com/feed/"],
    ["Travel + Leisure", gnews("site:travelandleisure.com")],
    ["Travel news", gnews("travel news airlines")],
  ],
  food: [
    ["Eater", "https://www.eater.com/rss/index.xml"],
    ["Serious Eats", gnews("site:seriouseats.com")],
    ["Bon Appétit", gnews("site:bonappetit.com")],
  ],
  parenting: [
    ["Parents", gnews("site:parents.com")],
    ["Parenting news", gnews("parenting kids news")],
    ["School news", gnews("schools education news")],
  ],
  entertainment: [
    ["Variety", "https://variety.com/feed/"],
    ["Deadline", "https://deadline.com/feed/"],
    ["The Hollywood Reporter", "https://www.hollywoodreporter.com/feed/"],
    ["Rolling Stone", "https://www.rollingstone.com/feed/"],
  ],
  business: [
    ["BBC Business", "https://feeds.bbci.co.uk/news/business/rss.xml"],
    ["CNBC Business", "https://www.cnbc.com/id/10001147/device/rss/rss.html"],
    ["NPR Business", "https://feeds.npr.org/1006/rss.xml"],
    ["Reuters Business", gnews("site:reuters.com business")],
    ["Globe and Mail – Report on Business", gnews("site:theglobeandmail.com business")],
    ["Financial Post", gnews("site:financialpost.com")],
    ["Google News – Business", "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en"],
  ],
  politics: [
    ["NPR Politics", "https://feeds.npr.org/1014/rss.xml"],
    ["Fox News Politics", "https://moxie.foxnews.com/google-publisher/politics.xml"],
    ["Politico", "https://rss.politico.com/politics-news.xml"],
    ["CBC Politics", "https://www.cbc.ca/webfeed/rss/rss-politics"],
    ["The Hill", "https://thehill.com/news/feed/"],
  ],
  realestate: [
    ["CNBC Real Estate", "https://www.cnbc.com/id/10000115/device/rss/rss.html"],
    ["US housing market", gnews("US housing market")],
    ["Canada housing market", gnews("Canada housing market")],
    ["Ontario & GTA real estate", gnews("GTA real estate market")],
    ["Mississauga real estate", gnews("Mississauga real estate")],
    ["New Jersey real estate", gnews("New Jersey housing market")],
    ["Mortgage rates", gnews("mortgage rates")],
    ["TRREB market reports", gnews("TRREB market watch")],
    ["Mississauga condos", gnews("Mississauga condo")],
    ["Bank of Canada rates", gnews("Bank of Canada rate decision")],
  ],
  industry: [
    ["Executive moves – CTO", gnews('"chief technology officer" appointed')],
    ["Executive moves – CIO", gnews('"chief information officer" appointed')],
    ["Executive moves – CPO", gnews('"chief product officer" named')],
    ["CRN", gnews("site:crn.com")],
    ["Channel Futures", gnews("site:channelfutures.com")],
    ["MSSP Alert", gnews("site:msspalert.com")],
    ["Managed services M&A", gnews("managed services acquisition")],
  ],
  local: [],
  leadership: [
    ["CIO Dive", "https://www.ciodive.com/feeds/news/"],
    ["CIO.com", "https://www.cio.com/feed/"],
    ["Google News – Technology", "https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en"],
    ["Google News – Managed services", "https://news.google.com/rss/search?q=%22managed%20services%22&hl=en-US&gl=US&ceid=US:en"],
  ],
};

const RIDE_APPS = [
  { name: "Uber", url: "https://m.uber.com", icon: "🚗" },
  { name: "Lyft", url: "https://ride.lyft.com", icon: "🚕" },
  { name: "Uber Eats", url: "https://www.ubereats.com", icon: "🍔" },
  { name: "DoorDash", url: "https://www.doordash.com", icon: "🥡" },
];
// ---------- App sections: group your app shortcuts (Travel, Entertainment, Shopping…)
const APP_GROUPS = [
  ["travel", "Travel", "car", "#0ea5e9"], ["entertainment", "Entertainment", "clapperboard", "#a855f7"], ["shopping", "Shopping", "shopping-cart", "#f59e0b"],
  ["food", "Food & delivery", "utensils", "#ef4444"], ["money", "Money", "wallet", "#22c27a"], ["work", "Work", "briefcase", "#6366f1"],
  ["health", "Health & fitness", "heart-pulse", "#ec4899"], ["home", "Home", "house", "#14b8a6"], ["other", "Other", "layout-grid", "#64748b"],
];
const APP_CATALOG = {
  travel: [["Waze", "https://waze.com/ul", "🧭"], ["Google Maps", "https://maps.google.com", "🗺️"], ["Uber", "https://m.uber.com", "🚗"], ["Lyft", "https://ride.lyft.com", "🚕"], ["United Airlines", "https://www.united.com", "✈️"], ["Air Canada", "https://www.aircanada.com", "🍁"], ["Expedia", "https://www.expedia.com", "🧳"], ["Airbnb", "https://www.airbnb.com", "🏠"], ["Booking.com", "https://www.booking.com", "🛏️"], ["Marriott Bonvoy", "https://www.marriott.com", "🏨"], ["FlightAware", "https://www.flightaware.com", "🛫"], ["NJ Transit", "https://www.njtransit.com", "🚆"], ["GasBuddy", "https://www.gasbuddy.com", "⛽"], ["E-ZPass NJ", "https://www.ezpassnj.com", "🛣️"]],
  entertainment: [["Netflix", "https://www.netflix.com", "🎬"], ["YouTube", "https://www.youtube.com", "▶️"], ["YouTube TV", "https://tv.youtube.com", "📺"], ["Disney+", "https://www.disneyplus.com", "🏰"], ["Prime Video", "https://www.primevideo.com", "📦"], ["HBO Max", "https://www.hbomax.com", "🎞️"], ["Apple TV", "https://tv.apple.com", "🍎"], ["Peacock", "https://www.peacocktv.com", "🦚"], ["Paramount+", "https://www.paramountplus.com", "⛰️"], ["Spotify", "https://open.spotify.com", "🎧"], ["Ticketmaster", "https://www.ticketmaster.com", "🎟️"], ["ESPN", "https://www.espn.com/watch/", "🏈"], ["TSN", "https://www.tsn.ca/live", "🏒"]],
  shopping: [["Amazon", "https://www.amazon.com", "📦"], ["Walmart", "https://www.walmart.com", "🛒"], ["Costco", "https://www.costco.com", "🏬"], ["Target", "https://www.target.com", "🎯"], ["Best Buy", "https://www.bestbuy.com", "💻"], ["Home Depot", "https://www.homedepot.com", "🔨"], ["eBay", "https://www.ebay.com", "🏷️"], ["Amazon.ca", "https://www.amazon.ca", "🍁"], ["Canadian Tire", "https://www.canadiantire.ca", "🔧"]],
  food: [["Uber Eats", "https://www.ubereats.com", "🍔"], ["DoorDash", "https://www.doordash.com", "🥡"], ["Instacart", "https://www.instacart.com", "🥕"], ["Grubhub", "https://www.grubhub.com", "🍕"], ["OpenTable", "https://www.opentable.com", "🍽️"], ["Starbucks", "https://www.starbucks.com", "☕"]],
  money: [["PayPal", "https://www.paypal.com", "💳"], ["Venmo", "https://venmo.com", "💸"], ["Chase", "https://www.chase.com", "🏦"], ["American Express", "https://www.americanexpress.com", "💳"], ["Fidelity", "https://www.fidelity.com", "📈"], ["Wealthsimple", "https://www.wealthsimple.com", "🍁"]],
  work: [["Executive Search", "https://dean-executive-search.netlify.app", "💼"], ["LinkedIn", "https://www.linkedin.com", "💼"], ["Gmail", "https://mail.google.com", "✉️"], ["Outlook", "https://outlook.office.com", "📧"], ["Google Calendar", "https://calendar.google.com", "📅"], ["Google Drive", "https://drive.google.com", "📁"], ["Zoom", "https://zoom.us", "🎥"], ["Microsoft Teams", "https://teams.microsoft.com", "👥"], ["Slack", "https://app.slack.com", "💬"], ["Netlify", "https://app.netlify.com", "🌐"], ["GitHub", "https://github.com", "🐙"]],
  health: [["Strava", "https://www.strava.com", "🏃"], ["Peloton", "https://www.onepeloton.com", "🚴"], ["MyFitnessPal", "https://www.myfitnesspal.com", "🥗"], ["CVS", "https://www.cvs.com", "💊"], ["Zocdoc", "https://www.zocdoc.com", "🩺"]],
  home: [["Ring", "https://ring.com", "🔔"], ["Google Home", "https://home.google.com", "🏡"], ["Alexa", "https://alexa.amazon.com", "🔵"], ["Zillow", "https://www.zillow.com", "🏘️"], ["Realtor.ca", "https://www.realtor.ca", "🍁"]],
};
const APP_HOST_GROUP = (() => { const m = {}; for (const [g, list] of Object.entries(APP_CATALOG)) for (const [, u] of list) { try { m[new URL(u).hostname.replace(/^(www|m|app|open|ride)\./, "")] = g; } catch {} } return m; })();
function appGroup(a) {
  if (a.group && APP_GROUPS.some(([g]) => g === a.group)) return a.group;
  try { return APP_HOST_GROUP[new URL(a.url).hostname.replace(/^(www|m|app|open|ride)\./, "")] || "other"; } catch { return "other"; }
}
const appGroupMeta = (g) => APP_GROUPS.find(([k]) => k === g) || APP_GROUPS.at(-1);
function appsByGroup(apps = cfg.apps || []) {
  return APP_GROUPS.map(([g, name, icon, color]) => ({ g, name, icon, color, apps: apps.filter((a) => appGroup(a) === g) })).filter((x) => x.apps.length);
}
const appTile = (a) => `<a class="app-tile" data-aa="${esc(a.name.toLowerCase())}" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}<span>${esc(a.name)}</span></a>`;
const feedsFrom = (cat, n) => SUGGESTED_FEEDS[cat].slice(0, n).map(([name, url]) => ({ name, url, on: true }));

const DEFAULTS = {
  version: 13,
  realestate: { country: "CA", areas: { CA: ["Ontario", "GTA", "Mississauga", "Brampton", "Oakville", "Hamilton", "Ottawa", "Kitchener-Waterloo"], US: ["New Jersey", "Monmouth County"] }, area: { CA: "", US: "" } },
  name: "Dean",
  theme: "dark",
  units: "F",
  textSize: "standard",
  showApps: false,
  apps: [
    { name: "Executive Search", url: "https://dean-executive-search.netlify.app", icon: "💼" },
    { name: "United Airlines", url: "https://www.united.com", icon: "✈️" },
    ...RIDE_APPS,
  ],
  sections: [
    { id: "brief", on: true, w: 8 },
    { id: "calendar", on: true, w: 4 },
    { id: "sports", on: true, w: 8 },
    { id: "weather", on: true, w: 4 },
    { id: "news", on: true, w: 12 },
    { id: "markets", on: true, w: 12 },
    { id: "nearby", on: true, w: 12 },
  ],
  sports: {
    mode: "mine",
    leagues: [
      { key: "nhl", teams: ["NJ", "TOR", "NYR"], showAll: false },
      { key: "nfl", teams: ["NYG", "NYJ"], showAll: false },
      { key: "nba", teams: ["NY", "TOR"], showAll: false },
      { key: "mlb", teams: ["NYY", "TOR"], showAll: false },
      { key: "mls", teams: ["TOR", "NY"], showAll: false },
      { key: "pga", teams: [], showAll: true },
      { key: "cricket", teams: [], showAll: true },
    ],
  },
  news: {
    perCategory: 24,
    categories: [
      { id: "general", name: "Top News", on: true, feeds: feedsFrom("general", 3) },
      { id: "sports", name: "Sports", on: true, feeds: feedsFrom("sports", 3) },
      { id: "ai", name: "AI & Tech", on: true, feeds: feedsFrom("ai", 4) },
      { id: "markets", name: "Market Watch", on: true, feeds: feedsFrom("markets", 3) },
      { id: "entertainment", name: "Entertainment", on: true, feeds: feedsFrom("entertainment", 3) },
      { id: "politics", name: "Politics", on: true, feeds: feedsFrom("politics", 5) },
      { id: "business", name: "Business", on: true, feeds: feedsFrom("business", 5) },
      { id: "realestate", name: "Real Estate", on: true, feeds: feedsFrom("realestate", 5) },
      { id: "science", name: "Science", on: false, feeds: feedsFrom("science", 3) },
      { id: "health", name: "Health", on: false, feeds: feedsFrom("health", 3) },
      { id: "gaming", name: "Gaming", on: false, feeds: feedsFrom("gaming", 3) },
      { id: "travel", name: "Travel", on: false, feeds: feedsFrom("travel", 3) },
      { id: "food", name: "Food", on: false, feeds: feedsFrom("food", 3) },
      { id: "parenting", name: "Parenting", on: false, feeds: feedsFrom("parenting", 3) },
      { id: "industry", name: "Industry & Moves", on: true, feeds: feedsFrom("industry", 5) },
      { id: "local", name: "Local", on: true, feeds: feedsFrom("local", 5) },
      { id: "leadership", name: "Tech Leadership", on: true, feeds: feedsFrom("leadership", 3) },
    ],
  },
  weather: {
    cities: [
      { name: "Manalapan, NJ", lat: 40.2806, lon: -74.3446 },
      { name: "New York, NY", lat: 40.7128, lon: -74.006 },
      { name: "Mississauga, ON", lat: 43.589, lon: -79.6441 },
    ],
  },
  calendars: [],
  saved: [],
  collapsed: {},
  alerts: { gameStart: true, finals: true, pregame: false, weather: true, rainToday: false, movePct: 3, prices: [], eventMins: 10, quiet: { on: false, from: 22, to: 7 }, mute: [] },
  ticker: {
    on: false,
    symbols: ["^GSPC", "^DJI", "^IXIC", "^RUT", "^VIX", "^GSPTSE", "^TNX", "BTC-USD", "GC=F", "CL=F", "CAD=X", "NVDA", "MSFT", "AAPL"],
  },
  markets: {
    view: "tiles",
    converter: true,
    realestate: true,
    groups: [
      { name: "Indices", symbols: ["^GSPC", "^DJI", "^IXIC", "^RUT", "^VIX", "^GSPTSE"] },
      { name: "Watchlist", symbols: ["NVDA", "MSFT", "AAPL", "GOOGL", "AMZN", "META", "AVGO", "TSLA", "CSCO", "ORCL"] },
      { name: "Rates, FX, Crypto & Commodities", symbols: ["^TNX", "CAD=X", "BTC-USD", "ETH-USD", "GC=F", "CL=F"] },
    ],
  },
};

const SECTION_META = {
  brief: { title: "Your brief", icon: "sparkles" },
  calendar: { title: "Calendar", icon: "calendar-days" },
  sports: { title: "Sports", icon: "trophy" },
  news: { title: "News", icon: "newspaper" },
  weather: { title: "Weather", icon: "cloud-sun" },
  markets: { title: "Markets", icon: "trending-up" },
  nearby: { title: "Nearby", icon: "compass" },
};

const FRIENDLY = {
  "^GSPC": "S&P 500", "^DJI": "Dow", "^IXIC": "Nasdaq", "^RUT": "Russell 2000", "^VIX": "VIX",
  "^GSPTSE": "TSX", "^TNX": "10Y Yield", "BTC-USD": "Bitcoin", "ETH-USD": "Ether", "GC=F": "Gold",
  "CL=F": "Crude Oil", "CAD=X": "USD/CAD", "SI=F": "Silver", "NG=F": "Nat Gas", "EURUSD=X": "EUR/USD",
  "^FTSE": "FTSE 100", "^N225": "Nikkei", "^STOXX50E": "Euro Stoxx 50",
};

// ============================================================ state
const PROFILES_KEY = "dailyhq.profiles";
const ACTIVE_KEY = "dailyhq.activeProfile";
let profileId = (() => { try { return localStorage.getItem(ACTIVE_KEY) || "main"; } catch { return "main"; } })();
const pkey = (k, id = profileId) => (id === "main" ? k : `${k}:${id}`);
const KEY_BASE = "dailyhq.config.v1";
const KEY = pkey(KEY_BASE);
const VISIT_KEY = pkey("dailyhq.lastVisit");
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
const clone = (o) => JSON.parse(JSON.stringify(o));

// Generic starting point for a new person (no teams, cities or apps yet)
function freshDefaults(name = "") {
  const d = clone(DEFAULTS);
  d.name = name;
  d.apps = [];
  d.weather.cities = [];
  d.sports.leagues = [{ key: "nhl", teams: [], showAll: true }, { key: "nfl", teams: [], showAll: true }, { key: "nba", teams: [], showAll: true }];
  d.sports.mode = "0";
  for (const c of d.news.categories) {
    if (c.id === "local") c.feeds = [];
    if (c.id === "industry" || c.id === "leadership") c.on = false;
  }
  d.realestate = { country: "US", areas: { CA: ["Ontario", "GTA", "Ottawa", "Hamilton"], US: [] }, area: { CA: "", US: "" } };
  d.markets.realestate = false;
  // New people start with Top News, Sports, Tech, Business and Local; the rest come from the interests they pick
  for (const c of d.news.categories) c.on = ["general", "sports", "ai", "markets", "local"].includes(c.id);
  d.extras = { onThisDay: true, holidays: true, events: true, radius: 25 };
  d.commute = { on: false, mode: "drive", arrive: "09:00", days: [1, 2, 3, 4, 5] };
  d.needsSetup = true;
  return d;
}
function migrate(c) {
  const d = clone(DEFAULTS);
  for (const k of Object.keys(d)) if (c[k] === undefined) c[k] = d[k];
  c.sports.mode ??= "mine";
  c.markets.view ??= "tiles";
  if ((c.version || 1) < 2) {
    // v2 added Politics and Real Estate tabs
    const at = Math.max(0, c.news.categories.findIndex((x) => x.id === "leadership"));
    for (const id of ["realestate", "politics"])
      if (!c.news.categories.some((x) => x.id === id)) c.news.categories.splice(at, 0, d.news.categories.find((x) => x.id === id));
    c.version = 2;
  }
  if (c.version < 3) {
    // v3: apps live under More; replace feeds that block cloud servers
    c.showApps = false;
    const swap = {
      "https://www.espn.com/espn/rss/news": ["Google News – Sports", "https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-US&gl=US&ceid=US:en"],
      "https://finance.yahoo.com/news/rssindex": ["Google News – Business", "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-US&gl=US&ceid=US:en"],
      "https://feeds.hbr.org/harvardbusiness": ["Google News – Technology", "https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=en-US&gl=US&ceid=US:en"],
    };
    for (const cat of c.news.categories) for (const f of cat.feeds) if (swap[f.url]) [f.name, f.url] = swap[f.url];
    c.version = 3;
  }
  if (c.version < 4) {
    c.ticker.on = false; // v4: no scrolling ticker by default (can be turned back on in Customize)
    c.version = 4;
  }
  if (c.version < 5) {
    // v5: brief + calendar sections, Industry & Local tabs, alerts, saved headlines, converter
    for (const [id, w] of [["calendar", 4], ["brief", 8]]) if (!c.sections.some((x) => x.id === id)) c.sections.unshift({ id, on: true, w });
    const d = clone(DEFAULTS);
    const at = Math.max(0, c.news.categories.findIndex((x) => x.id === "leadership"));
    for (const id of ["local", "industry"]) if (!c.news.categories.some((x) => x.id === id)) c.news.categories.splice(at, 0, d.news.categories.find((x) => x.id === id));
    c.markets.converter ??= true;
    c.version = 5;
  }
  if (c.version < 6) {
    // v6: ride and food delivery shortcuts (only for the original profile; others choose their own)
    if (profileId === "main") for (const a of RIDE_APPS) if (!c.apps.some((x) => x.url === a.url)) c.apps.push({ ...a });
    c.version = 6;
  }
  if (c.version < 7) { c.markets.realestate ??= true; c.version = 7; }
  if (c.version < 8) {
    // v8: real estate areas (from the earlier region/city picks)
    const o = c.realestate || {}, d = clone(DEFAULTS.realestate);
    const areasFrom = (x, fb) => (x?.region ? [x.region, x.city].filter(Boolean) : fb);
    c.realestate = { country: o.country || d.country, areas: { CA: areasFrom(o.CA, d.areas.CA), US: areasFrom(o.US, d.areas.US) }, area: { CA: "", US: "" } };
    c.version = 8;
  }
  if (c.version < 9) {
    // v9: Canada/Ontario first — add the Ontario areas that now carry local board data
    const r = c.realestate || (c.realestate = clone(DEFAULTS.realestate));
    r.areas ||= { CA: [], US: [] };
    const ca = (r.areas.CA ||= []);
    if (!ca.includes("Ontario")) ca.unshift("Ontario");
    ["GTA", "Mississauga", "Brampton", "Oakville", "Hamilton", "Ottawa", "Kitchener-Waterloo"].forEach((a) => { if (!ca.includes(a)) ca.push(a); });
    c.version = 9;
  }
  if (c.version < 10) {
    // v10: more sports — MLB, MLS, PGA Tour golf and cricket (original profile only)
    if (profileId === "main") {
      const have = new Set(c.sports.leagues.map((l) => l.key));
      [["mlb", ["NYY", "TOR"]], ["mls", ["TOR", "NY"]], ["pga", []], ["cricket", []]].forEach(([key, teams]) => { if (!have.has(key)) c.sports.leagues.push({ key, teams, showAll: !teams.length }); });
    }
    c.version = 10;
  }
  if (c.version < 11) {
    // v11: optional interest tabs (off until turned on), brief extras, commute, betting lines
    for (const dc of DEFAULTS.news.categories) if (!c.news.categories.some((x) => x.id === dc.id)) c.news.categories.push({ ...clone(dc), on: false });
    c.version = 11;
  }
  if (c.version < 12) {
    // v12: Nearby (restaurants & things to do) as a Home section, right after Weather
    if (!c.sections.some((x) => x.id === "nearby")) {
      const at = c.sections.findIndex((x) => x.id === "weather");
      c.sections.splice(at >= 0 ? at + 1 : c.sections.length, 0, { id: "nearby", on: true, w: 12 });
    }
    c.version = 12;
  }
  if (c.homeStyle === "cards") c.homeStyle = "widgets";
  c.extras = { onThisDay: true, holidays: true, events: true, radius: 25, ...(c.extras || {}) };
  c.commute ??= { on: false, mode: "drive", arrive: "09:00", days: [1, 2, 3, 4, 5] };
  c.calendars ??= []; c.saved ??= []; c.collapsed ??= {};
  c.alerts = { ...clone(DEFAULTS.alerts), ...(c.alerts || {}) };
  if (c.version < 13) {
    // v13: Politics and Business sections under News, both on, right after Top News
    const C = c.news.categories;
    for (const id of ["politics", "business"]) {
      let cat = C.find((x) => x.id === id);
      if (cat) { cat.on = true; C.splice(C.indexOf(cat), 1); }
      else cat = d.news.categories.find((x) => x.id === id);
      if (!cat.feeds?.length) cat.feeds = d.news.categories.find((x) => x.id === id).feeds;
      const top = C.findIndex((x) => x.id === "general");
      C.splice(id === "politics" ? top + 1 : C.findIndex((x) => x.id === "politics") + 1, 0, cat);
    }
    c.version = 13;
  }
  return c;
}
function loadCfg() {
  try {
    const s = JSON.parse(store.get(KEY));
    if (s && s.version >= 1) return migrate(s);
  } catch {}
  if (window.DHQ_PREVIEW) { const d = clone(DEFAULTS); d.calendars = [{ name: "Sample", url: "https://example.com/sample.ics" }]; return d; }
  // First visit on a device: start fresh with a short setup guide (or restore with a sync code)
  return freshDefaults();
}
let cfg = loadCfg();
function save() {
  if (cfg.sync?.code) cfg.sync.updatedAt = Date.now();
  store.set(KEY, JSON.stringify(cfg));
  queueSyncPush();
}

// ---------- profiles (several people on one device, fully separate)
function listProfiles() {
  try { const p = JSON.parse(store.get(PROFILES_KEY)); if (Array.isArray(p) && p.length) return p; } catch {}
  return [{ id: "main", name: cfg.name || "Me" }];
}
function saveProfiles(list) { store.set(PROFILES_KEY, JSON.stringify(list)); }
function switchProfile(id) { store.set(ACTIVE_KEY, id); location.reload(); }
function addProfile(name) {
  const list = listProfiles();
  if (!list.some((p) => p.id === "main")) list.unshift({ id: "main", name: cfg.name || "Me" });
  const id = uid();
  list.push({ id, name });
  saveProfiles(list);
  store.set(pkey(KEY_BASE, id), JSON.stringify(freshDefaults(name)));
  switchProfile(id);
}
function removeProfile(id) {
  if (id === "main") return;
  saveProfiles(listProfiles().filter((p) => p.id !== id));
  for (const k of [KEY_BASE, "dailyhq.snapshot.v1", "dailyhq.lastVisit", "dailyhq.alertsSeen", "dailyhq.alertLog"]) try { localStorage.removeItem(pkey(k, id)); } catch {}
  if (profileId === id) switchProfile("main");
}
function renameProfileEntry() {
  const list = listProfiles();
  const me = list.find((p) => p.id === profileId);
  if (me && cfg.name && me.name !== cfg.name) { me.name = cfg.name; saveProfiles(list); }
}

// ---------- cross-device sync (private sync code -> Netlify Blobs)
const CODE_ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => CODE_ALPHA[b % CODE_ALPHA.length]).join("");
const fmtCode = (c) => c.replace(/(.{4})(?=.)/g, "$1-");
const cleanCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
let syncTimer;
function queueSyncPush() {
  if (!cfg.sync?.code) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncPush, 1500);
}
async function syncPush() {
  if (!cfg.sync?.code) return;
  try {
    await fetch("/api/sync", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: cfg.sync.code, data: cfg, updatedAt: cfg.sync.updatedAt || Date.now() }) });
  } catch {}
}
async function syncPull(code = cfg.sync?.code, force = false) {
  if (!code) return false;
  const r = await fetch(`/api/sync?code=${encodeURIComponent(code)}`);
  if (r.status === 404) { if (force) throw new Error("No settings found for that code"); return false; }
  if (!r.ok) throw new Error("Sync is unavailable right now");
  const remote = await r.json();
  if (!remote?.data) return false;
  if (!force && (remote.updatedAt || 0) <= (cfg.sync?.updatedAt || 0)) return false;
  cfg = migrate({ ...remote.data, sync: { code, updatedAt: remote.updatedAt } });
  delete cfg.needsSetup;
  store.set(KEY, JSON.stringify(cfg));
  return true;
}
function afterConfigReplaced() {
  applyTheme(); tickClock(); buildShell(); renderApps(); refreshFromCache(); refresh();
}

const prevVisit = Number(store.get(VISIT_KEY)) || Date.now() - 6 * 3600e3;
const markVisit = () => store.set(VISIT_KEY, String(Date.now()));
addEventListener("pagehide", markVisit);
document.addEventListener("visibilitychange", () => document.hidden && markVisit());

const data = { sports: [], news: {}, weather: [], quotes: {}, updated: {}, extras: {}, commute: null };
let newsSource = {};
const CACHE_KEY = pkey("dailyhq.snapshot.v1");
function saveSnapshot() {
  clearTimeout(saveSnapshot.t);
  saveSnapshot.t = setTimeout(() => {
    const news = {};
    for (const [k, v] of Object.entries(data.news))
      news[k] = { items: v.items.slice(0, 40).map((i) => ({ ...i, desc: (i.desc || "").slice(0, 160) })), errors: [], empty: v.empty };
    store.set(CACHE_KEY, JSON.stringify({ t: Date.now(), units: cfg.units, sports: data.sports, weather: data.weather, quotes: data.quotes, news }));
  }, 1500);
}
function loadSnapshot() {
  try {
    const c = JSON.parse(store.get(CACHE_KEY));
    if (!c) return false;
    data.sports = c.sports || [];
    data.weather = c.units === cfg.units ? c.weather || [] : [];
    data.quotes = c.quotes || {};
    data.news = c.news || {};
    data.snapshotAt = c.t;
    return true;
  } catch { return false; }
}
let activeNews = null;
let newsLimit = {};
let newsFilter = "";
let anyLive = false;

// ============================================================ utils
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
// Icons follow Family Watch's style: colourful emoji for things and places; thin line glyphs only for controls (close, arrows, add…)
const EMOJI = {
  "list-checks": "📝", "square-check": "✅", "circle-check": "✅", "cloud-rain": "🌧️", "shopping-cart": "🛒", car: "🚗", clapperboard: "🎬", wallet: "💰",
  "heart-pulse": "💪", package: "📦", house: "🏠", trophy: "🏆", "cloud-sun": "⛅", newspaper: "📰", "trending-up": "📈", "trending-down": "📉",
  "layout-grid": "🧩", settings: "⚙️", calendar: "📅", "calendar-days": "📅", "calendar-plus": "🗓️", tv: "📺", "triangle-alert": "⚠️", "map-pin": "📍",
  wind: "💨", droplets: "💧", umbrella: "☂️", sunrise: "🌅", sunset: "🌇", list: "📋", bell: "🔔", "bell-ring": "🔔", "bell-off": "🔕", bookmark: "🔖",
  "bookmark-check": "🔖", plane: "✈️", users: "👥", "user-plus": "🙋", clock: "🕒", "list-ordered": "🏅", sparkles: "✨", briefcase: "💼", video: "🎥",
  play: "▶️", mail: "✉️", smartphone: "📱", "building-2": "🏢", flag: "🚩", calculator: "🧮", thermometer: "🌡️", gauge: "⏱️", zap: "⚡", sun: "☀️",
  cloud: "☁️", map: "🗺️", leaf: "🍃", snowflake: "❄️", star: "⭐", compass: "🧭", utensils: "🍽️", coffee: "☕", wine: "🍷", ticket: "🎟️", trees: "🌳",
  phone: "📞", globe: "🌐", baby: "👶", moon: "🌙", info: "ℹ️",
};
// emoji drawn inside an SVG box, so it scales exactly like the line icons it replaces
const emo = (ch, cls = "") => `<svg class="ic emo ${cls}" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="12.5" text-anchor="middle" dominant-baseline="central" font-size="21">${ch}</text></svg>`;
const ic = (name, cls = "") => EMOJI[name] ? emo(EMOJI[name], cls) : `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const wxSrc = (n) => (window.WX_INLINE && window.WX_INLINE[n]) || `/wx/${n}.svg`;
const hostName = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
// The publisher's own site for a news item (Google News links point at Google, so use the item's source site)
const pubHost = (i) => { const h = (i.site || "").replace(/^www\./, "") || hostName(i.link); return /news\.google\.com$/.test(h) ? "" : h; };
// Brand mark for a website (Google's favicon service); removes itself if there isn't one
const favi = (host, cls = "fav", sz = 64) => host ? `<img class="${cls}" src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=${sz}" alt="" loading="lazy" onload="if(this.naturalWidth<=16)this.remove()" onerror="this.remove()">` : "";
// Company / asset logos for market symbols
const TICKER_DOMAIN = {
  AAPL: "apple.com", MSFT: "microsoft.com", NVDA: "nvidia.com", GOOGL: "google.com", GOOG: "google.com", AMZN: "amazon.com", META: "meta.com", TSLA: "tesla.com",
  AVGO: "broadcom.com", CSCO: "cisco.com", ORCL: "oracle.com", AMD: "amd.com", INTC: "intel.com", IBM: "ibm.com", CRM: "salesforce.com", ADBE: "adobe.com",
  NFLX: "netflix.com", DIS: "disney.com", PYPL: "paypal.com", V: "visa.com", MA: "mastercard.com", JPM: "jpmorganchase.com", BAC: "bankofamerica.com",
  WFC: "wellsfargo.com", GS: "goldmansachs.com", MS: "morganstanley.com", C: "citigroup.com", KO: "coca-cola.com", PEP: "pepsico.com", WMT: "walmart.com",
  COST: "costco.com", HD: "homedepot.com", MCD: "mcdonalds.com", SBUX: "starbucks.com", NKE: "nike.com", BA: "boeing.com", GE: "ge.com", F: "ford.com",
  GM: "gm.com", T: "att.com", VZ: "verizon.com", TMUS: "t-mobile.com", XOM: "exxonmobil.com", CVX: "chevron.com", PFE: "pfizer.com", JNJ: "jnj.com",
  UNH: "unitedhealthgroup.com", LLY: "lilly.com", MRK: "merck.com", ABBV: "abbvie.com", UBER: "uber.com", ABNB: "airbnb.com", SHOP: "shopify.com",
  PLTR: "palantir.com", SNOW: "snowflake.com", NOW: "servicenow.com", QCOM: "qualcomm.com", TXN: "ti.com", MU: "micron.com", ARM: "arm.com",
  TSM: "tsmc.com", ASML: "asml.com", SAP: "sap.com", DELL: "dell.com", HPQ: "hp.com", HPE: "hpe.com", ACN: "accenture.com", ANET: "arista.com",
  "RY.TO": "rbc.com", "TD.TO": "td.com", "BNS.TO": "scotiabank.com", "BMO.TO": "bmo.com", "SHOP.TO": "shopify.com", "ENB.TO": "enbridge.com", "CNR.TO": "cn.ca",
  "BTC-USD": "bitcoin.org", "ETH-USD": "ethereum.org", "SOL-USD": "solana.com", "DOGE-USD": "dogecoin.com", SPY: "ssga.com", QQQ: "invesco.com", VOO: "vanguard.com",
};
const TICKER_FLAG = { "^GSPC": "🇺🇸", "^DJI": "🇺🇸", "^IXIC": "🇺🇸", "^RUT": "🇺🇸", "^VIX": "🇺🇸", "^TNX": "🇺🇸", "^GSPTSE": "🇨🇦", "^FTSE": "🇬🇧", "^N225": "🇯🇵", "^STOXX50E": "🇪🇺", "CAD=X": "🇨🇦", "EURUSD=X": "🇪🇺", "GC=F": "🥇", "SI=F": "🥈", "CL=F": "🛢️", "NG=F": "🔥" };
function tickerLogo(sym) {
  if (TICKER_DOMAIN[sym]) return `<span class="tk-logo">${favi(TICKER_DOMAIN[sym], "", 128)}<em>${esc(sym.replace(/[-.].*/, "").slice(0, 2))}</em></span>`;
  if (TICKER_FLAG[sym]) return `<span class="tk-logo tk-flag">${TICKER_FLAG[sym]}</span>`;
  return "";
}
// League logos come from ESPN's own scoreboard data (light + dark versions), remembered between visits
let leagueLogos = {};
try { leagueLogos = JSON.parse(localStorage.getItem("dailyhq.leagueLogos") || "{}"); } catch {}
function captureLeague(path, logos) {
  if (!logos?.length) return;
  const pick = (rel) => logos.find((l) => (l.rel || []).includes(rel))?.href;
  const entry = { light: pick("default") || logos[0].href, dark: pick("dark") || pick("default") || logos[0].href };
  if (JSON.stringify(leagueLogos[path]) !== JSON.stringify(entry)) {
    leagueLogos[path] = entry;
    try { localStorage.setItem("dailyhq.leagueLogos", JSON.stringify(leagueLogos)); } catch {}
  }
}
// Official logos before ESPN's scoreboard has told us (ESPN's own CDN)
const LEAGUE_LOGO_DEFAULT = {
  nfl: "https://a.espncdn.com/i/teamlogos/leagues/500/nfl.png", nba: "https://a.espncdn.com/i/teamlogos/leagues/500/nba.png",
  nhl: "https://a.espncdn.com/i/teamlogos/leagues/500/nhl.png", mlb: "https://a.espncdn.com/i/teamlogos/leagues/500/mlb.png",
  wnba: "https://a.espncdn.com/i/teamlogos/leagues/500/wnba.png", mls: "https://a.espncdn.com/i/leaguelogos/soccer/500/19.png",
  epl: "https://a.espncdn.com/i/leaguelogos/soccer/500/23.png", ucl: "https://a.espncdn.com/i/leaguelogos/soccer/500/2.png",
  laliga: "https://a.espncdn.com/i/leaguelogos/soccer/500/15.png", seriea: "https://a.espncdn.com/i/leaguelogos/soccer/500/12.png",
  bundesliga: "https://a.espncdn.com/i/leaguelogos/soccer/500/10.png", ligue1: "https://a.espncdn.com/i/leaguelogos/soccer/500/9.png",
};
function leagueBadge(key, cls = "lg-logo") {
  const m = LEAGUES[key];
  const lg = leagueLogos[m.path] || (LEAGUE_LOGO_DEFAULT[key] && { light: LEAGUE_LOGO_DEFAULT[key], dark: LEAGUE_LOGO_DEFAULT[key] });
  if (!lg) return `<span class="${cls} lg-emoji">${m.icon}</span>`;
  const dark = document.documentElement.dataset.theme !== "light";
  return `<img class="${cls}" src="${esc(dark ? lg.dark : lg.light)}" alt="${esc(m.name)}" loading="lazy" onerror="this.outerHTML='<span class=&quot;${cls} lg-emoji&quot;>${m.icon}</span>'">`;
}
const hashStr = (str) => { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

async function api(url, asText = false) {
  const r = await fetch(url);
  if (!r.ok) {
    let msg = "";
    try { msg = asText ? await r.text() : (await r.json()).error || ""; } catch {}
    // Never show a raw web page or a long technical message to the person
    if (!msg || msg.length > 140 || /<[a-z!/]/i.test(msg)) msg = r.status === 404 ? "not found" : r.status === 429 ? "busy — try again shortly" : r.status >= 500 ? "temporarily unavailable" : "couldn't load";
    throw new Error(msg);
  }
  return asText ? r.text() : r.json();
}

function toast(msg) {
  const t = $("#toast");
  t.classList.remove("alert-toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2200);
}

// ---------- confirm before anything that can't be undone, and Undo for small removals
function askConfirm({ title, body = "", ok = "Delete", danger = true }) {
  return new Promise((resolve) => {
    let el = $("#confirmDlg");
    if (!el) { el = document.createElement("div"); el.id = "confirmDlg"; el.className = "confirm-wrap"; document.body.append(el); }
    el.innerHTML = `<div class="confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="cfT" aria-describedby="cfB">
      <div class="confirm-ic ${danger ? "danger" : ""}">${ic(danger ? "trash-2" : "triangle-alert")}</div>
      <b id="cfT">${esc(title)}</b>${body ? `<p id="cfB">${body}</p>` : ""}
      <div class="confirm-btns"><button class="btn" data-cf="0">Cancel</button><button class="btn ${danger ? "danger-solid" : "primary"}" data-cf="1">${esc(ok)}</button></div></div>`;
    el.hidden = false;
    const done = (v) => { el.hidden = true; el.onclick = null; document.removeEventListener("keydown", key, true); resolve(v); };
    const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); done(false); } else if (e.key === "Enter") { e.preventDefault(); done(true); } };
    el.onclick = (e) => { e.stopPropagation(); const b = e.target.closest("[data-cf]"); if (b) done(b.dataset.cf === "1"); else if (e.target === el) done(false); };
    document.addEventListener("keydown", key, true);
    setTimeout(() => el.querySelector('[data-cf="0"]')?.focus(), 0);
  });
}
function undoToast(msg, undo) {
  const t = $("#toast");
  t.innerHTML = `<span>${esc(msg)}</span><button class="toast-undo">Undo</button>`;
  t.hidden = false;
  t.querySelector(".toast-undo").onclick = (e) => { e.stopPropagation(); t.hidden = true; undo(); toast("Restored"); };
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 6000);
}

const ymd = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
const sameDay = (a, b) => a.toDateString() === b.toDateString();

function when(iso) {
  const d = new Date(iso);
  const t = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (sameDay(d, new Date())) return `Today ${t}`;
  if (sameDay(d, addDays(1))) return `Tomorrow ${t}`;
  if (sameDay(d, addDays(-1))) return `Yesterday`;
  return `${d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })} ${t}`;
}

function dayLabel(iso) {
  const d = new Date(iso);
  if (sameDay(d, new Date())) return "Today";
  if (sameDay(d, addDays(-1))) return "Yesterday";
  return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
}

function ago(ts) {
  if (!ts) return "";
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

const fmtNum = (n, d = 2) =>
  n == null || isNaN(n) ? "—" : Number(n).toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d });
const priceDigits = (p) => (p == null ? 2 : Math.abs(p) >= 1000 ? 2 : Math.abs(p) < 10 ? 3 : 2);
const label = (sym) => FRIENDLY[sym] || sym;
const cls = (n) => (n == null ? "" : n >= 0 ? "up" : "down");
const sign = (n) => (n > 0 ? "+" : "");

function nyNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value])
  );
  return { day: parts.weekday, mins: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
}
function marketOpen() {
  const { day, mins } = nyNow();
  return !["Sat", "Sun"].includes(day) && mins >= 570 && mins < 960;
}

// ============================================================ shell
function applyTheme() {
  const t = cfg.theme === "auto" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : cfg.theme;
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === "light" ? "#e9edf4" : "#070a11";
  document.documentElement.dataset.text = cfg.textSize || "standard";
}

function tickClock() {
  const now = new Date();
  const h = now.getHours();
  const part = h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  $("#greet").textContent = cfg.name ? `${part}, ${cfg.name}` : part;
  const narrow = matchMedia("(max-width: 430px)").matches;
  $("#date").textContent = now.toLocaleDateString([], narrow ? { weekday: "short", month: "short", day: "numeric" } : { weekday: "long", month: "long", day: "numeric" }) +
    " · " + now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function buildShell() {
  const grid = $("#grid");
  const on = cfg.sections.filter((s) => s.on);
  grid.innerHTML = on
    .map((s) => {
      const m = SECTION_META[s.id];
      const col = !!cfg.collapsed?.[s.id];
      return `<section class="card w-${s.w || 12} ${col ? "collapsed" : ""}" id="sec-${s.id}" data-sec="${s.id}">
        <div class="card-head">
          <button class="mini-btn back-home" data-back-home aria-label="Back to Home">${ic("chevron-left")} Home</button>
          <button class="sec-toggle" data-sec-toggle="${s.id}" aria-expanded="${!col}" title="Collapse / expand">${ic("chevron-down", "chev")}<h2><span class="ico">${ic(m.icon)}</span><span class="h2t">${m.title}<small class="sec-sum" id="${s.id}-sum"></small></span></h2></button><span class="sub" id="${s.id}-sub"></span>
          <span class="spacer"></span>
          <span id="${s.id}-extra"></span>
          ${s.id === "nearby" ? "" : `<button class="mini-btn" data-config="${s.id}" title="Customize ${m.title}">Edit</button>`}
          <button class="mini-btn" data-reload="${s.id}" title="Refresh" aria-label="Refresh">${ic("refresh-cw")}</button>
        </div>
        <div class="card-body" id="${s.id}-body">${skeleton(4)}</div>
      </section>`;
    })
    .join("") || `<div class="card w-12"><div class="empty">All sections are hidden. <br><button class="btn" data-config="general">Customize</button></div></div>`;

  $("#jump").innerHTML = `<button class="jump-btn" data-collapse-all="1" title="Collapse all sections">${ic("chevron-down", "rot")} Collapse all</button><button class="jump-btn" data-collapse-all="0" title="Expand all sections">${ic("chevron-down")} Expand all</button>` + on.map((s) => `<a href="#sec-${s.id}" data-sec="${s.id}">${ic(SECTION_META[s.id].icon)} ${SECTION_META[s.id].title}</a>`).join("");
  $("#ticker").hidden = !cfg.ticker.on;
}

const skeleton = (n) => Array.from({ length: n }, (_, i) => `<div class="skeleton" style="width:${90 - i * 12}%"></div>`).join("");
const emptyState = (msg, tab) => `<div class="empty">${msg}<br><button class="btn sm" data-config="${tab}">Set it up</button></div>`;
const sectionOn = (id) => cfg.sections.some((s) => s.id === id && s.on);
const hm = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
function stamp(id, stale = false) {
  data.updated[id] = Date.now();
  const el = $(`#${id}-sub`);
  if (el) el.innerHTML = stale ? `<span class="stale" title="Some sources didn't respond — showing the last data received">Partly delayed · ${hm(Date.now())}</span>` : `Updated ${hm(Date.now())}`;
  saveSnapshot();
  renderBrief();
  queueToday();
  queueSummaries();
  if (["sports", "markets", "weather"].includes(id)) checkAlerts(id);
  const bs = $("#brief-sub"); if (bs) bs.textContent = new Date().toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}
function stampSnapshot() {
  if (!data.snapshotAt) return;
  for (const id of ["sports", "weather", "news", "markets", "calendar"]) {
    const el = $(`#${id}-sub`);
    if (el && !data.updated[id]) el.textContent = `Last saved ${hm(data.snapshotAt)} · refreshing…`;
  }
}

// ============================================================ sports
// Scores come straight from ESPN in the browser (ESPN blocks many cloud servers); the server proxy is the backup.
const ESPN = "https://site.api.espn.com/apis/site/v2/sports/";
const espnScore = (s) => (s && typeof s === "object" ? s.displayValue ?? s.value : s);
function trimEvents(d) {
  return (d?.events || []).map((e) => {
    const c = e.competitions?.[0] || {};
    const st = e.status || c.status || {};
    const nets = new Set();
    for (const b of c.broadcasts || []) for (const n of b.names || []) nets.add(n);
    for (const g of c.geoBroadcasts || []) if (g?.media?.shortName) nets.add(g.media.shortName);
    return {
      id: e.id, date: e.date, name: e.shortName || e.name,
      state: st.type?.state, detail: st.type?.shortDetail || st.type?.detail || "", completed: !!st.type?.completed,
      venue: c.venue?.fullName, note: c.notes?.[0]?.headline, broadcasts: [...nets],
      odds: c.odds?.[0]?.details ? { details: c.odds[0].details, ou: c.odds[0].overUnder ?? null } : null,
      link: e.links?.find((l) => (l.rel || []).includes("summary"))?.href || e.links?.[0]?.href,
      teams: (c.competitors || []).map((t) => ({
        abbr: t.team?.abbreviation, name: t.team?.shortDisplayName || t.team?.displayName, full: t.team?.displayName, loc: t.team?.location, logo: t.team?.logo,
        score: espnScore(t.score), homeAway: t.homeAway, winner: !!t.winner, record: t.records?.[0]?.summary,
      })),
    };
  });
}
async function espnJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}
let espnMode = null; // remembers which request format ESPN accepted: "range" | "days" | "proxy"
async function fetchScoreboard(path, dates) {
  const tries = {
    range: async () => { const d = await espnJSON(`${ESPN}${path}/scoreboard?dates=${dates}`); captureLeague(path, d.leagues?.[0]?.logos); return trimEvents(d); },
    days: async () => {
      // one request per day (yesterday-3 … +6), merged
      const days = [...Array(10)].map((_, i) => ymd(addDays(i - 3)));
      const res = await Promise.allSettled(days.map((d) => espnJSON(`${ESPN}${path}/scoreboard?dates=${d}`)));
      const ok = res.filter((r) => r.status === "fulfilled");
      if (!ok.length) throw new Error("no days");
      captureLeague(path, ok[0].value.leagues?.[0]?.logos);
      const seen = new Set();
      return ok.flatMap((r) => trimEvents(r.value)).filter((e) => !seen.has(e.id) && seen.add(e.id));
    },
    proxy: async () => { const d = await api(`/api/sports?path=${path}&dates=${dates}`); captureLeague(path, d.leagueLogos); return d.events; },
  };
  const order = espnMode ? [espnMode, ...Object.keys(tries).filter((k) => k !== espnMode)] : Object.keys(tries);
  let lastErr;
  for (const k of order) {
    try {
      const ev = await tries[k]();
      espnMode = k;
      return ev;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error("Scores unavailable");
}
async function fetchRaw(path) {
  try { return await espnJSON(`${ESPN}${path}${path.startsWith("golf/") ? "/scoreboard" : ""}`); }
  catch { return api(`/api/sports?path=${path}&kind=raw`); }
}
const golfCal = {};
const toPar = (v) => (v == null || v === "" ? "–" : String(v));
async function fetchGolf(path) {
  const d = await fetchRaw(path);
  captureLeague(path, d.leagues?.[0]?.logos);
  golfCal[path] = (d.leagues?.[0]?.calendar || []).filter((c) => c && c.startDate).map((c) => ({ name: c.label, start: c.startDate, end: c.endDate }));
  return (d.events || []).map((e) => {
    const c = e.competitions?.[0] || {};
    const st = c.status || e.status || {};
    const nets = new Set();
    for (const b of c.broadcasts || []) for (const n of b.names || []) nets.add(n);
    const round = st.period || 1;
    const comps = (c.competitors || []).slice().sort((a, b) => (a.order || 999) - (b.order || 999));
    const leaders = comps.slice(0, 60).map((p, i) => {
      const sc = p.score?.displayValue ?? p.score;
      const ls = (p.linescores || []).find((l) => l.period === round);
      return { name: p.athlete?.displayName || p.athlete?.shortName, flag: p.athlete?.flag?.href, score: sc, today: ls?.displayValue, order: p.order || i + 1 };
    });
    leaders.forEach((l, i) => {
      const tied = leaders.filter((x) => x.score === l.score);
      const first = leaders.findIndex((x) => x.score === l.score);
      l.pos = `${tied.length > 1 ? "T" : ""}${first + 1}`;
    });
    return {
      id: e.id, date: e.date, endDate: e.endDate, name: e.name, golf: true, teams: [],
      state: st.type?.state, detail: st.type?.shortDetail || st.type?.detail || "", completed: !!st.type?.completed,
      broadcasts: [...nets], leaders, field: comps.length,
      link: e.links?.find((l) => (l.rel || []).includes("summary"))?.href || e.links?.[0]?.href || `https://www.espn.com/golf/leaderboard`,
    };
  });
}
async function fetchCricket(L) {
  const d = await fetchRaw("cricket/scorepanel");
  const mine = new Set(L.teams || []);
  const out = [];
  for (const blk of d.scores || []) {
    const lg = blk.leagues?.[0] || {};
    for (const e of blk.events || []) {
      const c = e.competitions?.[0] || {};
      const st = c.status || e.status || {};
      const teams = (c.competitors || []).map((t) => ({
        abbr: t.team?.abbreviation, name: t.team?.displayName || t.team?.shortDisplayName, logo: t.team?.logo,
        score: t.score || "", homeAway: t.homeAway, winner: t.winner === true || t.winner === "true",
      }));
      const intl = c.class && c.class.internationalClassId && c.class.internationalClassId !== "0";
      if (!(intl || CRICKET_MAJOR.test(lg.name || "") || teams.some((t) => mine.has(t.abbr)))) continue;
      const nets = new Set();
      for (const b of c.broadcasts || []) for (const n of b.names || []) nets.add(n);
      out.push({
        id: e.id, date: e.date, name: e.shortName || e.name, cricket: true, series: lg.name,
        state: st.type?.state, detail: st.type?.state === "post" ? "Result" : st.type?.shortDetail || st.type?.detail || "",
        completed: st.type?.state === "post", note: [lg.name, c.description].filter(Boolean).join(" · "), summary: st.type?.state === "pre" ? "" : st.summary || c.notes?.[0]?.text || "",
        venue: c.venue?.fullName, broadcasts: [...nets], teams,
        link: e.links?.find((l) => (l.rel || []).includes("summary"))?.href || e.links?.[0]?.href,
      });
    }
  }
  return out;
}
async function fetchTeams(path) {
  if (path.startsWith("event/")) {
    const T = TOURNAMENTS[path.slice(6)];
    return Object.entries(T?.teams || {}).map(([abbr, name]) => ({ id: abbr, abbr, name, short: name, logo: T.flags?.[abbr] ? `https://flagcdn.com/w80/${T.flags[abbr]}.png` : "" })).sort((a, b) => a.name.localeCompare(b.name));
  }
  if (path === "cricket/scorepanel") {
    const seen = new Map(CRICKET_TEAMS.map(([abbr, name]) => [abbr, { id: abbr, abbr, name, short: name }]));
    for (const r of data.sports || []) for (const e of r.events || []) if (e.cricket) for (const t of e.teams) if (t.abbr && !seen.has(t.abbr)) seen.set(t.abbr, { id: t.abbr, abbr: t.abbr, name: t.name, short: t.name, logo: t.logo });
    return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  try {
    const d = await espnJSON(`${ESPN}${path}/teams`);
    return (d?.sports?.[0]?.leagues?.[0]?.teams || []).map((x) => x.team).filter(Boolean)
      .map((t) => ({ id: t.id, abbr: t.abbreviation, name: t.displayName, short: t.shortDisplayName, logo: t.logos?.[0]?.href }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch {
    return (await api(`/api/sports?path=${path}&kind=teams`)).teams;
  }
}
async function loadSports() {
  const body = $("#sports-body");
  if (!body) return;
  const leagues = cfg.sports.leagues.filter((L) => LEAGUES[L.key]);
  if (!leagues.length) { body.innerHTML = emptyState("No leagues selected yet.", "sports"); return; }
  const range = `${ymd(addDays(-7))}-${ymd(addDays(7))}`;
  const prev = Object.fromEntries((data.sports || []).map((r) => [r.L.key, r]));
  data.sports = await Promise.all(
    leagues.map(async (L) => {
      try {
        const m = LEAGUES[L.key];
        const events = m.kind === "golf" ? await fetchGolf(m.path) : m.kind === "cricket" ? await fetchCricket(L) : m.kind === "event" ? fetchEvent(m) : await fetchScoreboard(m.path, range);
        return { L, events };
      } catch (e) {
        const p = prev[L.key];
        return p?.events ? { L, events: p.events, stale: true } : { L, error: e.message };
      }
    })
  );
  for (const r of data.sports) if (LEAGUES[r.L.key]?.kind === "event") r.events = fetchEvent(LEAGUES[r.L.key]); // pick up results that arrived meanwhile
  anyLive = data.sports.some((r) => r.events?.some((e) => e.state === "in" || (voiceOn(e.id) && e.state === "pre" && new Date(e.date) - Date.now() < 15 * 60e3)));
  renderSports();
  voiceCheck();
  renderCalendar();
  stamp("sports", data.sports.some((r) => r.stale || r.error));
  updateGlance();
}

function pickGames(L, events) {
  const evs = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  const watched = L.teams || [];
  let out = [];
  for (const ab of watched) {
    const mine = evs.filter((e) => e.teams.some((t) => t.abbr === ab));
    const live = mine.filter((e) => e.state === "in");
    const last = mine.filter((e) => e.state === "post").at(-1);
    const next = mine.find((e) => e.state === "pre");
    out.push(...live);
    if (!live.length && last) out.push(last);
    if (next && !L.compact) out.push(next);
  }
  if (L.showAll || !watched.length) {
    out.push(...evs.filter((e) => e.state === "in" || sameDay(new Date(e.date), new Date())));
  }
  const seen = new Set();
  out = out.filter((e) => e && !seen.has(e.id) && seen.add(e.id));
  const rank = { in: 0, post: 1, pre: 2 };
  return out.sort((a, b) => rank[a.state] - rank[b.state] || (a.state === "post" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date)));
}

// ============================================================ voice alerts, switched on per game
// Spoken while Daily HQ is open: start, every score, end of each period, final. The phone stays awake during a voiced game.
cfg.voiceGames = cfg.voiceGames || {};
const voiceOn = (id) => !!cfg.voiceGames?.[id];
function voiceBtn(e, big) {
  if (!e || e.golf || e.cricket || e.list || e.state === "post" || !("speechSynthesis" in window)) return "";
  const on = voiceOn(e.id);
  return big ? `<button class="btn ${on ? "primary" : ""} gv-big" data-gvoice="${esc(e.id)}">${ic(on ? "volume-2" : "volume-x", "xs")} Voice alerts ${on ? "on" : "off"}</button>`
    : `<button class="g-voice ${on ? "on" : ""}" data-gvoice="${esc(e.id)}" aria-pressed="${on}" aria-label="Voice alerts ${on ? "on" : "off"} for this game" title="Voice alerts">${ic(on ? "volume-2" : "volume-x", "xs")}</button>`;
}
const findGame = (id) => { for (const r of data.sports || []) for (const e of r.events || []) if (e.id === id) return { e, L: r.L }; return null; };
const sides = (e) => { const a = e.teams.find((t) => t.homeAway === "away") || e.teams[0], h = e.teams.find((t) => t.homeAway === "home") || e.teams[1]; return [a, h]; };
const scoreLine = (e) => { const [a, h] = sides(e); const sa = +a.score || 0, sh = +h.score || 0; return sa === sh ? `tied at ${sa}` : sa > sh ? `${a.name} ${sa}, ${h.name} ${sh}` : `${h.name} ${sh}, ${a.name} ${sa}`; };
// ESPN's "12:03 - 2nd" → "12:03 left in the 2nd"
const spokenClock = (d) => { const m = (d || "").match(/^(\d+:\d+)\s*-\s*(.+)$/); return m ? `${m[1].replace(/^0(?=\d)/, "")} left in the ${m[2]}` : (d || ""); };
let voiceUnlocked = false;
function unlockVoice() {
  if (voiceUnlocked || !("speechSynthesis" in window)) return;
  try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); voiceUnlocked = true; } catch {}
  if (voicePending) { const t = voicePending; voicePending = ""; setTimeout(() => say(t), 300); }
}
["pointerdown", "touchend", "keydown"].forEach((ev) => document.addEventListener(ev, unlockVoice, { capture: true, passive: true }));
let voicePending = "";
function say(text) {
  toast(`🔊 ${text}`);
  // iPhone won't speak until the screen has been tapped since the app opened; hold the latest call until then
  if (!voiceUnlocked && /iP(hone|ad|od)/.test(navigator.userAgent)) { voicePending = text; return; }
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.02; u.lang = "en-US";
    speechSynthesis.speak(u);
  } catch {}
}
const voiceSnap = {};
function voiceCheck() {
  const ids = Object.keys(cfg.voiceGames || {});
  if (!ids.length) return voiceWake(false);
  let keepAwake = false, changed = false;
  for (const id of ids) {
    const f = findGame(id);
    if (!f) { if (Date.now() - (cfg.voiceGames[id].at || 0) > 2 * 86400e3) { delete cfg.voiceGames[id]; changed = true; } continue; }
    const { e } = f, [a, h] = sides(e);
    const snap = { state: e.state, sa: +a.score || 0, sh: +h.score || 0, detail: e.detail };
    const p = voiceSnap[id] || cfg.voiceGames[id].s || null;
    voiceSnap[id] = snap;
    if (JSON.stringify(cfg.voiceGames[id].s) !== JSON.stringify(snap)) { cfg.voiceGames[id].s = snap; changed = true; }
    if (e.state === "in" || (e.state === "pre" && new Date(e.date) - Date.now() < 20 * 60e3)) keepAwake = true;
    if (!p) continue; // first look: just remember where things stand
    if (p.state === "pre" && e.state === "in") say(`${a.name} at ${h.name} is under way${e.broadcasts?.length ? `, on ${e.broadcasts[0]}` : ""}.`);
    if (e.state !== "pre") {
      const da = snap.sa - p.sa, dh = snap.sh - p.sh;
      const line = `${scoreLine(e)[0].toUpperCase()}${scoreLine(e).slice(1)}${e.state === "in" ? `, ${spokenClock(e.detail)}` : ""}.`;
      const big = /nba|wnba|basketball|football|nfl/i.test(f.L.key);
      if (da < 0 || dh < 0) say(`Score change: ${da < 0 && dh < 0 ? "both scores" : `${(da < 0 ? a : h).name} score`} taken back after review. ${line}`);
      else if (da > 0 && dh > 0) say(`Both teams scored. ${line}`);
      else if (da > 0 || dh > 0) {
        const who = da > 0 ? a : h, pts = Math.max(da, dh);
        say(`${who.name} score${pts > 1 && big ? ` ${pts}` : ""}! ${line}`);
      } else if (e.state === "in" && p.detail !== e.detail && /^(end|half|halftime|intermission|ot)/i.test(e.detail)) say(`${e.detail}. ${scoreLine(e)[0].toUpperCase()}${scoreLine(e).slice(1)}.`);
    }
    if (p.state === "in" && e.state === "post") {
      const w = snap.sa === snap.sh ? null : snap.sa > snap.sh ? a : h;
      say(`Final${/OT|SO/.test(e.detail) ? ` in ${/SO/.test(e.detail) ? "a shootout" : "overtime"}` : ""}: ${w ? `${w.name} win, ` : ""}${scoreLine(e)}.`);
      delete cfg.voiceGames[id]; changed = true;
    }
  }
  if (changed) { save(); if (!Object.keys(cfg.voiceGames).length || ids.some((x) => !cfg.voiceGames[x])) renderSports(); }
  voiceWake(keepAwake);
  if (keepAwake && !voiceUnlocked && !voiceCheck.nagged) { voiceCheck.nagged = true; toast("🔊 Tap the screen once so voice alerts can speak"); }
}
// keep the screen on while a voiced game is live, so the phone doesn't sleep and go quiet
let wakeLock = null;
async function voiceWake(on) {
  try {
    if (on && !wakeLock && navigator.wakeLock && !document.hidden) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch {}
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && Object.keys(cfg.voiceGames || {}).length) voiceCheck(); });
// Voiced games get their own fast check from the live game feed (fresher than the scoreboard)
async function voicePoll() {
  if (document.hidden) return;
  const ids = Object.keys(cfg.voiceGames || {});
  let any = false;
  for (const id of ids) {
    const f = findGame(id);
    if (!f || f.e.state === "post" || (f.e.state === "pre" && new Date(f.e.date) - Date.now() > 20 * 60e3)) continue;
    const path = LEAGUES[f.L.key]?.path; if (!path) continue;
    try {
      const d = await espnOrProxy(`${ESPN}${path}/summary?event=${id}`, `/api/sports?path=${path}&kind=summary&event=${id}`);
      const c = d.header?.competitions?.[0]; if (!c) continue;
      const st = c.status?.type || {};
      if (st.state) f.e.state = st.state;
      f.e.detail = st.shortDetail || st.detail || f.e.detail;
      for (const t of f.e.teams) { const m = (c.competitors || []).find((x) => x.team?.abbreviation === t.abbr || x.homeAway === t.homeAway); if (m && m.score != null) t.score = espnScore(m.score); }
      any = true;
    } catch {}
  }
  if (any) { voiceCheck(); if (document.body.dataset.view === "sports") renderSports(); }
}
setInterval(voicePoll, 20000);
function toggleVoice(id) {
  const f = findGame(id);
  if (!f) return toast("Voice alerts work for games on your scoreboard");
  const [a, h] = sides(f.e);
  if (voiceOn(id)) { delete cfg.voiceGames[id]; save(); try { speechSynthesis.cancel(); } catch {} say(`Voice alerts off for ${a.name} at ${h.name}.`); }
  else {
    cfg.voiceGames[id] = { at: Date.now(), name: `${a.name} at ${h.name}`, s: { state: f.e.state, sa: +a.score || 0, sh: +h.score || 0, detail: f.e.detail } };
    save();
    // speaking now (from the tap) also unlocks speech on iPhone
    say(f.e.state === "in" ? `Voice alerts on. ${a.name} at ${h.name}, ${scoreLine(f.e)}, ${spokenClock(f.e.detail)}.` : `Voice alerts on for ${a.name} at ${h.name}. I'll call it when it starts.`);
    voiceSnap[id] = cfg.voiceGames[id].s;
  }
  voiceCheck(); renderSports();
  const vb = $("#modal:not([hidden]) [data-gvoice]"); if (vb) vb.outerHTML = voiceBtn(f.e, true);
}
// ---------- Where to watch: turn TV/streaming network names into links that open the right app
const WATCH_APPS = [
  [/^(ESPN\+?|ESPN2|ESPNU|ESPNEWS|ESPN Deportes|ABC|SECN\+?|SEC Network|ACCN|ACC Network|ACCNX|LHN)$/i, "ESPN", "https://www.espn.com/watch/"],
  [/^(FOX|FS1|FS2|BTN|Big Ten Network|FOX Deportes|Fox Sports)$/i, "FOX Sports", "https://www.foxsports.com/live"],
  [/^(Fox One)$/i, "Fox One", "https://www.foxone.com/"],
  [/^(CBS|Paramount\+|CBS Sports App)$/i, "Paramount+", "https://www.paramountplus.com/live-tv/"],
  [/^(CBSSN|CBS Sports Network|CBS Sports HQ)$/i, "CBS Sports", "https://www.cbssports.com/watch/"],
  [/^(NBC|Peacock|USA Net|USA Network|NBCSN|NBC Sports|Telemundo|Universo)$/i, "Peacock", "https://www.peacocktv.com/sports"],
  [/^(TNT|TBS|truTV|Max|HBO Max|TNT Sports)$/i, "HBO Max", "https://www.hbomax.com/sports"],
  [/^(Prime Video|Amazon Prime Video|Prime|Amazon)$/i, "Prime Video", "https://www.primevideo.com/"],
  [/^(Apple TV\+?|Apple TV|MLS Season Pass|MLS Season Pass on Apple TV)$/i, "Apple TV", "https://tv.apple.com/"],
  [/^(Netflix)$/i, "Netflix", "https://www.netflix.com/"],
  [/^(YouTube|YouTube TV)$/i, "YouTube", "https://www.youtube.com/"],
  [/^(NFL Net|NFL Network|NFL\+|NFL Sunday Ticket)$/i, "NFL+", "https://www.nfl.com/plus/"],
  [/^(NBA TV|NBA League Pass)$/i, "NBA App", "https://www.nba.com/watch"],
  [/^(NHL Network|NHL Net|NHL\.TV|ESPN\+\/Hulu)$/i, "NHL", "https://www.nhl.com/info/how-to-watch"],
  [/^(MLB Network|MLB Net|MLB\.TV|MLB\.tv)$/i, "MLB.TV", "https://www.mlb.com/tv"],
  [/^(TSN\d?|TSN\+|CTV|CTV2|TSN Direct)$/i, "TSN", "https://www.tsn.ca/live"],
  [/^(SN|SN1|SN360|SNE|SNO|SNP|SNW|SN NOW|Sportsnet.*|Citytv|CITY|Sportsnet\+)$/i, "Sportsnet+", "https://watch.sportsnet.ca/"],
  [/^(TVA Sports\d?|TVAS\d?)$/i, "TVA Sports", "https://www.tvasports.ca/"],
  [/^(RDS\d?|RDS Info)$/i, "RDS", "https://www.rds.ca/"],
  [/^(DAZN)$/i, "DAZN", "https://www.dazn.com/"],
  [/^(MSG|MSG\+|MSGSN|MSG2|MSG Sportsnet|Gotham|Gotham Sports|YES|YES Network)$/i, "Gotham Sports", "https://www.gothamsports.com/"],
  [/^(NESN|NESN\+|NESN 360)$/i, "NESN 360", "https://nesn.com/360/"],
  [/^(FanDuel SN.*|FDSN.*|Bally Sports.*|BSN.*)$/i, "FanDuel Sports Network", "https://www.fanduelsportsnetwork.com/"],
  [/^(Victory\+|Victory)$/i, "Victory+", "https://www.victoryplus.com/"],
  [/^(Monumental Sports Network|MNMT)$/i, "Monumental+", "https://www.monumentalsportsnetwork.com/"],
  [/^(NBC Sports .+|NBCS.+)$/i, "NBC Sports app", "https://www.nbcsports.com/watch"],
];
function watchLinks(nets) {
  const out = [], seen = new Set();
  for (const raw of nets || []) {
    for (const n of String(raw).split(/\s*[,/]\s*(?=[A-Z])/)) {
      const name = n.trim(); if (!name) continue;
      const hit = WATCH_APPS.find(([re]) => re.test(name));
      const app = hit ? hit[1] : name, key = app.toLowerCase();
      if (seen.has(key)) continue; seen.add(key);
      out.push({ net: name, app, url: hit ? hit[2] : "" });
    }
  }
  return out;
}
const watchSearch = (title) => `https://www.google.com/search?q=${encodeURIComponent(`where to watch ${title} live`)}`;
// small tappable chips for a game card
function watchChips(nets, max = 4) {
  return watchLinks(nets).slice(0, max).map((w) => w.url
    ? `<a class="watch-chip" href="${esc(w.url)}" target="_blank" rel="noopener" title="Watch on ${esc(w.app)}">${ic("play", "xs")}${esc(w.net)}</a>`
    : `<span class="watch-chip off">${esc(w.net)}</span>`).join("");
}
// full "Where to watch" block for the game detail sheet
function watchBlock(nets, title, state) {
  if (state === "post") return "";
  const list = watchLinks(nets);
  const rows = list.map((w) => w.url
    ? `<a class="watch-row" href="${esc(w.url)}" target="_blank" rel="noopener"><span class="watch-ic">${ic("play")}</span><span><b>${esc(w.app)}</b>${w.app !== w.net ? `<small>on ${esc(w.net)}</small>` : ""}</span>${ic("external-link", "xs")}</a>`
    : `<a class="watch-row" href="${esc(watchSearch(`${w.net} ${title}`))}" target="_blank" rel="noopener"><span class="watch-ic">${ic("tv")}</span><span><b>${esc(w.net)}</b><small>TV channel · find a stream</small></span>${ic("external-link", "xs")}</a>`).join("");
  return `<h4 class="gd-h">${state === "in" ? "Watch live now" : "Where to watch"}</h4><div class="watch-list">${rows || `<p class="hint">No TV or streaming listed yet.</p>`}<a class="watch-row find" href="${esc(watchSearch(title))}" target="_blank" rel="noopener"><span class="watch-ic">${ic("search")}</span><span><b>Find more ways to watch</b><small>Search for streams and channels</small></span>${ic("external-link", "xs")}</a></div><p class="hint watch-note">Opens the app if it's on your phone. Some need a subscription or TV provider sign-in.</p>`;
}

function gameHTML(e, watched) {
  const teams = [...e.teams].sort((a, b) => (a.homeAway === "away" ? 0 : 1) - (b.homeAway === "away" ? 0 : 1));
  const pill =
    e.state === "in" ? `<span class="pill live">LIVE</span> ${esc(e.detail)}`
    : e.state === "post" ? `<span class="pill final">${esc(e.detail || "Final")}</span> ${esc(dayLabel(e.date))}`
    : `<span class="pill">${esc(when(e.date))}</span>`;
  const showScore = e.state !== "pre";
  const rows = teams
    .map((t) => {
      const lose = e.state === "post" && teams.some((o) => o.winner) && !t.winner;
      return `<div class="g-team ${lose ? "lose" : ""} ${watched.includes(t.abbr) ? "mine" : ""}">
        ${t.logo ? `<img src="${esc(t.logo)}" alt="" loading="lazy">` : "<span></span>"}
        <span class="nm">${esc(t.name)}${t.record ? `<small>${esc(t.record)}</small>` : ""}</span>
        <span class="sc">${showScore ? esc(t.score ?? "") : ""}</span>
      </div>`;
    })
    .join("");
  const meta = [];
  if (e.broadcasts?.length) meta.push(e.state === "post" ? `<span class="tv">${ic("tv")}${esc(e.broadcasts.slice(0, 4).join(", "))}</span>` : `<span class="watch-chips">${e.state === "in" ? `<b class="watch-live">Watch:</b>` : ""}${watchChips(e.broadcasts)}</span>`);
  if (e.state === "pre" && e.venue) meta.push(esc(e.venue));
  if (e.state === "pre" && e.odds && cfg.sports.odds !== false) meta.push(`<span class="odds" title="Betting line">${esc(e.odds.details)}${e.odds.ou != null ? ` · O/U ${esc(e.odds.ou)}` : ""}</span>`);
  if (e.note) meta.push(esc(e.note));
  if (e.link) meta.push(`<a href="${esc(e.link)}" target="_blank" rel="noopener">Game ${ic("external-link", "xs")}</a>`);
  return `<div class="game ${e.state === "in" ? "is-live" : e.state === "post" ? "is-final" : ""}" data-game="${esc(e.id)}" data-path="${esc(gameHTML.path || "")}" role="button" tabindex="0" title="Tap for game details"><div class="g-status">${pill}${voiceBtn(e)}</div>${rows}${meta.length ? `<div class="g-meta">${meta.join("<span>·</span>")}</div>` : ""}</div>`;
}

function golfHTML(e) {
  const k = `golf-${e.id}`;
  const full = !!cfg.sports.golfFull?.[e.id];
  const rows = e.leaders.slice(0, full ? 60 : 10);
  const pill = e.state === "in" ? `<span class="pill live">LIVE</span> ${esc(e.detail)}` : e.state === "post" ? `<span class="pill final">Final</span>` : `<span class="pill">${esc(new Date(e.date).toLocaleDateString([], { month: "short", day: "numeric" }))} – ${esc(new Date(e.endDate || e.date).toLocaleDateString([], { month: "short", day: "numeric" }))}</span>`;
  return `<div class="golf" data-k="${k}"><div class="golf-h"><b>${esc(e.name)}</b><div class="g-status">${pill}</div></div>
    ${rows.length ? `<div class="golf-lb"><div class="golf-r head"><span>Pos</span><span>Player</span><span>Total</span><span>Rd</span></div>${rows
      .map((p) => `<div class="golf-r ${p.order === 1 ? "lead" : ""}"><span class="pos">${esc(p.pos)}</span><span class="pl">${p.flag ? `<img src="${esc(p.flag)}" alt="" loading="lazy">` : ""}${esc(p.name || "")}</span><span class="tp ${String(p.score).startsWith("-") ? "up" : ""}">${esc(toPar(p.score))}</span><span class="rd">${esc(toPar(p.today))}</span></div>`)
      .join("")}</div>` : `<div class="empty">Tee times not posted yet.</div>`}
    <div class="g-meta">${e.leaders.length > 10 ? `<button class="linkish" data-golf-full="${esc(e.id)}">${full ? "Top 10 only" : `Show all ${Math.min(e.leaders.length, 60)}`}</button><span>·</span>` : ""}${e.broadcasts.length ? `<span class="tv">${ic("tv")}${esc(e.broadcasts.slice(0, 3).join(", "))}</span><span>·</span>` : ""}<a href="${esc(e.link)}" target="_blank" rel="noopener">Full leaderboard ${ic("external-link", "xs")}</a></div></div>`;
}
function cricketHTML(e, watched) {
  const pill = e.state === "in" ? `<span class="pill live">LIVE</span> ${/^live$/i.test(e.detail) ? "" : esc(e.detail)}` : e.state === "post" ? `<span class="pill final">Result</span> ${esc(dayLabel(e.date))}` : `<span class="pill">${esc(when(e.date))}</span>`;
  const rows = e.teams.map((t) => `<div class="g-team ${e.state === "post" && e.teams.some((o) => o.winner) && !t.winner ? "lose" : ""} ${watched.includes(t.abbr) ? "mine" : ""}">
      ${t.logo ? `<img src="${esc(t.logo)}" alt="" loading="lazy">` : "<span></span>"}<span class="nm">${esc(t.name)}</span><span class="sc ck">${e.state !== "pre" ? esc(t.score) : ""}</span></div>`).join("");
  const meta = [];
  if (e.summary) meta.push(`<b>${esc(e.summary)}</b>`);
  if (e.note) meta.push(esc(e.note));
  if (e.broadcasts?.length) meta.push(`<span class="tv">${ic("tv")}${esc(e.broadcasts.slice(0, 3).join(", "))}</span>`);
  if (e.link) meta.push(`<a href="${esc(e.link)}" target="_blank" rel="noopener">Scorecard ${ic("external-link", "xs")}</a>`);
  return `<div class="game cricket ${e.state === "in" ? "is-live" : e.state === "post" ? "is-final" : ""}"><div class="g-status">${pill}</div>${rows}<div class="g-meta">${meta.join("<span>·</span>")}</div></div>`;
}
const SP_VIEWS = [["scores", "Scores", "trophy"], ["sched", "Schedule", "calendar"], ["table", "Standings", "list-ordered"], ["news", "News", "newspaper"]];
const SP_MODES = [["mine", "My teams"], ["-1", "Yesterday"], ["0", "Today"], ["1", "Tomorrow"]];
const isMine = (L, e) => (L.teams || []).some((ab) => e.teams.some((t) => t.abbr === ab));
const matchup = (e) => {
  const away = e.teams.find((t) => t.homeAway === "away"), home = e.teams.find((t) => t.homeAway === "home");
  return away && home ? `${away.name} @ ${home.name}` : e.name;
};

function renderSports() {
  const body = $("#sports-body");
  if (!body) return;
  if (!data.sports.length) return;
  let mode = cfg.sports.mode || "mine";
  const view = cfg.sports.view || "scores";
  const seg = `<div class="sp-bar sp-views"><div class="seg" role="tablist">${SP_VIEWS.map(([v, l, i]) => `<button data-spview="${v}" class="${view === v ? "on" : ""}">${ic(i)} ${l}</button>`).join("")}</div></div>` +
    (view === "scores" ? `<div class="sp-bar"><div class="seg" role="tablist">${SP_MODES.map(([v, l]) => `<button data-spmode="${v}" class="${mode === v ? "on" : ""}">${l}</button>`).join("")}</div></div>` : "");
  ensureTeamNames();
  // One row of icons (like the ESPN / theScore apps): All · your leagues · your favourite teams
  const sel = sportsSel();
  const rail = sportsRail(sel);
  if (sel.type === "lg") { cfg.sports.lgPage = sel.key; return renderLeaguePage(body, rail); }
  if (sel.type === "tm") { cfg.sports.hub = `${sel.key}|${sel.ab}`; cfg.sports.newsLeague = sel.key; return renderTeamHub(body, rail); }
  const hubBar = rail;
  const segNoDays = "";
  const byBar = "";
  const byst = { mode: "league" };
  const onlyLeague = "";

  const upnext = "";
  const tiles = data.sports
    .map(({ L, events, error, stale }) => {
      const meta = LEAGUES[L.key];
      if (onlyLeague && L.key !== onlyLeague) return "";
      if (!meta) return "";
      let inner;
      if (error) inner = `<div class="err">Couldn't load ${meta.name} right now — will retry.</div>`;
      else if (meta.kind === "golf") inner = events.length ? events.map(golfHTML).join("") : `<div class="empty">No ${meta.name} event this week.</div>`;
      else if (meta.kind === "event") {
        const games = mode === "mine" ? eventPick(L, events) : events.filter((e) => sameDay(new Date(e.date), addDays(+mode)) || (mode === "0" && e.state === "in"));
        inner = games.length ? games.map((g) => eventHTML(g, L.teams || [])).join("") : `<div class="empty">No ${esc(meta.name)} games ${mode === "mine" ? "coming up" : mode === "0" ? "today" : mode === "1" ? "tomorrow" : "yesterday"}.</div>`;
        inner += eventLinks(meta.tour);
      } else if (meta.kind === "cricket") {
        let games;
        const rank = { in: 0, post: 1, pre: 2 };
        if (mode === "mine") {
          games = (L.teams || []).length ? pickGames(L, events) : [];
          if (!games.length) games = [...events].sort((a, b) => rank[a.state] - rank[b.state] || (a.state === "post" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date))).slice(0, 8);
        } else games = events.filter((e) => sameDay(new Date(e.date), addDays(+mode)) || (mode === "0" && e.state === "in")).sort((a, b) => rank[a.state] - rank[b.state]);
        inner = games.length ? games.map((g) => cricketHTML(g, L.teams || [])).join("") : `<div class="empty">No international or major-league matches ${mode === "mine" ? "right now" : mode === "0" ? "today" : mode === "1" ? "tomorrow" : "yesterday"}.</div>`;
      } else {
        let games, none;
        if (mode === "mine") {
          games = pickGames(L, events);
          none = (L.teams || []).length ? (events.length ? "No games for your teams in the past or next week." : "No games this week — likely off-season.") : "Pick teams in Customize → Sports to see their games here.";
        } else {
          const day = addDays(+mode);
          const rank = { in: 0, pre: 1, post: 2 };
          games = events.filter((e) => sameDay(new Date(e.date), day)).sort((a, b) => rank[a.state] - rank[b.state] || new Date(a.date) - new Date(b.date));
          none = `No ${meta.name} games ${mode === "0" ? "today" : mode === "1" ? "tomorrow" : "yesterday"}.`;
        }
        gameHTML.path = meta.path;
        inner = (games.length ? games.map((g) => gameHTML(g, L.teams || [])).join("") : `<div class="empty">${none}</div>`);
      }
      if (!isListKind(meta)) inner += lgLinks(L.key);
      const tl = meta.kind === "golf" ? "Leaderboard" : mode === "mine" ? `${(L.teams || []).join(" · ") || (meta.kind === "cricket" ? "Internationals & major leagues" : meta.kind === "event" ? "All games" : "All games")} · Live, last & next` : SP_MODES.find((m) => m[0] === mode)[1];
      const collapsed = !!cfg.sports.collapsed?.[L.key];
      const liveN = (events || []).filter((e) => e.state === "in" && (mode !== "mine" || isMine(L, e))).length;
      return `<div class="league ${collapsed ? "collapsed" : ""}">
        <button class="league-h" data-league-toggle="${L.key}" aria-expanded="${!collapsed}">
          ${ic("chevron-down", "chev")}<span class="lg-name">${leagueBadge(L.key)} ${meta.name}</span>
          ${liveN ? `<span class="pill live">${liveN} LIVE</span>` : ""}
          <small>${stale ? `<span class="stale">delayed</span> ` : ""}${esc(tl)}</small>
        </button>
        <div class="league-body">${inner}</div></div>`;
    })
    .join("");
  const daySeg = `<div class="sp-bar"><div class="seg" role="tablist">${SP_MODES.map(([v, l]) => `<button data-spmode="${v}" class="${mode === v ? "on" : ""}">${l}</button>`).join("")}</div></div>`;
  body.innerHTML = hubBar + eventSuggestHTML() + daySeg + upnext + `<div class="leagues">${tiles}</div>`;
  updateBadges();
}


// ---------- Schedule & Standings views
const schedCache = {}; // `${path}|${teamId}` -> { at, events }
const tableCache = {}; // leagueKey -> { at, groups }
async function teamIdFor(key, abbr) {
  if (!teamCache[key]) { try { teamCache[key] = await fetchTeams(LEAGUES[key].path); } catch { teamCache[key] = []; } }
  return (teamCache[key] || []).find((t) => t.abbr === abbr)?.id;
}
function trimSchedule(d) {
  return (d?.events || []).map((e) => {
    const c = e.competitions?.[0] || {};
    const st = c.status?.type || e.status?.type || {};
    const nets = new Set();
    for (const b of c.broadcasts || []) { if (b.media?.shortName) nets.add(b.media.shortName); for (const n of b.names || []) nets.add(n); }
    return {
      id: e.id, date: e.date, state: st.state, detail: st.shortDetail || st.detail || "", venue: c.venue?.fullName, broadcasts: [...nets],
      teams: (c.competitors || []).map((t) => ({ abbr: t.team?.abbreviation, name: t.team?.shortDisplayName || t.team?.displayName, logo: t.team?.logos?.[0]?.href || t.team?.logo, homeAway: t.homeAway, score: espnScore(t.score), winner: t.winner === true })),
    };
  });
}
async function loadTeamSchedule(key, abbr) {
  const path = LEAGUES[key].path;
  const id = await teamIdFor(key, abbr);
  if (!id) throw new Error("no team");
  const ck = `${path}|${id}`;
  if (schedCache[ck] && Date.now() - schedCache[ck].at < 10 * 60e3) return schedCache[ck].events;
  const d = await espnOrProxy(`${ESPN}${path}/teams/${id}/schedule`, `/api/sports?path=${path}&kind=schedule&team=${id}`);
  const events = trimSchedule(d);
  schedCache[ck] = { at: Date.now(), events };
  return events;
}
const ST_LEVELS = [["3", "Division"], ["2", "Conference"], ["1", "League"]];
const stLevels = (key) => (LEAGUES[key].path.startsWith("soccer/") ? [] : key === "ncaaf" || key === "ncaam" ? ST_LEVELS.slice(1) : ST_LEVELS);
const stLevel = (key) => { const lv = stLevels(key); const v = cfg.sports.stLevel?.[key]; return lv.some(([x]) => x === v) ? v : lv[0]?.[0] || ""; };
async function loadTable(key, level = "") {
  const ck = `${key}|${level}`;
  if (tableCache[ck] && Date.now() - tableCache[ck].at < 15 * 60e3) return tableCache[ck].groups;
  const L = LEAGUES[key];
  const q = level ? `?level=${level}` : "";
  const d = await espnOrProxy(`https://site.api.espn.com/apis/v2/sports/${L.path}/standings${q}`, `/api/sports?path=${L.path}&kind=standings${level ? `&level=${level}` : ""}`);
  const groups = [];
  const walk = (n) => { if (n?.standings?.entries?.length) groups.push({ name: n.name || n.abbreviation || L.name, entries: n.standings.entries }); (n?.children || []).forEach(walk); };
  walk(d);
  // If ESPN ignored the level, group what we got: for "League", merge everything into one table.
  if (level === "1" && groups.length > 1) { const all = groups.flatMap((g) => g.entries); tableCache[ck] = { at: Date.now(), groups: [{ name: L.name, entries: all }] }; return tableCache[ck].groups; }
  tableCache[ck] = { at: Date.now(), groups };
  return groups;
}
const schedDay = (iso) => new Date(iso).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
const schedTime = (iso) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const LEAGUES_FAV = (key) => cfg.sports.leagues.find((x) => x.key === key)?.teams || [];
function schedRow(e, abbr, path, rec = "", isNext = false) {
  const me = e.teams.find((t) => t.abbr === abbr), opp = e.teams.find((t) => t.abbr !== abbr);
  if (!me || !opp) return "";
  const home = me.homeAway === "home";
  let right;
  if (e.state === "post") {
    const res = me.winner ? "W" : opp.winner ? "L" : "T";
    right = `<span class="sch-res ${res === "W" ? "w" : res === "L" ? "l" : ""}">${res}</span> ${esc(me.score ?? "")}–${esc(opp.score ?? "")}${/OT|SO/.test(e.detail) ? ` <small>${esc(e.detail.replace(/^Final\/?/, ""))}</small>` : ""}`;
  } else if (e.state === "in") right = `<span class="pill live">LIVE</span> ${esc(me.score ?? "")}–${esc(opp.score ?? "")}`;
  else right = esc(schedTime(e.date));
  const d = new Date(e.date);
  const top = sameDay(d, new Date()) ? "Today" : sameDay(d, addDays(1)) ? "Tmrw" : d.toLocaleDateString([], { month: "short", day: "numeric" });
  const wk = d.toLocaleDateString([], { weekday: "short" });
  const tv = e.state === "pre" && e.broadcasts.length ? e.broadcasts.slice(0, 2).join(", ") : "";
  return `<div class="sch-row sch-4 ${e.state === "post" ? "past" : ""} ${isNext ? "next" : ""}" data-game="${esc(e.id)}" data-path="${esc(path)}" role="button" tabindex="0">
    <span class="sch-d"><b>${esc(top)}</b><small>${esc(wk)}</small></span>
    <span class="sch-o"><span class="sch-ha">${home ? "vs" : "@"}</span>${opp.logo ? `<img src="${esc(opp.logo)}" alt="" loading="lazy">` : ""}<span class="sch-on"><span class="sch-nm">${esc(opp.name)}</span>${tv ? `<small>${esc(tv)}</small>` : ""}</span></span>
    <span class="sch-r"><span class="sch-rv">${right}</span>${rec ? `<small>${esc(rec)}</small>` : ""}</span>
  </div>`;
}
function leagueTile(L, body, sub, liveN = 0) {
  const meta = LEAGUES[L.key];
  const collapsed = !!cfg.sports.collapsed?.[L.key];
  return `<div class="league ${collapsed ? "collapsed" : ""}">
    <button class="league-h" data-league-toggle="${L.key}" aria-expanded="${!collapsed}">
      ${ic("chevron-down", "chev")}<span class="lg-name">${leagueBadge(L.key)} ${meta.name}</span>
      ${liveN ? `<span class="pill live">${liveN} LIVE</span>` : ""}<small>${esc(sub)}</small>
    </button><div class="league-body" id="alt-${L.key}">${body}</div></div>`;
}
function leagueSchedHTML(L, events, selOverride) {
  const meta = LEAGUES[L.key];
  const path = meta.path;
  if (meta.kind === "golf") {
    const now = Date.now();
    const cal = (golfCal[path] || []).filter((c) => new Date(c.end || c.start).getTime() >= now - 864e5).slice(0, cfg.sports.schedFull?.[L.key] ? 40 : 8);
    if (!cal.length) return `<div class="empty">No upcoming tournaments listed.</div>`;
    return `<div class="sch-list">${cal.map((c, i) => `<div class="sch-row golf-sch ${i === 0 && new Date(c.start).getTime() <= now ? "cur" : ""}"><span class="sch-d">${esc(new Date(c.start).toLocaleDateString([], { month: "short", day: "numeric" }))}–${esc(new Date(c.end || c.start).toLocaleDateString([], { month: "short", day: "numeric" }))}</span><span class="sch-o">${esc(c.name)}</span>${i === 0 && new Date(c.start).getTime() <= now ? `<span class="sch-r"><span class="pill live">This week</span></span>` : ""}</div>`).join("")}</div>
      <button class="lg-more" data-sched-more="${L.key}">${cfg.sports.schedFull?.[L.key] ? "Show fewer" : "Show full season"}</button>`;
  }
  // Leagues: next 7 days of all games, grouped by day (team schedules are loaded separately)
  const up = (events || []).filter((e) => e.state !== "post" && new Date(e.date) >= addDays(-1)).sort((a, b) => new Date(a.date) - new Date(b.date));
  const days = [];
  for (const e of up) { const k = new Date(e.date).toDateString(); let g = days.find((d) => d.k === k); if (!g) days.push((g = { k, date: e.date, list: [] })); g.list.push(e); }
  const shown = days.slice(0, cfg.sports.schedFull?.[L.key] ? 7 : 3);
  const mine = L.teams || [];
  const games = shown.map((g) => `<h5 class="sch-day">${esc(dayLabel(g.date))}</h5>${g.list.map((e) => {
      const a = e.teams.find((t) => t.homeAway === "away") || e.teams[0], h = e.teams.find((t) => t.homeAway === "home") || e.teams[1];
      if (!a || !h) return "";
      const isM = e.teams.some((t) => mine.includes(t.abbr));
      return `<div class="sch-row ${isM ? "mine" : ""}" ${isListKind(meta) ? (e.list ? `data-evgame="${esc(e.id)}" role="button" tabindex="0"` : "") : `data-game="${esc(e.id)}" data-path="${esc(path)}" role="button" tabindex="0"`}><span class="sch-d">${e.state === "in" ? `<span class="pill live">LIVE</span>` : esc(e.list ? etTime(e.date) : schedTime(e.date))}</span><span class="sch-o">${a.logo ? `<img src="${esc(a.logo)}" alt="" loading="lazy">` : ""}${esc(a.name)} <i>@</i> ${h.logo ? `<img src="${esc(h.logo)}" alt="" loading="lazy">` : ""}${esc(h.name)}</span>${e.broadcasts?.length ? `<span class="sch-tv">${esc(e.broadcasts.slice(0, 2).join(", "))}</span>` : ""}</div>`;
    }).join("")}`).join("");
  const chosen = schedTeams(L);
  const allGames = (games || `<div class="empty">No ${esc(meta.name)} games in the next week.</div>`) +
    (days.length > 3 ? `<button class="lg-more" data-sched-more="${L.key}">${cfg.sports.schedFull?.[L.key] ? "Show fewer days" : "Show the whole week"}</button>` : "");
  if (isListKind(meta)) return allGames;
  const sel = selOverride ?? schedSel(L);
  const nm = (ab) => (teamCache[L.key] || []).find((t) => t.abbr === ab)?.name || ab;
  const favs = chosen.filter((ab) => mine.includes(ab)), others = chosen.filter((ab) => !mine.includes(ab));
  const opt = (v, label) => `<option value="${esc(v)}" ${sel === v ? "selected" : ""}>${esc(label)}</option>`;
  const dd = `<div class="sch-bar"><label class="sch-sel">${ic("calendar", "xs")}<select data-sched-sel="${esc(L.key)}" aria-label="Choose a schedule">
      ${favs.length ? `<optgroup label="Favourites">${favs.map((ab) => opt(ab, `★ ${nm(ab)}`)).join("")}</optgroup>` : ""}
      ${others.length ? `<optgroup label="Other teams">${others.map((ab) => opt(ab, nm(ab))).join("")}</optgroup>` : ""}
      <optgroup label="League">${opt("all", `All ${meta.name} games · next 7 days`)}</optgroup>
      <option value="__add">＋ Add or remove teams…</option>
    </select>${ic("chevron-down", "xs")}</label></div>`;
  return dd + (sel === "all" ? allGames : `<div class="sch-team" data-sched-team="${esc(L.key)}|${esc(sel)}">${skeleton(5)}</div>`);
}
function schedSel(L) {
  const chosen = schedTeams(L);
  const s = cfg.sports.schedSel?.[L.key];
  return s === "all" || chosen.includes(s) ? s : chosen[0] || "all";
}
// Which teams' schedules to show: chosen in the Schedule view, starting with the teams you follow.
function schedTeams(L) {
  const st = cfg.sports.schedTeams?.[L.key];
  return st ? st : [...(L.teams || [])];
}
function setSchedTeams(key, list) { cfg.sports.schedTeams = { ...(cfg.sports.schedTeams || {}), [key]: list }; save(); }
async function openSchedPicker(key) {
  const meta = LEAGUES[key];
  const L = cfg.sports.leagues.find((x) => x.key === key);
  openModal(`${leagueBadge(key)} ${esc(meta.name)} teams`, skeleton(6));
  if (!teamCache[key]) { try { teamCache[key] = await fetchTeams(meta.path); } catch { teamCache[key] = []; } }
  const draw = (filter = "") => {
    const chosen = new Set(schedTeams(L));
    const favs = L.teams || [];
    const all = (teamCache[key] || []).filter((t) => !filter || `${t.name} ${t.abbr}`.toLowerCase().includes(filter.toLowerCase()));
    const row = (t) => `<label class="sp-team-row"><input type="checkbox" data-sched-tog="${esc(key)}|${esc(t.abbr)}" ${chosen.has(t.abbr) ? "checked" : ""}>${t.logo ? `<img src="${esc(t.logo)}" alt="" loading="lazy">` : ""}<span>${esc(t.name)}</span>${favs.includes(t.abbr) ? `<small class="fav-tag">★ Favourite</small>` : ""}</label>`;
    const favRows = all.filter((t) => favs.includes(t.abbr)), rest = all.filter((t) => !favs.includes(t.abbr));
    $("#schedList").innerHTML = (favRows.length ? `<h5 class="sch-day">Your favourites</h5>${favRows.map(row).join("")}` : "") +
      `<h5 class="sch-day">${favRows.length ? "Other teams" : "All teams"}</h5>${rest.map(row).join("") || `<div class="empty">No teams match.</div>`}`;
  };
  $("#modalBody").innerHTML = `<p class="hint">Pick the teams for your Schedule and News lists. Favourites (★) are the teams you follow for scores.</p>
    <input id="schedFind" class="input" type="search" placeholder="Find a team…" autocomplete="off">
    <div id="schedList" class="sp-team-list"></div>
    <div class="row-btns"><button class="btn" data-sched-reset="${esc(key)}">Just my favourites</button><button class="btn primary" data-sched-done>Done</button></div>`;
  draw();
  $("#schedFind").oninput = (e) => draw(e.target.value);
  $("#modalBody").onchange = (e) => {
    const cb = e.target.closest("[data-sched-tog]");
    if (!cb) return;
    const [k, ab] = cb.dataset.schedTog.split("|");
    const cur = schedTeams(L).filter((x) => x !== ab);
    if (cb.checked) {
      cur.push(ab);
      if ((cfg.sports.view || "") === "news" && cfg.sports.newsMode === "team" && !onLeaguePage()) cfg.sports.newsTeam = `${k}|${ab}`;
      else if (onLeaguePage()) cfg.sports.lgSel = { ...(cfg.sports.lgSel || {}), [`${cfg.sports.lgTab === "news" ? "news" : "sched"}-${k}`]: ab };
      else { const vk = (cfg.sports.view || "") === "news" ? "newsSel" : "schedSel"; cfg.sports[vk] = { ...(cfg.sports[vk] || {}), [k]: ab }; }
    }
    setSchedTeams(k, cur);
    if (["sched", "news"].includes(cfg.sports.view || "scores")) renderSports();
  };
}
document.addEventListener("change", (e) => {
  const ss = e.target.closest?.("[data-sched-sel]");
  if (ss) {
    const k = ss.dataset.schedSel;
    if (ss.value === "__add") { const L0 = cfg.sports.leagues.find((x) => x.key === k); ss.value = onLeaguePage() ? lgSel("sched", L0) : schedSel(L0); openSchedPicker(k); return; }
    if (onLeaguePage()) cfg.sports.lgSel = { ...(cfg.sports.lgSel || {}), [`sched-${k}`]: ss.value };
    else cfg.sports.schedSel = { ...(cfg.sports.schedSel || {}), [k]: ss.value };
    save(); renderSports(); return;
  }
  const nw = e.target.closest?.("[data-nbwhere]");
  if (nw) {
    if (nw.value === "__gps") {
      if (!navigator.geolocation) { toast("Location isn't available on this device"); return; }
      toast("Finding your location…");
      navigator.geolocation.getCurrentPosition((p) => { nb.gps = { lat: p.coords.latitude, lon: p.coords.longitude }; cfg.nearby = { ...(cfg.nearby || {}), useGps: true }; save(); nb.search ? nbRunSearch(nb.search.q) : loadNearby(); },
        () => { toast("Couldn't get your location — check Location permission for Safari"); renderNearby(); }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    } else { cfg.nearby = { ...(cfg.nearby || {}), useGps: false, city: nw.value }; save(); nb.search ? nbRunSearch(nb.search.q) : loadNearby(); }
    return;
  }
  const nr = e.target.closest?.("[data-nbrad]");
  if (nr) { cfg.nearby = { ...(cfg.nearby || {}), radius: +nr.value }; save(); if (nb.search) nbRunSearch(nb.search.q); else loadNearby(); return; }
  if (e.target.closest?.("[data-resform]")) { nbResLinks(); return; }
  const nlm = e.target.closest?.("[data-nlmore]");
  if (nlm) { if (nlm.value) { cfg.news.sportsLeague = nlm.value; cfg.news.sportsTeam = ""; save(); renderNews(); } return; }
  const nso = e.target.closest?.("[data-nbsort]");
  if (nso) { cfg.nearby = { ...(cfg.nearby || {}), sort: nso.value }; save(); renderNearby(); return; }
  const nl = e.target.closest?.("[data-newsleague]");
  if (nl) { cfg.sports.newsLeague = nl.value; save(); renderSports(); return; }
  const nt = e.target.closest?.("[data-newsteam]");
  if (nt) {
    if (nt.value === "__add") { const [k] = (cfg.sports.newsTeam && cfg.sports.newsTeam !== "mine" ? cfg.sports.newsTeam : `${cfg.sports.leagues.find((x) => LEAGUES[x.key] && !LEAGUES[x.key].kind)?.key}|`).split("|"); nt.value = cfg.sports.newsTeam || "mine"; if (k && k !== "undefined") openSchedPicker(k); return; }
    cfg.sports.newsTeam = nt.value; save(); renderSports(); return;
  }
  const lgs = e.target.closest?.("[data-lgsel]");
  if (lgs) { cfg.sports.lgPage = lgs.value; cfg.sports.newsLeague = lgs.value; save(); renderSports(); return; }
  const hb = e.target.closest?.("[data-hub]");
  if (hb) { cfg.sports.hub = hb.value; cfg.sports.main = "fav"; save(); renderSports(); return; }
  const ns = e.target.closest?.("[data-news-sel]");
  if (ns) {
    const k = ns.dataset.newsSel;
    if (ns.value === "__add") { const L0 = cfg.sports.leagues.find((x) => x.key === k); ns.value = onLeaguePage() ? lgSel("news", L0) : newsSel(L0); openSchedPicker(k); return; }
    if (onLeaguePage()) cfg.sports.lgSel = { ...(cfg.sports.lgSel || {}), [`news-${k}`]: ns.value };
    else cfg.sports.newsSel = { ...(cfg.sports.newsSel || {}), [k]: ns.value };
    save(); renderSports(); return;
  }
  const sl = e.target.closest?.("[data-st-level]");
  if (sl) { cfg.sports.stLevel = { ...(cfg.sports.stLevel || {}), [sl.dataset.stLevel]: sl.value }; save(); renderSports(); }
});
async function fillTeamSchedules() {
  for (const el of document.querySelectorAll("[data-sched-team]")) {
    const [key, ab] = el.dataset.schedTeam.split("|");
    const path = LEAGUES[key].path;
    try {
      const evs = (await loadTeamSchedule(key, ab)).sort((a, b) => new Date(a.date) - new Date(b.date));
      if (!el.isConnected) continue;
      const sel = document.querySelector(`[data-sched-sel="${key}"]`);
      if (sel) for (const o of sel.options) { const t = (teamCache[key] || []).find((x) => x.abbr === o.value); if (t) o.textContent = `${(LEAGUES_FAV(key).includes(t.abbr) ? "★ " : "")}${t.name}`; }
      let w = 0, l = 0, o = 0;
      const recs = evs.map((e) => { if (e.state === "post") { const me = e.teams.find((t) => t.abbr === ab); if (me?.winner) w++; else if (e.teams.some((t) => t.abbr !== ab && t.winner)) l++; else o++; return `${w}-${l}${o ? `-${o}` : ""}`; } return ""; });
      const team = (teamCache[key] || []).find((t) => t.abbr === ab);
      const nextIdx = evs.findIndex((e) => e.state !== "post");
      const k2 = `${key}-${ab}`;
      const showPast = !!cfg.sports.schedPast?.[k2], showRest = !!cfg.sports.schedFull?.[k2];
      const start = nextIdx < 0 ? Math.max(0, evs.length - 10) : showPast ? 0 : Math.max(0, nextIdx - 3);
      const end = nextIdx < 0 || showRest ? evs.length : Math.min(evs.length, nextIdx + 10);
      el.innerHTML = `<div class="sch-head">${team?.logo ? `<img src="${esc(team.logo)}" alt="">` : ""}<span><b>${w + l + o ? `${w}-${l}${o ? `-${o}` : ""}` : "0-0"}</b> record · ${evs.length} games</span></div>` +
        (evs.length ? (start > 0 ? `<button class="lg-more sch-exp" data-sched-past="${esc(k2)}">${ic("chevron-down", "xs")} Earlier games (${start})</button>` : showPast && nextIdx > 3 ? `<button class="lg-more sch-exp" data-sched-past="${esc(k2)}">Hide earlier games</button>` : "") +
          `<div class="sch-cols"><span>Date</span><span>Opponent</span><span>Result</span></div><div class="sch-list">${evs.slice(start, end).map((e, i) => schedRow(e, ab, path, recs[start + i], start + i === nextIdx)).join("")}</div>` +
          (end < evs.length ? `<button class="lg-more sch-exp" data-sched-more="${esc(k2)}">${ic("chevron-down", "xs")} Rest of season (${evs.length - end})</button>` : showRest && nextIdx >= 0 && evs.length > nextIdx + 10 ? `<button class="lg-more sch-exp" data-sched-more="${esc(k2)}">Show less</button>` : "")
        : `<div class="empty">No games on the schedule yet.</div>`);
    } catch { if (el.isConnected) el.innerHTML = `<h5 class="sch-day">${esc(ab)} schedule</h5><div class="err">Couldn't load this schedule right now.</div>`; }
  }
}
function tableHTML(key, groups) {
  const L = LEAGUES[key];
  const mineTeams = cfg.sports.leagues.find((x) => x.key === key)?.teams || [];
  const sport = L.path.split("/")[0];
  const cols = [...(STANDING_COLS[sport] || STANDING_COLS.basketball)];
  const stat = (e, n) => e.stats?.find((s) => s.name === n || s.type === n.toLowerCase())?.displayValue ?? "";
  const num = (e, n) => Number(e.stats?.find((s) => s.name === n)?.value ?? 0);
  const sortKey = sport === "hockey" || sport === "soccer" ? "points" : "winPercent";
  const used = (STANDING_COLS[sport] || STANDING_COLS.basketball).filter(([n]) => groups.some((g) => g.entries.some((e) => stat(e, n) !== "")));
  cols.length = 0; cols.push(...used);
  const show = [...groups].sort((a, b) => (b.entries.some((e) => mineTeams.includes(e.team?.abbreviation)) ? 1 : 0) - (a.entries.some((e) => mineTeams.includes(e.team?.abbreviation)) ? 1 : 0));
  const lv = stLevels(key);
  const cur = stLevel(key);
  const dd = lv.length ? `<div class="sch-bar"><label class="sch-sel">${ic("list-ordered", "xs")}<select data-st-level="${esc(key)}" aria-label="Group standings by">${lv.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${l}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label></div>` : "";
  const tbl = (g) => {
    const rows = [...g.entries].sort((a, b) => num(b, sortKey) - num(a, sortKey));
    return `<h5 class="sch-day">${esc(g.name)}</h5><div class="st-wrap"><table class="st-table"><thead><tr><th>#</th><th class="tl">Team</th>${cols.map(([, h]) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((e, i) => `<tr class="${mineTeams.includes(e.team?.abbreviation) ? "mine" : ""}"><td>${i + 1}</td><td class="tl">${e.team?.logos?.[0]?.href ? `<img src="${esc(e.team.logos[0].href)}" alt="">` : ""}${esc(e.team?.shortDisplayName || e.team?.displayName)}</td>${cols.map(([n]) => `<td>${esc(stat(e, n))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  };
  return dd + show.map(tbl).join("");
}
async function fillTables() {
  for (const el of document.querySelectorAll("[data-table-key]")) {
    const key = el.dataset.tableKey;
    try {
      const lv = el.dataset.lb || "table";
      if (lv === "players") {
        const cats = await loadLeaders(key);
        if (el.isConnected) el.innerHTML = cats.length ? playerLeadersHTML(key, cats) : `<div class="empty">Player leaders aren't available yet — check back once the season is under way.</div>`;
        continue;
      }
      const groups = await loadTable(key, lv === "table" ? stLevel(key) : "");
      if (!el.isConnected) continue;
      if (lv === "teams") el.innerHTML = groups.length ? teamLeadersHTML(key, groups) : `<div class="empty">Team leaders aren't available right now.</div>`;
      else el.innerHTML = groups.length ? tableHTML(key, groups) : `<div class="empty">Standings aren't available right now.</div>`;
    } catch { if (el.isConnected) el.innerHTML = `<div class="err">Couldn't load ${el.dataset.lb === "players" ? "player leaders" : "standings"} right now.</div>`; }
  }
}
// ---------- Sports news (ESPN): per league, per team, and a "For you" mix of your favourites
const newsCache = {};
function newsSel(L) {
  const chosen = schedTeams(L);
  const s = cfg.sports.newsSel?.[L.key];
  return s === "all" || chosen.includes(s) ? s : chosen[0] || "all";
}
function sportsNewsPicker(L, sel) {
  const meta = LEAGUES[L.key];
  if (meta.kind) return "";
  const chosen = schedTeams(L), mine = L.teams || [];
  const nm = (ab) => (teamCache[L.key] || []).find((t) => t.abbr === ab)?.name || ab;
  const opt = (v, label) => `<option value="${esc(v)}" ${sel === v ? "selected" : ""}>${esc(label)}</option>`;
  const favs = chosen.filter((ab) => mine.includes(ab)), others = chosen.filter((ab) => !mine.includes(ab));
  return `<div class="sch-bar"><label class="sch-sel">${ic("newspaper", "xs")}<select data-news-sel="${esc(L.key)}" aria-label="Choose news">
    ${favs.length ? `<optgroup label="Favourites">${favs.map((ab) => opt(ab, `★ ${nm(ab)}`)).join("")}</optgroup>` : ""}
    ${others.length ? `<optgroup label="Other teams">${others.map((ab) => opt(ab, nm(ab))).join("")}</optgroup>` : ""}
    <optgroup label="League">${opt("all", `All ${meta.name} news`)}</optgroup>
    <option value="__add">＋ Add or remove teams…</option></select>${ic("chevron-down", "xs")}</label></div>`;
}
async function loadSportsNews(key, abbr) {
  const path = LEAGUES[key].path;
  let id = "";
  if (abbr && abbr !== "all") { id = await teamIdFor(key, abbr); if (!id) throw new Error("no team"); }
  const ck = `${path}|${id}`;
  if (newsCache[ck] && Date.now() - newsCache[ck].at < 10 * 60e3) return newsCache[ck].items;
  let items;
  try {
    const d = await espnJSON(`${ESPN}${path}/news?limit=25${id ? `&team=${id}` : ""}`);
    items = (d.articles || []).map((a) => ({
      id: a.id || a.headline, title: a.headline, desc: a.description || "", date: a.published || a.lastModified,
      img: a.images?.[0]?.url || "", link: a.links?.web?.href || a.links?.mobile?.href || "", plus: !!a.premium, video: a.type === "Media",
    })).filter((a) => a.title && a.link);
  } catch { items = (await api(`/api/sports?path=${path}&kind=news${id ? `&team=${id}` : ""}`)).articles || []; }
  items.sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
  newsCache[ck] = { at: Date.now(), items };
  return items;
}
function sportsNewsItem(a, tag = "") {
  return `<a class="spn" href="${esc(a.link)}" target="_blank" rel="noopener">
    ${a.img ? `<img src="${esc(a.img)}" alt="" loading="lazy">` : `<span class="spn-noimg">${ic("newspaper")}</span>`}
    <span class="spn-t"><b>${esc(a.title)}</b><small>${tag ? `<span class="spn-tag">${esc(tag)}</span>` : ""}${a.plus ? `<span class="spn-plus">ESPN+</span>` : ""}${a.video ? `${ic("video", "xs")} ` : ""}${a.date ? esc(ago(Date.parse(a.date))) : ""}</small></span></a>`;
}
async function fillSportsNews() {
  const els = [...document.querySelectorAll("[data-news-key]")];
  await Promise.all(els.map(async (el) => {
    const [key, sel] = el.dataset.newsKey.split("|");
    try {
      const items = await loadSportsNews(key, sel);
      if (!el.isConnected) return;
      const full = !!cfg.sports.newsFull?.[`${key}-${sel}`];
      const shown = items.slice(0, full ? 25 : 6);
      el.innerHTML = shown.length ? `<div class="spn-list">${shown.map((a) => sportsNewsItem(a)).join("")}</div>` +
        (items.length > 6 ? `<button class="lg-more sch-exp" data-news-more="${esc(key)}-${esc(sel)}">${full ? "Show fewer" : `More headlines (${items.length - 6})`}</button>` : "")
        : `<div class="empty">No recent headlines.</div>`;
      const s = document.querySelector(`[data-news-sel="${key}"]`);
      if (s) for (const o of s.options) { const t = (teamCache[key] || []).find((x) => x.abbr === o.value); if (t) o.textContent = `${LEAGUES_FAV(key).includes(t.abbr) ? "★ " : ""}${t.name}`; }
    } catch { if (el.isConnected) el.innerHTML = `<div class="err">Couldn't load headlines right now.</div>`; }
  }));
  const fy = $("#forYou");
  if (!fy) return;
  const jobs = [];
  const onlyLg = fy.dataset.lg || "";
  for (const L of cfg.sports.leagues) { if (!LEAGUES[L.key] || LEAGUES[L.key].kind || (onlyLg && L.key !== onlyLg)) continue; for (const ab of L.teams || []) jobs.push(loadSportsNews(L.key, ab).then((items) => items.map((a) => ({ ...a, tag: (teamCache[L.key] || []).find((t) => t.abbr === ab)?.short || ab }))).catch(() => [])); }
  const seen = new Set();
  const all = (await Promise.all(jobs)).flat().filter((a) => !seen.has(a.link) && seen.add(a.link)).sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
  if (!fy.isConnected) return;
  const full = !!cfg.sports.newsFull?.foryou;
  fy.innerHTML = all.length ? `<div class="spn-list">${all.slice(0, full ? 30 : 5).map((a) => sportsNewsItem(a, a.tag)).join("")}</div>` + (all.length > 5 ? `<button class="lg-more sch-exp" data-news-more="foryou">${full ? "Show fewer" : `More for you (${Math.min(all.length, 30) - 5})`}</button>` : "") : `<div class="empty">No recent news for your teams.</div>`;
}


// ---------- League page: everything for one league (Scores, Schedule, News, Standings), like a league page in the ESPN app
function lgLinks(key) {
  const golf = LEAGUES[key].kind === "golf";
  return `<div class="lg-links">${[["sched", golf ? "Schedule" : "Schedule", "calendar"], ["news", "News", "newspaper"], ["table", golf ? "Leaderboard" : "Standings", "list-ordered"]].map(([t, l, i]) => `<button data-lgpage="${key}|${t}">${ic(i, "xs")} ${l}</button>`).join("")}</div>`;
}
// Favorite teams of this league, each one tap from its full team page
function lgFavsHTML(key, events) {
  const meta = LEAGUES[key];
  if (meta.kind) return "";
  const L = cfg.sports.leagues.find((x) => x.key === key);
  const favs = L?.teams || [];
  if (!favs.length) return `<div class="lg-favs"><button class="lg-fav add" data-open-settings="sports">${ic("plus", "xs")} Add favorite ${esc(meta.name)} teams</button></div>`;
  const card = (ab) => {
    const t = (teamCache[key] || []).find((x) => x.abbr === ab);
    const evs = (events || []).filter((e) => e.teams?.some((x) => x.abbr === ab));
    const live = evs.find((e) => e.state === "in"), next = evs.filter((e) => e.state === "pre").sort((a, b) => new Date(a.date) - new Date(b.date))[0];
    const last = evs.filter((e) => e.state === "post").sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    const vs = (e) => { const me = e.teams.find((x) => x.abbr === ab), op = e.teams.find((x) => x.abbr !== ab); return op ? `${me?.homeAway === "home" ? "vs" : "@"} ${op.abbr || op.name}` : ""; };
    let line = "";
    if (live) { const me = live.teams.find((x) => x.abbr === ab), op = live.teams.find((x) => x.abbr !== ab); line = `<span class="pill live">LIVE</span> ${esc(me?.score ?? "")}–${esc(op?.score ?? "")} ${esc(vs(live))}`; }
    else if (last && (!next || Date.now() - new Date(last.date) < 20 * 3600e3)) { const me = last.teams.find((x) => x.abbr === ab), op = last.teams.find((x) => x.abbr !== ab); const w = me?.winner ? "W" : op?.winner ? "L" : ""; line = `${w ? `<b class="${w === "W" ? "w" : "l"}">${w}</b> ` : ""}${esc(me?.score ?? "")}–${esc(op?.score ?? "")} ${esc(vs(last))}`; }
    else if (next) line = `Next: ${esc(vs(next))} · ${esc(sameDay(new Date(next.date), new Date()) ? schedTime(next.date) : schedDay(next.date))}`;
    else line = "Tap for schedule, news & more";
    return `<button class="lg-fav" data-open-team="${esc(key)}|${esc(ab)}">${t?.logo ? `<img src="${esc(t.logo)}" alt="">` : `<span class="hub-ph sm">${esc(ab)}</span>`}<span class="lf-t"><b>★ ${esc(t?.short || t?.name || ab)}</b><small>${line}</small></span>${ic("chevron-right", "xs")}</button>`;
  };
  return `<div class="lg-favs">${favs.map(card).join("")}</div>`;
}
function lgTabs(key) {
  const k = LEAGUES[key].kind;
  if (k === "golf") return [["scores", "Leaderboard"], ["sched", "Schedule"], ["news", "News"]];
  if (k === "cricket") return [["scores", "Scores"]];
  if (k === "event") return [["scores", "Games"], ["sched", "Schedule"]];
  return [["scores", "Scores"], ["sched", "Schedule"], ["news", "News"], ["table", "Standings"]];
}
// On a league page, Schedule and News start on the whole league; picking a team there is remembered separately.
function lgSel(kind, L) {
  const v = cfg.sports.lgSel?.[`${kind}-${L.key}`];
  return v && (v === "all" || schedTeams(L).includes(v)) ? v : "all";
}
const onLeaguePage = () => !!(cfg.sports.lgPage && (cfg.sports.main || "") === "leagues");
// One league's scores with Yesterday / Today / Tomorrow (and My teams)
function leagueScoresHTML(key, events) {
  const meta = LEAGUES[key];
  const L = cfg.sports.leagues.find((x) => x.key === key);
  if (meta.kind === "golf") return events.length ? events.map(golfHTML).join("") : `<div class="empty">No ${esc(meta.name)} event this week.</div>`;
  const days = [...((L.teams || []).length ? [["mine", "My teams"]] : []), ["-1", "Yesterday"], ["0", "Today"], ["1", "Tomorrow"]];
  let d = cfg.sports.lgDay || "0";
  if (!days.some(([v]) => v === d)) d = "0";
  const rank = { in: 0, pre: 1, post: 2 };
  const games = d === "mine" ? pickGames(L, events) : events.filter((e) => sameDay(new Date(e.date), addDays(+d)) || (d === "0" && e.state === "in")).sort((a, b) => rank[a.state] - rank[b.state] || new Date(a.date) - new Date(b.date));
  gameHTML.path = meta.path;
  return `<div class="sp-bar"><div class="seg">${days.map(([v, l]) => `<button data-lgday="${v}" class="${d === v ? "on" : ""}">${l}</button>`).join("")}</div></div>` +
    (games.length ? (isListKind(meta) ? games.map((g) => listGameHTML(g, L.teams || [])) : games.map((g) => gameHTML(g, L.teams || []))).join("") : `<div class="empty">No ${esc(meta.name)} games ${d === "mine" ? "for your teams this week" : d === "0" ? "today" : d === "1" ? "tomorrow" : "yesterday"}.</div>`);
}
function renderLeaguePage(body, mainBar) {
  const key = cfg.sports.lgPage;
  const meta = LEAGUES[key];
  const L = cfg.sports.leagues.find((x) => x.key === key);
  const row = data.sports.find((r) => r.L.key === key) || { L, events: [] };
  const tabs = lgTabs(key);
  let tab = cfg.sports.lgTab;
  if (meta.kind === "golf" && tab === "table") tab = "scores";
  if (!tabs.some(([v]) => v === tab)) tab = "scores";
  const leagues = cfg.sports.leagues.filter((x) => LEAGUES[x.key]);
  const bar = `<div class="hub-bar"><button class="hub-nav lg-back" data-lgback aria-label="All leagues">${ic("chevron-left")}</button>
    <label class="sch-sel hub-sel">${leagueBadge(key)}<select data-lgsel aria-label="League">${leagues.map((x) => `<option value="${x.key}" ${x.key === key ? "selected" : ""}>${esc(LEAGUES[x.key].name)}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label></div>`;
  const tabBar = `<div class="hub-tabs" role="tablist">${tabs.map(([v, l]) => `<button role="tab" data-lgtab="${v}" class="${tab === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  let inner = "";
  const events = row.events || [];
  if (row.error) inner = `<div class="err">Couldn't load ${esc(meta.name)} right now — will retry.</div>`;
  else if (tab === "scores") {
    inner = leagueScoresHTML(key, events);
  } else if (tab === "sched") inner = leagueSchedHTML(L, events, lgSel("sched", L));
  else if (tab === "news") { const ns = meta.kind ? "all" : lgSel("news", L); inner = sportsNewsPicker(L, ns) + `<div data-news-key="${key}|${esc(ns)}">${skeleton(5)}</div>`; }
  else {
    const lv = cfg.sports.lbView?.[key] || "table";
    inner = `<div class="seg lb-seg">${[["table", "Table"], ["teams", "Team leaders"], ["players", "Player leaders"]].map(([v, l]) => `<button data-lbview="${key}|${v}" class="${lv === v ? "on" : ""}">${l}</button>`).join("")}</div><div data-table-key="${key}" data-lb="${lv}">${skeleton(6)}</div>`;
  }
  const liveN = events.filter((e) => e.state === "in").length;
  const head = `<div class="hub-head lg-head"><span class="lg-big">${leagueBadge(key)}</span><div><b>${esc(meta.name)}</b><small>${liveN ? `<span class="pill live">${liveN} LIVE</span> ` : ""}${(L.teams || []).length ? `${L.teams.length} favorite${L.teams.length > 1 ? "s" : ""}` : "No favorites yet"}</small></div></div>` + lgFavsHTML(key, events);
  body.innerHTML = mainBar + `<div class="hub">${head}${tabBar}<div class="hub-body">${inner}</div></div>`;
  updateBadges();
  if (tab === "sched") fillTeamSchedules(); else if (tab === "news") fillSportsNews(); else if (tab === "table") fillTables();
}

// ---------- Sports navigation: one swipeable row — All, then your leagues, then your favourite teams
function sportsSel() {
  const v = cfg.sports.sel || "all";
  if (v.startsWith("lg:")) {
    const key = v.slice(3);
    if (LEAGUES[key] && cfg.sports.leagues.some((x) => x.key === key)) return { type: "lg", key };
  }
  if (v.startsWith("tm:")) {
    const [key, ab] = v.slice(3).split("|");
    const L = cfg.sports.leagues.find((x) => x.key === key);
    if (L && (L.teams || []).includes(ab) && LEAGUES[key] && !LEAGUES[key].kind) return { type: "tm", key, ab };
  }
  return { type: "all" };
}
function setSportsSel(v, extra = {}) {
  cfg.sports.sel = v;
  Object.assign(cfg.sports, extra);
  save(); renderSports();
  requestAnimationFrame(() => {
    $("#sec-sports")?.scrollIntoView({ block: "start" });
    document.querySelector(".sp-rail .on")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
}
function sportsRail(sel) {
  const leagues = cfg.sports.leagues.filter((x) => LEAGUES[x.key]);
  const favs = [];
  for (const L of leagues) if (!LEAGUES[L.key].kind) for (const ab of L.teams || []) favs.push({ key: L.key, ab });
  // when a league is open, its favourites come first in the team part of the row
  const curLg = sel.type === "lg" || sel.type === "tm" ? sel.key : "";
  favs.sort((a, b) => (b.key === curLg) - (a.key === curLg));
  const live = (k) => (data.sports.find((r) => r.L.key === k)?.events || []).some((e) => e.state === "in");
  const teamLive = (k, ab) => (data.sports.find((r) => r.L.key === k)?.events || []).some((e) => e.state === "in" && e.teams?.some((t) => t.abbr === ab));
  const item = (v, on, icon, label, isLive, cls = "") => `<button class="spr ${cls} ${on ? "on" : ""}" data-sprail="${esc(v)}">${icon}<span>${esc(label)}</span>${isLive ? `<i class="spr-live"></i>` : ""}</button>`;
  const allBtn = item("all", sel.type === "all", `<span class="spr-ic">${ic("layout-grid")}</span>`, "All", leagues.some((x) => live(x.key)));
  const lgBtns = leagues.map((x) => item(`lg:${x.key}`, sel.type === "lg" && sel.key === x.key, `<span class="spr-ic">${leagueBadge(x.key)}</span>`, LEAGUES[x.key].name, live(x.key))).join("");
  const tmBtns = favs.map((f) => {
    const t = (teamCache[f.key] || []).find((x) => x.abbr === f.ab);
    return item(`tm:${f.key}|${f.ab}`, sel.type === "tm" && sel.key === f.key && sel.ab === f.ab, t?.logo ? `<img class="spr-logo" src="${esc(t.logo)}" alt="">` : `<span class="spr-ic spr-ab">${esc(f.ab)}</span>`, t?.short || f.ab, teamLive(f.key, f.ab), curLg && f.key !== curLg ? "dim" : "");
  }).join("");
  return `<div class="sp-rail" role="tablist" aria-label="Leagues and teams">${allBtn}${lgBtns}${tmBtns ? `<span class="spr-sep" aria-hidden="true"></span>${tmBtns}` : `<button class="spr add" data-open-settings="sports"><span class="spr-ic">${ic("plus")}</span><span>Teams</span></button>`}</div>`;
}
// ---------- Team hub: pick a favourite team, see everything about it (like a team page in the ESPN / theScore apps)
const HUB_TABS = [["home", "Overview"], ["sched", "Schedule"], ["news", "News"], ["table", "Standings"], ["roster", "Roster"]];
// Team names/logos for the dropdown: load each followed league's team list once, then redraw.
let teamNamesBusy = false;
async function ensureTeamNames() {
  if (teamNamesBusy) return;
  const need = cfg.sports.leagues.filter((L) => schedTeams(L).length && LEAGUES[L.key] && !LEAGUES[L.key].kind && !teamCache[L.key]);
  if (!need.length) return;
  teamNamesBusy = true;
  await Promise.all(need.map(async (L) => { try { teamCache[L.key] = await fetchTeams(LEAGUES[L.key].path); } catch { teamCache[L.key] = []; } }));
  teamNamesBusy = false;
  renderSports();
}
// The league you're looking at (picked under Leagues); favourites are shown for that league only.
function curLeague() {
  const k = cfg.sports.newsLeague;
  return k && k !== "all" && LEAGUES[k] && !LEAGUES[k].kind && cfg.sports.leagues.some((x) => x.key === k && (x.teams || []).length) ? k : "";
}
function hubTeams(scoped = true) {
  const out = [];
  const only = scoped ? curLeague() : "";
  for (const L of cfg.sports.leagues) {
    const m = LEAGUES[L.key];
    if (!m || m.kind) continue;
    if (only && L.key !== only) continue;
    for (const ab of L.teams || []) out.push({ key: L.key, ab, fav: true });
  }
  return out;
}
function hubCurrent() {
  const list = hubTeams();
  const [key, ab] = (cfg.sports.hub || "").split("|");
  return list.find((t) => t.key === key && t.ab === ab) || list[0] || null;
}
// Top switch: Favorites (your teams, one page each) or Leagues (scores, schedules, standings and news by league)
if (cfg.sports && cfg.sports.main === "fav") { cfg.sports.main = "leagues"; }
function sportsMain() {
  if (!hubTeams(false).length) return "leagues";
  return cfg.sports.main === "fav" ? "fav" : "leagues";
}
function sportsMainBar(main) {
  const n = hubTeams().length;
  if (!hubTeams(false).length) return "";
  const lg = curLeague();
  return `<div class="sp-main seg" role="tablist"><button data-spmain="leagues" class="${main === "leagues" ? "on" : ""}">${ic("trophy", "xs")} Leagues</button><button data-spmain="fav" class="${main === "fav" ? "on" : ""}">★ Favorites <small>${lg ? esc(LEAGUES[lg].name) : n}</small></button></div>`;
}
// Favorites: which league's favourites to show
function favLeagueChips() {
  const ls = cfg.sports.leagues.filter((x) => LEAGUES[x.key] && !LEAGUES[x.key].kind && (x.teams || []).length);
  if (ls.length < 2) return "";
  const cur = curLeague() || "all";
  return `<div class="fav-scope">${[["all", "All leagues"], ...ls.map((x) => [x.key, LEAGUES[x.key].name])].map(([k, l]) => `<button data-favlg="${k}" class="${cur === k ? "on" : ""}">${k === "all" ? "" : leagueBadge(k)} ${esc(l)}</button>`).join("")}</div>`;
}
const teamName = (key, ab, short) => { const t = (teamCache[key] || []).find((x) => x.abbr === ab); return (short ? t?.short : t?.name) || ab; };
function teamHubBar() {
  const list = hubTeams();
  if (!list.length) return "";
  const cur = hubCurrent();
  const v = cur ? `${cur.key}|${cur.ab}` : "";
  const opt = (t) => `<option value="${esc(t.key)}|${esc(t.ab)}" ${v === `${t.key}|${t.ab}` ? "selected" : ""}>${t.fav ? "★ " : ""}${esc(teamName(t.key, t.ab))}</option>`;
  const byLeague = [...new Set(list.map((t) => t.key))].map((k) => `<optgroup label="${esc(LEAGUES[k].name)}">${list.filter((t) => t.key === k).map(opt).join("")}</optgroup>`).join("");
  if (!cur) return "";
  const logo = (teamCache[cur.key] || []).find((x) => x.abbr === cur.ab)?.logo;
  return `<div class="hub-bar"><button class="hub-nav" data-hub-step="-1" aria-label="Previous team" ${list.length > 1 ? "" : "disabled"}>${ic("chevron-left")}</button>
    <label class="sch-sel hub-sel">${logo ? `<img src="${esc(logo)}" alt="">` : ic(cur ? "trophy" : "layout-grid", "xs")}<select data-hub aria-label="Favorites">
      ${byLeague}
    </select>${ic("chevron-down", "xs")}</label>
    <button class="hub-nav" data-hub-step="1" aria-label="Next team" ${list.length > 1 ? "" : "disabled"}>${ic("chevron-right")}</button></div>`;
}
const hubInfoCache = {};
async function loadTeamInfo(key, ab) {
  const id = await teamIdFor(key, ab);
  if (!id) throw new Error("no team");
  const ck = `${key}|${id}`;
  if (hubInfoCache[ck] && Date.now() - hubInfoCache[ck].at < 10 * 60e3) return hubInfoCache[ck].d;
  const path = LEAGUES[key].path;
  const d = await espnOrProxy(`${ESPN}${path}/teams/${id}`, `/api/sports?path=${path}&kind=team&team=${id}`);
  hubInfoCache[ck] = { at: Date.now(), d };
  return d;
}
function favLeaguesRow() {
  const ls = cfg.sports.leagues.filter((x) => LEAGUES[x.key]);
  if (!ls.length) return "";
  return `<div class="fav-lgs"><span>Leagues</span>${ls.map((x) => `<button data-lgpage="${x.key}|scores">${leagueBadge(x.key)} ${esc(LEAGUES[x.key].name)}</button>`).join("")}</div>`;
}
function renderTeamHub(body, hubBar) {
  const cur = hubCurrent();
  const { key, ab } = cur;
  const meta = LEAGUES[key];
  const L = cfg.sports.leagues.find((x) => x.key === key);
  const tab = HUB_TABS.some(([v]) => v === cfg.sports.hubTab) ? cfg.sports.hubTab : "home";
  const t = (teamCache[key] || []).find((x) => x.abbr === ab);
  const head = `<div class="hub-head" id="hubHead">${t?.logo ? `<img src="${esc(t.logo)}" alt="">` : `<span class="hub-ph">${esc(ab)}</span>`}<div><b>${esc(t?.name || ab)}</b><small id="hubSub">${leagueBadge(key)} ${esc(meta.name)}</small></div>
    <button class="hub-lg" data-hub-league="${esc(key)}" title="Open the ${esc(meta.name)} page">${esc(meta.name)} ${ic("chevron-right", "xs")}</button></div>`;
  const tabs = `<div class="hub-tabs" role="tablist">${HUB_TABS.map(([v, l]) => `<button role="tab" data-hub-tab="${v}" class="${tab === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  let inner = "";
  if (tab === "home") inner = `<div id="hubGames">${hubGamesHTML(key, ab)}</div>
      <h5 class="sch-day hub-h">Latest news <button class="linkish" data-hub-tab="news">All news ${ic("chevron-right", "xs")}</button></h5><div id="hubNews">${skeleton(3)}</div>
      <h5 class="sch-day hub-h">Standings <button class="linkish" data-hub-tab="table">Full standings ${ic("chevron-right", "xs")}</button></h5><div id="hubTable">${skeleton(3)}</div>
      <div id="hubLinks"></div>`;
  else if (tab === "sched") inner = `<div class="sch-team" data-sched-team="${esc(key)}|${esc(ab)}">${skeleton(6)}</div>`;
  else if (tab === "news") inner = `<div data-news-key="${esc(key)}|${esc(ab)}">${skeleton(5)}</div>`;
  else if (tab === "table") inner = `<div data-table-key="${esc(key)}" data-lb="table">${skeleton(6)}</div>`;
  else inner = `<div id="hubRoster">${skeleton(8)}</div>`;
  body.innerHTML = hubBar + `<div class="hub">${head}${tabs}<div class="hub-body">${inner}</div></div>`;
  updateBadges();
  fillTeamHub(key, ab, tab);
}
function hubGamesHTML(key, ab) {
  const row = (data.sports || []).find((r) => r.L.key === key);
  const evs = (row?.events || []).filter((e) => e.teams?.some((t) => t.abbr === ab)).sort((a, b) => new Date(a.date) - new Date(b.date));
  const live = evs.filter((e) => e.state === "in"), last = evs.filter((e) => e.state === "post").at(-1), next = evs.find((e) => e.state === "pre");
  gameHTML.path = LEAGUES[key].path;
  const card = (label, e) => `<h5 class="sch-day hub-h">${label}</h5>${gameHTML(e, [ab])}`;
  const out = [...live.map((e) => card("Live now", e)), last && !live.length ? card("Last game", last) : "", next ? card("Next game", next) : ""].join("");
  return out || `<div class="empty" id="hubNoGames">No games in the past or next week.</div>`;
}
async function fillTeamHub(key, ab, tab) {
  const path = LEAGUES[key].path;
  // header: record and place in the standings
  loadTeamInfo(key, ab).then((d) => {
    const tm = d.team || {};
    const rec = tm.record?.items?.find((i) => i.type === "total")?.summary || tm.record?.items?.[0]?.summary;
    const sub = $("#hubSub");
    if (sub) sub.innerHTML = `${leagueBadge(key)} ${[rec, tm.standingSummary].filter(Boolean).map(esc).join(" · ") || esc(LEAGUES[key].name)}`;
    if (tm.color) $("#hubHead")?.style.setProperty("--team", `#${tm.color}`);
    const links = $("#hubLinks");
    if (links) {
      const want = (tm.links || []).filter((l) => /clubhouse|schedule|roster|stats|tickets/i.test((l.rel || []).join(" ") + " " + l.text)).slice(0, 4);
      links.innerHTML = want.length ? `<div class="hub-links">${want.map((l) => `<a class="chip" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.text === "Clubhouse" ? "ESPN team page" : l.text)} ${ic("external-link", "xs")}</a>`).join("")}</div>` : "";
    }
    // fill in the next game from the team feed when it's beyond the scoreboard window
    const g = $("#hubGames");
    if (g && $("#hubNoGames") && tm.nextEvent?.length) { gameHTML.path = path; g.innerHTML = `<h5 class="sch-day hub-h">Next game</h5>` + trimEvents({ events: tm.nextEvent }).map((e) => gameHTML(e, [ab])).join(""); }
  }).catch(() => {});
  if (tab === "sched") return fillTeamSchedules();
  if (tab === "news") return fillSportsNews();
  if (tab === "table") return fillTables();
  if (tab === "home") {
    loadSportsNews(key, ab).then((items) => { const el = $("#hubNews"); if (el) el.innerHTML = items.length ? `<div class="spn-list">${items.slice(0, 3).map((a) => sportsNewsItem(a)).join("")}</div>` : `<div class="empty">No recent headlines.</div>`; })
      .catch(() => { const el = $("#hubNews"); if (el) el.innerHTML = `<div class="err">Couldn't load headlines right now.</div>`; });
    loadTable(key, stLevels(key)[0]?.[0] || "").then((groups) => {
      const el = $("#hubTable"); if (!el) return;
      const g = groups.find((x) => x.entries.some((e) => e.team?.abbreviation === ab));
      el.innerHTML = g ? miniTableHTML(key, g, ab) : `<div class="empty">Standings aren't available right now.</div>`;
    }).catch(() => { const el = $("#hubTable"); if (el) el.innerHTML = `<div class="err">Couldn't load standings right now.</div>`; });
    return;
  }
  if (tab === "roster") {
    const el = $("#hubRoster");
    try {
      const id = await teamIdFor(key, ab);
      const d = await espnOrProxy(`${ESPN}${path}/teams/${id}/roster`, `/api/sports?path=${path}&kind=roster&team=${id}`);
      if (!el.isConnected) return;
      const raw = d.athletes || [];
      const groups = raw.length && raw[0].items ? raw.map((g) => ({ name: g.position ? String(g.position).replace(/^./, (c) => c.toUpperCase()) : "", items: g.items })) : [{ name: "", items: raw }];
      const posName = (a) => a.position?.abbreviation || a.position?.name || "";
      el.innerHTML = groups.filter((g) => g.items?.length).map((g) => `${g.name ? `<h5 class="sch-day">${esc(g.name)}</h5>` : ""}<div class="roster">${g.items.map((a) => `<div class="ro"><span class="ro-n">${esc(a.jersey ?? "")}</span>${a.headshot?.href ? `<img src="${esc(a.headshot.href)}" alt="" loading="lazy">` : `<span class="lb-noimg"></span>`}<span class="ro-who"><b>${esc(a.displayName || a.fullName)}</b><small>${[posName(a), a.age ? `Age ${a.age}` : "", a.displayHeight].filter(Boolean).map(esc).join(" · ")}</small></span>${a.injuries?.length ? `<span class="inj-st">${esc(a.injuries[0].status || "Injured")}</span>` : ""}</div>`).join("")}</div>`).join("") || `<div class="empty">Roster isn't available right now.</div>`;
    } catch { if (el?.isConnected) el.innerHTML = `<div class="err">Couldn't load the roster right now.</div>`; }
  }
}
function miniTableHTML(key, g, ab) {
  const sport = LEAGUES[key].path.split("/")[0];
  const stat = (e, n) => e.stats?.find((s) => s.name === n)?.displayValue ?? "";
  const num = (e, n) => Number(e.stats?.find((s) => s.name === n)?.value ?? 0);
  const sk = sport === "hockey" || sport === "soccer" ? "points" : "winPercent";
  const cols = sport === "hockey" ? [["wins", "W"], ["losses", "L"], ["otLosses", "OTL"], ["points", "PTS"]] : sport === "soccer" ? [["wins", "W"], ["ties", "D"], ["losses", "L"], ["points", "PTS"]] : [["wins", "W"], ["losses", "L"], ["winPercent", "PCT"], ["gamesBehind", "GB"]];
  const rows = [...g.entries].sort((a, b) => num(b, sk) - num(a, sk));
  return `<div class="st-wrap"><table class="st-table"><thead><tr><th>#</th><th class="tl">${esc(g.name)}</th>${cols.map(([, h]) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((e, i) => `<tr class="${e.team?.abbreviation === ab ? "mine" : ""}"><td>${i + 1}</td><td class="tl">${e.team?.logos?.[0]?.href ? `<img src="${esc(e.team.logos[0].href)}" alt="">` : ""}${esc(e.team?.shortDisplayName || e.team?.displayName)}</td>${cols.map(([n]) => `<td>${esc(stat(e, n))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

// ---------- Leaders
const leaderCache = {};
async function loadLeaders(key) {
  if (leaderCache[key] && Date.now() - leaderCache[key].at < 60 * 60e3) return leaderCache[key].cats;
  const d = await api(`/api/sports?path=${LEAGUES[key].path}&kind=leaders`);
  const cats = d.categories || [];
  leaderCache[key] = { at: Date.now(), cats };
  return cats;
}
function lbList(rows, mine, fmt) {
  return `<ol class="lb-list">${rows.map((r, i) => `<li class="${mine.includes(r.team) ? "mine" : ""}"><span class="lb-n">${i + 1}</span>${r.img ? `<img src="${esc(r.img)}" alt="" loading="lazy">` : `<span class="lb-noimg"></span>`}<span class="lb-who">${esc(r.name)}${r.sub ? ` <small>${esc(r.sub)}</small>` : ""}</span><b class="lb-v">${esc(fmt ? fmt(r) : r.value)}</b></li>`).join("")}</ol>`;
}
function catChips(key, cats, cur) {
  return `<div class="lb-cats">${cats.map((c) => `<button class="chip ${c.name === cur ? "sel" : ""}" data-lbcat="${esc(key)}|${esc(c.name)}">${esc(c.label)}</button>`).join("")}</div>`;
}
function playerLeadersHTML(key, cats) {
  const mine = cfg.sports.leagues.find((x) => x.key === key)?.teams || [];
  const cur = cats.find((c) => c.name === cfg.sports.lbCat?.[`p-${key}`]) || cats[0];
  return catChips(`p-${key}`, cats, cur.name) +
    lbList(cur.leaders.slice(0, 10).map((l) => ({ name: l.name, sub: l.team, team: l.team, img: l.headshot, value: l.value })), mine);
}
// Team leaders come from the standings: best record, most wins, best offence/defence, goal difference, hottest streak.
function teamLeadersHTML(key, groups) {
  const L = LEAGUES[key];
  const mine = cfg.sports.leagues.find((x) => x.key === key)?.teams || [];
  const sport = L.path.split("/")[0];
  const pts = sport === "hockey" || sport === "soccer";
  const unit = sport === "hockey" || sport === "soccer" ? "goals" : sport === "baseball" ? "runs" : "points";
  const seen = new Set();
  const teams = groups.flatMap((g) => g.entries).filter((e) => e.team && !seen.has(e.team.id || e.team.abbreviation) && seen.add(e.team.id || e.team.abbreviation));
  const v = (e, ...names) => { for (const n of names) { const s = e.stats?.find((x) => x.name === n); if (s && s.value != null && !isNaN(s.value)) return { value: Number(s.value), display: s.displayValue ?? String(s.value) }; } return null; };
  const defs = [
    ["record", pts ? "Most points" : "Best record", (e) => pts ? v(e, "points") : v(e, "winPercent"), -1],
    ["wins", "Most wins", (e) => v(e, "wins"), -1],
    ["offense", `Most ${unit} scored`, (e) => v(e, "pointsFor", "avgPointsFor"), -1],
    ["defense", `Fewest ${unit} allowed`, (e) => v(e, "pointsAgainst", "avgPointsAgainst"), 1],
    ["diff", `Best ${unit === "points" ? "point" : unit === "runs" ? "run" : "goal"} differential`, (e) => v(e, "differential", "pointDifferential"), -1],
    ["streak", "Hottest streak", (e) => v(e, "streak"), -1],
  ];
  const cats = defs.map(([name, label, get, dir]) => {
    const rows = teams.map((e) => ({ e, s: get(e) })).filter((r) => r.s);
    if (rows.length < 3) return null;
    rows.sort((a, b) => dir * (a.s.value - b.s.value));
    return { name, label, leaders: rows.slice(0, 10).map(({ e, s }) => ({ name: e.team.shortDisplayName || e.team.displayName, team: e.team.abbreviation, img: e.team.logos?.[0]?.href, value: name === "diff" && s.value > 0 && !String(s.display).startsWith("+") ? `+${s.display}` : s.display, sub: (() => { const w = v(e, "wins"), l = v(e, "losses"); return w && l ? `${w.display}–${l.display}` : ""; })() })) };
  }).filter(Boolean);
  if (!cats.length) return `<div class="empty">Team leaders aren't available right now.</div>`;
  const cur = cats.find((c) => c.name === cfg.sports.lbCat?.[`t-${key}`]) || cats[0];
  return catChips(`t-${key}`, cats, cur.name) + lbList(cur.leaders, mine);
}
// Scores, Schedule and News: By league (one league only) or By team (one team only). The pick is shared across the three views.
function byState(view) {
  const leagues = cfg.sports.leagues.filter((x) => LEAGUES[x.key] && (view !== "news" || !isListKind(LEAGUES[x.key])));
  const mode = cfg.sports.newsMode === "team" ? "team" : "league";
  const allTeams = [];
  for (const L of leagues) if (!LEAGUES[L.key].kind) for (const ab of schedTeams(L)) allTeams.push({ key: L.key, ab, fav: (L.teams || []).includes(ab) });
  const allowAllLeagues = view === "scores" || mode === "team", allowMine = view !== "sched";
  let lg = cfg.sports.newsLeague;
  if (!(lg === "all" && allowAllLeagues) && !leagues.some((x) => x.key === lg)) lg = allowAllLeagues ? "all" : leagues[0]?.key;
  // By team: only the chosen league's teams (or every league's with "All my leagues")
  const teamLeagues = leagues.filter((x) => !LEAGUES[x.key].kind && schedTeams(x).length);
  if (mode === "team" && lg !== "all" && !teamLeagues.some((x) => x.key === lg)) lg = "all";
  const teams = mode === "team" && lg !== "all" ? allTeams.filter((t) => t.key === lg) : allTeams;
  let tm = cfg.sports.newsTeam || "";
  if (!((tm === "mine" && allowMine && teams.length > 1) || teams.some((t) => `${t.key}|${t.ab}` === tm))) tm = teams.length > 1 && allowMine ? "mine" : teams[0] ? `${teams[0].key}|${teams[0].ab}` : "";
  return { leagues, teams, mode, lg, tm, allowAllLeagues, allowMine, teamLeagues };
}
function byBarHTML(view, st) {
  const { leagues, teams, mode, lg, tm, allowAllLeagues, allowMine } = st;
  const modeBar = `<div class="seg news-mode">${[["league", "By league", "trophy"], ["team", "By team", "star"]].map(([v, l, i]) => `<button data-newsmode="${v}" class="${mode === v ? "on" : ""}">${ic(i, "xs")} ${l}</button>`).join("")}</div>`;
  if (mode === "league") {
    return modeBar + `<div class="sch-bar"><label class="sch-sel">${lg === "all" ? ic("layout-grid", "xs") : leagueBadge(lg)}<select data-newsleague aria-label="League">${allowAllLeagues ? `<option value="all" ${lg === "all" ? "selected" : ""}>All my leagues</option>` : ""}${leagues.map((x) => `<option value="${x.key}" ${x.key === lg ? "selected" : ""}>${esc(LEAGUES[x.key].name)}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label></div>`;
  }
  if (!teams.length) return modeBar + `<div class="empty">No favorite teams yet. <button class="linkish" data-open-settings="sports">Pick your teams</button></div>`;
  const groups = [...new Set(teams.map((t) => t.key))].map((k) => `<optgroup label="${esc(LEAGUES[k].name)}">${teams.filter((t) => t.key === k).map((t) => `<option value="${t.key}|${t.ab}" ${tm === `${t.key}|${t.ab}` ? "selected" : ""}>${t.fav ? "★ " : ""}${esc(teamName(t.key, t.ab))}</option>`).join("")}</optgroup>`).join("");
  const logo = tm && tm !== "mine" ? (teamCache[tm.split("|")[0]] || []).find((x) => x.abbr === tm.split("|")[1])?.logo : "";
  const lgPick = st.teamLeagues.length > 1 ? `<div class="sch-bar"><label class="sch-sel">${lg === "all" ? ic("layout-grid", "xs") : leagueBadge(lg)}<select data-newsleague aria-label="League">${`<option value="all" ${lg === "all" ? "selected" : ""}>All my leagues</option>`}${st.teamLeagues.map((x) => `<option value="${x.key}" ${x.key === lg ? "selected" : ""}>${esc(LEAGUES[x.key].name)}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label></div>` : "";
  return modeBar + lgPick + `<div class="sch-bar"><label class="sch-sel">${logo ? `<img class="sel-logo" src="${esc(logo)}" alt="">` : ic("star", "xs")}<select data-newsteam aria-label="Team">${allowMine && teams.length > 1 ? `<option value="mine" ${tm === "mine" ? "selected" : ""}>${lg === "all" ? "All my teams" : `All my ${esc(LEAGUES[lg].name)} teams`}</option>` : ""}${groups}<option value="__add">＋ Add or remove teams…</option></select>${ic("chevron-down", "xs")}</label></div>`;
}
function renderByView(body, seg, view) {
  const st = byState(view);
  if (!st.leagues.length) { body.innerHTML = seg + `<div class="empty">Follow a league in Customize → Sports.</div>`; return true; }
  // "All my leagues" scores, and "All my teams" scores, use the original multi-league board
  if (view === "scores" && ((st.mode === "league" && st.lg === "all") || (st.mode === "team" && (st.tm === "mine" || !st.tm)))) return false;
  const bar = byBarHTML(view, st);
  if (st.mode === "team" && !st.teams.length) { body.innerHTML = seg + bar; updateBadges(); return true; }
  let label, inner, after;
  if (st.mode === "league") {
    const key = st.lg, meta = LEAGUES[key];
    const row = data.sports.find((r) => r.L.key === key) || { L: cfg.sports.leagues.find((x) => x.key === key), events: [] };
    const L = row.L;
    label = view === "news" ? `${meta.name} news` : view === "sched" ? `${meta.name} schedule` : `${meta.name} scores`;
    if (row.error) inner = `<div class="err">Couldn't load ${esc(meta.name)} right now — will retry.</div>`;
    else if (view === "scores") inner = leagueScoresHTML(key, row.events || []);
    else if (view === "sched") { inner = leagueSchedHTML(L, row.events || [], "all").replace(/<div class="sch-bar">[\s\S]*?<\/label><\/div>/, ""); after = fillTeamSchedules; }
    else { inner = `<div data-news-key="${key}|all">${skeleton(5)}</div>`; after = fillSportsNews; }
  } else {
    if (st.tm === "mine") { label = st.lg === "all" ? "All my teams" : `All my ${LEAGUES[st.lg].name} teams`; inner = `<div id="forYou" data-lg="${st.lg === "all" ? "" : st.lg}">${skeleton(5)}</div>`; after = fillSportsNews; }
    else {
      const [key, ab] = st.tm.split("|");
      const nm = teamName(key, ab);
      label = view === "news" ? `${nm} news` : view === "sched" ? `${nm} schedule` : `${nm} scores`;
      if (view === "scores") inner = hubGamesHTML(key, ab) + `<button class="lg-more sch-exp" data-newsview="sched">${ic("calendar", "xs")} Full season schedule</button>`;
      else if (view === "sched") { inner = `<div class="sch-team" data-sched-team="${esc(key)}|${esc(ab)}">${skeleton(6)}</div>`; after = fillTeamSchedules; }
      else { inner = `<div data-news-key="${esc(key)}|${esc(ab)}">${skeleton(5)}</div>`; after = fillSportsNews; }
    }
  }
  body.innerHTML = seg + bar + `<div class="news-pane"><h5 class="sch-day">${esc(label)}</h5>${inner}</div>`;
  updateBadges();
  after?.();
  return true;
}
function renderSportsAlt(body, seg, view) {
  if ((view === "news" || view === "sched") && renderByView(body, seg, view)) return;
  const tiles = data.sports.map(({ L, events, error }) => {
    const meta = LEAGUES[L.key];
    if (!meta) return "";
    const liveN = (events || []).filter((e) => e.state === "in").length;
    if (view === "news") {
      if (isListKind(meta)) return "";
      const sel = newsSel(L);
      const sub = sel === "all" ? `${meta.name} headlines` : "Team news";
      return leagueTile(L, sportsNewsPicker(L, sel) + `<div data-news-key="${L.key}|${esc(sel)}">${skeleton(4)}</div>`, sub, liveN);
    }
    if (view === "sched") {
      const sub = meta.kind === "golf" ? "Tournament calendar" : isListKind(meta) || schedSel(L) === "all" ? "Next 7 days" : "Team schedule";
      return leagueTile(L, error && meta.kind !== "golf" ? `<div class="err">Couldn't load ${meta.name} right now.</div>` : leagueSchedHTML(L, events), sub, liveN);
    }
    if (meta.kind === "golf") return leagueTile(L, events?.length ? events.map(golfHTML).join("") : `<div class="empty">No ${meta.name} event this week.</div>`, "Leaderboard", liveN);
    if (meta.kind === "event") return leagueTile(L, `<div class="empty">Standings aren't available here yet.</div>${eventLinks(meta.tour)}`, "Standings", liveN);
    if (meta.kind === "cricket") return leagueTile(L, `<div class="empty">Cricket standings vary by series — open a match scorecard from Scores for the table.</div>`, "Standings", liveN);
    const lv = cfg.sports.lbView?.[L.key] || "table";
    const tabs = `<div class="seg lb-seg">${[["table", "Table"], ["teams", "Team leaders"], ["players", "Player leaders"]].map(([v, l]) => `<button data-lbview="${L.key}|${v}" class="${lv === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
    const sub = lv === "table" ? (stLevels(L.key).find(([v]) => v === stLevel(L.key))?.[1] || "Standings") : lv === "teams" ? "Who's leading" : "Stat leaders";
    return leagueTile(L, tabs + `<div data-table-key="${L.key}" data-lb="${lv}">${skeleton(5)}</div>`, sub, liveN);
  }).join("");
  const forYou = view === "news" && data.sports.some(({ L }) => (L.teams || []).length && LEAGUES[L.key] && !LEAGUES[L.key].kind)
    ? `<div class="league fy"><div class="league-h fy-h"><span class="lg-name">${ic("sparkles")} For you</span><small>Latest on your favourite teams</small></div><div class="league-body" id="forYou">${skeleton(4)}</div></div>` : "";
  body.innerHTML = seg + `<div class="leagues">${forYou}${tiles}</div>`;
  updateBadges();
  if (view === "sched") fillTeamSchedules(); else if (view === "news") fillSportsNews(); else fillTables();
}

// ============================================================ news
function parseFeed(xml, feed) {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("Unreadable feed");
  const nodes = [...doc.getElementsByTagName("item"), ...doc.getElementsByTagName("entry")];
  return nodes.slice(0, 40).map((n) => {
    const get = (tag) => n.getElementsByTagName(tag)[0]?.textContent?.trim() || "";
    const strip = (s) => {
      const d = new DOMParser().parseFromString(s, "text/html");
      return (d.body.textContent || "").replace(/\s+/g, " ").trim();
    };
    let link = get("link");
    if (!/^https?:/.test(link)) {
      const l = [...n.getElementsByTagName("link")].find((x) => !x.getAttribute("rel") || x.getAttribute("rel") === "alternate");
      link = l?.getAttribute("href") || "";
    }
    const src = get("source");
    const srcUrl = n.getElementsByTagName("source")[0]?.getAttribute("url") || "";
    let title = strip(get("title"));
    if (src && title.endsWith(` - ${src}`)) title = title.slice(0, -(src.length + 3));
    const descRaw = get("description") || get("summary") || get("content");
    let img =
      n.getElementsByTagName("media:thumbnail")[0]?.getAttribute("url") ||
      [...n.getElementsByTagName("media:content")].find((m) => (m.getAttribute("medium") || m.getAttribute("type") || "image").startsWith("image"))?.getAttribute("url") ||
      [...n.getElementsByTagName("enclosure")].find((m) => (m.getAttribute("type") || "").startsWith("image"))?.getAttribute("url") ||
      (descRaw.match(/<img[^>]+src=["']([^"']+)/i) || [])[1] ||
      "";
    if (img && !/^https:/.test(img)) img = "";
    const ds = get("pubDate") || get("published") || get("updated") || get("dc:date");
    const ts = ds ? Date.parse(ds) : NaN;
    return {
      title,
      link,
      source: src || feed.name,
      site: (() => { try { return new URL(srcUrl || (/news\.google\./.test(link) ? "" : link)).hostname.replace(/^www\./, ""); } catch { return ""; } })(),
      feed: feed.name,
      ts: isNaN(ts) ? 0 : ts,
      img,
      desc: strip(descRaw).slice(0, 260),
    };
  });
}

async function loadNews() {
  const body = $("#news-body");
  if (!body) return;
  const cats = cfg.news.categories.filter((c) => c.on);
  if (!cats.length) { body.innerHTML = emptyState("No news categories turned on.", "news"); return; }
  if (!activeNews || !cats.some((c) => c.id === activeNews)) activeNews = cats[0].id;
  // load active first so the visible tab fills quickly
  const order = [cats.find((c) => c.id === activeNews), ...cats.filter((c) => c.id !== activeNews)];
  const first = loadCategory(order[0]).then(renderNews);
  await first;
  await Promise.all(order.slice(1).map(loadCategory));
  renderNews();
  stamp("news", Object.values(data.news).some((d) => d.stale));
  updateGlance();
}

async function loadCategory(cat) {
  if (cat.id === "realestate") { await Promise.all([loadRE(), loadRates()]); return; }
  const feeds = cat.feeds.filter((f) => f.on);
  const results = await Promise.all(
    feeds.map(async (f) => {
      try {
        const xml = await api(`/api/feed?url=${encodeURIComponent(f.url)}`, true);
        return { items: parseFeed(xml, f) };
      } catch (e) {
        return { error: f.name, items: [] };
      }
    })
  );
  const seen = new Set();
  const items = results
    .flatMap((r) => r.items)
    .filter((i) => i.title && i.link)
    .filter((i) => {
      const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .filter((i) => !i.ts || i.ts > Date.now() - 4 * 86400e3)
    .sort((a, b) => b.ts - a.ts);
  const errors = results.filter((r) => r.error).map((r) => r.error);
  const prev = data.news[cat.id];
  if (!items.length && errors.length && prev?.items?.length) {
    data.news[cat.id] = { ...prev, errors, stale: true };
    return;
  }
  data.news[cat.id] = { items, errors, empty: !feeds.length };
}

const teamNameFor = (key, ab) => { const t = (teamCache[key] || []).find((x) => x.abbr === ab); return t?.name ? t.name.split(" ").slice(-1)[0] : ab; };
// News → Sports → one league: ESPN's news for that league (or one of your teams) plus matching headlines from your own sources
async function fillNewsLeague(key, saveBtn) {
  const el = $("#nlBody"); if (!el) return;
  const team = (cfg.news.sportsTeam && (cfg.sports.leagues.find((L) => L.key === key)?.teams || []).includes(cfg.news.sportsTeam)) ? cfg.news.sportsTeam : "";
  let espn = [];
  try { espn = (await loadSportsNews(key, team || "all")).map((a) => ({ title: a.title, link: a.link, desc: a.desc, img: a.img, source: a.plus ? "ESPN+" : "ESPN", ts: Date.parse(a.date || 0) || 0 })); } catch {}
  // your own feeds: anything from a feed tied to this league, or naming the league or its teams
  const lgName = LEAGUES[key].name;
  const teamNames = team ? [teamNameFor(key, team) || team] : (teamCache[key] || []).map((t) => (t.name || "").split(" ").slice(-1)[0]).filter((n) => n && n.length > 3);
  const words = team ? teamNames : [lgName, key.toUpperCase(), ...teamNames];
  const re = new RegExp(`\\b(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "i");
  const espnRss = { ncaaf: "ncf", ncaam: "ncb", pga: "golf", lpga: "golf", mls: "soccer", epl: "soccer", ucl: "soccer", laliga: "soccer", seriea: "soccer", bundesliga: "soccer", ligue1: "soccer" }[key] || key;
  const feeds = (cfg.news.categories.find((c) => c.id === "sports")?.feeds || []);
  const leagueFeed = new Set(feeds.filter((f) => f.auto === "league" && f.league === espnRss && !team).map((f) => f.name));
  const own = (data.news.sports?.items || []).filter((i) => leagueFeed.has(i.feed) || re.test(`${i.title} ${i.desc || ""}`));
  const seen = new Set();
  let items = [...espn, ...own].filter((i) => { const k = (i.title || "").toLowerCase().replace(/\W+/g, " ").trim(); if (!i.link || seen.has(k) || seen.has(i.link)) return false; seen.add(k); seen.add(i.link); return true; }).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  const q = newsFilter.toLowerCase();
  if (q) items = items.filter((i) => `${i.title} ${i.source} ${i.desc || ""}`.toLowerCase().includes(q));
  if (!$("#nlBody")) return;
  const limit = newsLimit.sports || cfg.news.perCategory;
  const name = team ? teamNameFor(key, team) || team : lgName;
  el.innerHTML = items.length ? `<div class="news-wrap">${items.slice(0, limit).map((i) => `<div class="item"><div>
      <a class="t" href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.title)}</a>
      <div class="meta">${esc(i.source)}${i.ts ? ` · ${ago(i.ts)}` : ""}${saveBtn(i)}</div></div>${thumbHTML(i)}</div>`).join("")}</div>` +
    (items.length > limit ? `<div class="more"><button class="btn sm" data-more="1">Show more (${items.length - limit})</button></div>` : "")
    : `<div class="empty">${q ? "No headlines match your filter." : `No ${esc(name)} news right now.`}</div>`;
  setTimeout(fillArticleImages, 50);
}
function renderNews() {
  if (activeNews === "realestate" && document.activeElement?.closest?.(".re [data-mort-box], #reNewArea")) return;
  const body = $("#news-body");
  if (!body) return;
  const cats = cfg.news.categories.filter((c) => c.on);
  const savedTab = (cfg.saved || []).length ? `<button data-news="__saved" class="${activeNews === "__saved" ? "on" : ""}">${ic("bookmark", "xs")} Saved<span class="dot">${cfg.saved.length}</span></button>` : "";
  if (activeNews === "__saved" && !savedTab) activeNews = cats[0]?.id;
  const tabs = cats
    .map((c) => {
      const d = data.news[c.id];
      const fresh = d ? d.items.filter((i) => i.ts > prevVisit).length : 0;
      return `<button data-news="${c.id}" class="${c.id === activeNews ? "on" : ""}">${esc(c.name)}${fresh ? `<span class="dot" title="New since your last visit">${fresh}</span>` : ""}</button>`;
    })
    .join("");
  const d = activeNews === "__saved" ? { items: cfg.saved, errors: [] } : data.news[activeNews];
  const isRE = activeNews === "realestate";
  const isSaved = (link) => (cfg.saved || []).some((x) => x.link === link);
  const saveBtn = (i) => `<button class="save-btn ${isSaved(i.link) ? "on" : ""}" data-save="${esc(i.link)}" title="${isSaved(i.link) ? "Remove from Saved" : "Save for later"}" aria-label="Save for later">${ic(isSaved(i.link) ? "bookmark-check" : "bookmark")}</button>`;
  let list;
  const nl = activeNews === "sports" ? cfg.news.sportsLeague || "" : "";
  if (nl && !LEAGUES[nl]) cfg.news.sportsLeague = "";
  if (nl && LEAGUES[nl]) list = `<div id="nlBody">${skeleton(6)}</div>`;
  else if (isRE) list = renderREHTML(saveBtn);
  else if (!d) list = skeleton(6);
  else if (d.empty) list = emptyState("No feeds in this category.", "news");
  else {
    const q = newsFilter.toLowerCase();
    const src = newsSource[activeNews] || "";
    let items = src ? d.items.filter((i) => i.feed === src) : d.items;
    if (q) items = items.filter((i) => (i.title + " " + i.source + " " + i.desc).toLowerCase().includes(q));
    const limit = newsLimit[activeNews] || cfg.news.perCategory;
    const shown = items.slice(0, limit);
    const heroIdx = q ? -1 : shown.findIndex((i, idx) => idx < 4 && imgFor(i));
    const hero = heroIdx >= 0 ? shown.splice(heroIdx, 1)[0] : null;
    const newDot = (i) => (i.ts > prevVisit ? `<span class="new" title="New since last visit"></span>` : "");
    list =
      `<div class="news-wrap">` +
      (hero
        ? `<a class="hero" href="${esc(hero.link)}" target="_blank" rel="noopener"><img src="${esc(imgFor(hero))}" alt="" loading="lazy" onerror="this.remove()">
            <div><div class="meta">${newDot(hero)}${esc(hero.source)} · ${ago(hero.ts)}${saveBtn(hero)}</div><h3>${esc(hero.title)}</h3><p>${esc(hero.desc)}</p></div></a>`
        : "") +
      shown
        .map(
          (i) => `<div class="item"><div>
            <a class="t" href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.title)}</a>
            <div class="meta">${newDot(i)}${esc(i.source)}${i.ts ? ` · ${ago(i.ts)}` : ""}${saveBtn(i)}</div></div>
            ${thumbHTML(i)}</div>`
        )
        .join("") +
      `</div>` +
      (items.length > limit ? `<div class="more"><button class="btn sm" data-more="1">Show more (${items.length - limit})</button></div>` : "") +
      (!items.length ? `<div class="empty">${q ? "No headlines match your filter." : "No headlines right now."}</div>` : "") +
      (d.errors.length ? `<div class="err">${d.errors.length === 1 ? "One source" : `${d.errors.length} sources`} didn't load just now (${esc(d.errors.slice(0, 4).join(", "))}${d.errors.length > 4 ? "…" : ""}). Daily HQ will try again on the next refresh.</div>` : "");
  }
  const hadFocus = document.activeElement?.id === "newsFilter";
  const catCfg = activeNews === "__saved" ? null : cats.find((c) => c.id === activeNews);
  const feedsOn = (catCfg?.feeds || []).filter((f) => f.on);
  const srcSel = newsSource[activeNews] || "";
  const srcChips = !isRE && feedsOn.length > 1
    ? `<div class="src-chips"><button data-src="" class="${!srcSel ? "on" : ""}">All sources</button>${feedsOn.map((f) => `<button data-src="${esc(f.name)}" class="${srcSel === f.name ? "on" : ""}">${esc(f.name.replace(/^Topic: /, ""))}</button>`).join("")}</div>`
    : "";
  // Sports: pick a league (and optionally one of your teams in it)
  let lgBar = "";
  if (activeNews === "sports") {
    const mine = [...new Set(cfg.sports.leagues.map((L) => L.key).filter((k) => LEAGUES[k] && !isListKind(LEAGUES[k])))];
    const others = Object.keys(LEAGUES).filter((k) => !mine.includes(k) && !isListKind(LEAGUES[k]));
    const sel = LEAGUES[nl] ? nl : "";
    const myTeams = sel ? cfg.sports.leagues.find((L) => L.key === sel)?.teams || [] : [];
    const tm = cfg.news.sportsTeam || "";
    lgBar = `<div class="nl-bar"><button data-nl="" class="${!sel ? "on" : ""}">All sports</button>${mine.map((k) => `<button data-nl="${k}" class="${sel === k ? "on" : ""}">${leagueBadge(k, "nl-logo")} ${esc(LEAGUES[k].name)}</button>`).join("")}${others.length ? `<label class="nl-more ${others.includes(sel) ? "on" : ""}"><select data-nlmore aria-label="More leagues"><option value="">${others.includes(sel) ? esc(LEAGUES[sel].name) : "More leagues"}</option>${others.map((k) => `<option value="${k}">${LEAGUES[k].icon} ${esc(LEAGUES[k].name)}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label>` : ""}</div>
      ${myTeams.length ? `<div class="src-chips nl-teams"><button data-nlteam="" class="${!tm ? "on" : ""}">All ${esc(LEAGUES[sel].name)}</button>${myTeams.map((ab) => `<button data-nlteam="${esc(ab)}" class="${tm === ab ? "on" : ""}">${esc(teamNameFor(sel, ab) || ab)}</button>`).join("")}</div>` : ""}`;
  }
  body.innerHTML = `<div class="tabs">${tabs}${savedTab}</div>
    ${lgBar}${nl ? "" : srcChips}
    <div class="news-tools"><input id="newsFilter" type="search" placeholder="Filter headlines…  ( / )" value="${esc(newsFilter)}"></div>
    ${list}`;
  setTimeout(fillArticleImages, 50);
  if (nl && LEAGUES[nl]) fillNewsLeague(nl, saveBtn);
  updateBadges();
  if (hadFocus) { const f = $("#newsFilter"); f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
}

// ============================================================ weather
// WMO weather code -> [day icon, night icon, label]  (icons: Meteocons by Bas Milius, MIT)
const WMO = {
  0: ["clear-day", "clear-night", "Clear"], 1: ["partly-cloudy-day", "partly-cloudy-night", "Mostly clear"],
  2: ["partly-cloudy-day", "partly-cloudy-night", "Partly cloudy"], 3: ["overcast", "overcast", "Overcast"],
  45: ["fog", "fog", "Fog"], 48: ["fog", "fog", "Icy fog"],
  51: ["drizzle", "drizzle", "Light drizzle"], 53: ["drizzle", "drizzle", "Drizzle"], 55: ["drizzle", "drizzle", "Heavy drizzle"],
  56: ["sleet", "sleet", "Freezing drizzle"], 57: ["sleet", "sleet", "Freezing drizzle"],
  61: ["rain", "rain", "Light rain"], 63: ["rain", "rain", "Rain"], 65: ["rain", "rain", "Heavy rain"],
  66: ["sleet", "sleet", "Freezing rain"], 67: ["sleet", "sleet", "Freezing rain"],
  71: ["snow", "snow", "Light snow"], 73: ["snow", "snow", "Snow"], 75: ["snow", "snow", "Heavy snow"], 77: ["snow", "snow", "Snow grains"],
  80: ["partly-cloudy-day-rain", "partly-cloudy-night-rain", "Showers"], 81: ["partly-cloudy-day-rain", "partly-cloudy-night-rain", "Showers"],
  82: ["rain", "rain", "Heavy showers"], 85: ["partly-cloudy-day-snow", "partly-cloudy-night-snow", "Snow showers"],
  86: ["snow", "snow", "Snow showers"], 95: ["thunderstorms-day-rain", "thunderstorms-rain", "Thunderstorm"],
  96: ["thunderstorms-rain", "thunderstorms-rain", "Storm & hail"], 99: ["thunderstorms-rain", "thunderstorms-rain", "Storm & hail"],
};
// returns [<img> icon html, label]
const wmo = (c, day = 1) => {
  const w = WMO[c] || ["not-available", "not-available", "—"];
  const name = day ? w[0] : w[1];
  return [`<img class="wxi" src="${wxSrc(name)}" alt="${w[2]}" title="${w[2]}" loading="lazy">`, w[2]];
};

// ---------- "right now" = what's actually happening, not just the forecast model
// 1) a nearby official station's observation (NWS / Environment Canada) if it's recent,
// 2) otherwise rain or snow the radar-driven 15-minute data says is falling now,
// 3) otherwise the forecast model.
function obsToCode(t) {
  t = (t || "").toLowerCase();
  if (/thunder|t-storm|tstorm/.test(t)) return 95;
  if (/freezing (rain|drizzle)|ice pellets|sleet/.test(t)) return /drizzle/.test(t) ? 56 : 66;
  if (/snow|flurr|blizzard/.test(t)) return /heavy|blizzard/.test(t) ? 75 : /light|flurr/.test(t) ? 71 : 73;
  if (/drizzle/.test(t)) return /heavy/.test(t) ? 55 : /light/.test(t) ? 51 : 53;
  if (/rain|shower|precip/.test(t)) return /heavy/.test(t) ? 65 : /light/.test(t) ? 61 : 63;
  if (/fog|mist|haze|smoke/.test(t)) return 45;
  if (/overcast/.test(t)) return 3;
  if (/mostly cloudy|cloudy/.test(t)) return /partly/.test(t) ? 2 : 3;
  if (/partly|mostly sunny|mostly clear|few clouds|scattered clouds/.test(t)) return /mostly (sunny|clear)|few/.test(t) ? 1 : 2;
  if (/clear|sunny|fair/.test(t)) return 0;
  return null;
}
function wxApplyNow(d, obs, F) {
  const cur = d.current;
  if (!cur) return;
  cur._model = { code: cur.weather_code, temp: cur.temperature_2m };
  const m = d.minutely_15;
  // precipitation falling now (mm in the current 15-min block / last hour)
  let nowMm = cur.precipitation || 0, nowSnow = cur.snowfall || 0;
  if (m?.time?.length) {
    const ni = Math.max(0, m.time.findIndex((t) => t > cur.time) - 1);
    nowMm = Math.max(nowMm, m.precipitation[ni] || 0);
    nowSnow = Math.max(nowSnow, m.snowfall?.[ni] || 0);
    // heavy rain due within ~30 min usually arrives early or the timing is off by a block — treat it as here
    const soon = Math.max(m.precipitation[ni + 1] || 0, m.precipitation[ni + 2] || 0);
    if (soon >= 1 && nowMm < 0.1) { nowMm = soon; nowSnow = Math.max(m.snowfall?.[ni + 1] || 0, m.snowfall?.[ni + 2] || 0); cur._arriving = true; }
  }
  const fresh = obs?.text && obs.time && Date.now() - new Date(obs.time) < 100 * 60e3;
  const oc = fresh ? obsToCode(obs.text) : null;
  if (oc != null) {
    cur.weather_code = oc; cur._src = `Observed${obs.station ? ` at ${obs.station}` : ""} ${hm(obs.time)}`; cur._obs = obs.text;
    if (obs.tempC != null && Number.isFinite(+obs.tempC)) cur.temperature_2m = F ? +obs.tempC * 9 / 5 + 32 : +obs.tempC;
  }
  // radar-driven precip beats a "cloudy" reading from either source
  if (nowMm >= 0.1 && ![51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99].includes(cur.weather_code)) {
    cur.weather_code = nowSnow > 0 ? (nowSnow >= 1 ? 75 : 73) : nowMm >= 2 ? 65 : nowMm >= 0.5 ? 63 : 61;
    cur._src = cur._arriving ? "Live rain data (moving in now)" : "Live rain data";
  }
  cur._src ||= "Forecast model";
  // what's next in the coming 2-3 hours
  if (m?.time?.length) {
    const ni = Math.max(0, m.time.findIndex((t) => t > cur.time) - 1);
    const wet = (k) => (m.precipitation[k] || 0) >= 0.1;
    const heavy = Math.max(...m.precipitation.slice(ni, ni + 6).map((x) => x || 0)) >= 2.5;
    const raining = wet(ni) || [61, 63, 65, 80, 81, 82, 51, 53, 55, 71, 73, 75].includes(cur.weather_code);
    const kind = (k) => ((m.snowfall?.[k] || 0) > 0 ? "Snow" : "Rain");
    let note = "";
    if (raining || cur._arriving) { const k0 = cur._arriving ? ni + 1 : ni; const stop = m.time.findIndex((t, k) => k > k0 && !wet(k) && !wet(k + 1)); note = `${heavy ? "Heavy " + kind(k0).toLowerCase() : kind(k0)}${cur._arriving ? " moving in now" : ""}${stop > 0 ? ` — easing around ${hm(m.time[stop])}` : ", continuing for the next few hours"}`; }
    else { const start = m.time.findIndex((t, k) => k > ni && wet(k)); if (start > 0) note = `${kind(start)} starting around ${hm(m.time[start])}`; }
    cur._next = note;
  }
}

async function loadWeather() {
  const body = $("#weather-body");
  if (!body) return;
  const cities = cfg.weather.cities;
  if (!cities.length) { body.innerHTML = emptyState("No cities yet.", "weather"); return; }
  const F = cfg.units === "F";
  const prevW = Object.fromEntries((data.weather || []).map((w) => [w.c.name, w]));
  data.weather = await Promise.all(
    cities.map(async (c) => {
      const alertsP = api(`/api/alerts?lat=${c.lat}&lon=${c.lon}`).then((d) => d.alerts).catch(() => prevW[c.name]?.alerts || []);
      const u = new URL("https://api.open-meteo.com/v1/forecast");
      Object.entries({
        latitude: c.lat, longitude: c.lon, timezone: "auto", forecast_days: 7,
        current: "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,is_day,precipitation,rain,showers,snowfall",
        minutely_15: "precipitation,snowfall", forecast_minutely_15: 12, past_minutely_15: 1,
        hourly: "temperature_2m,precipitation_probability,weather_code,is_day",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max",
        temperature_unit: F ? "fahrenheit" : "celsius", wind_speed_unit: F ? "mph" : "kmh",
      }).forEach(([k, v]) => u.searchParams.set(k, v));
      const aqP = api(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${c.lat}&longitude=${c.lon}&current=us_aqi`).then((d) => d.current?.us_aqi ?? null).catch(() => prevW[c.name]?.aqi ?? null);
      const obsP = api(`/api/obs?lat=${c.lat}&lon=${c.lon}`).then((d) => d.obs).catch(() => prevW[c.name]?.obs || null);
      try { const d = await api(u), obs = await obsP; wxApplyNow(d, obs, F); return { c, d, obs, alerts: await alertsP, aqi: await aqP }; }
      catch (e) { const p = prevW[c.name]; return p?.d ? { ...p, c, stale: true, alerts: await alertsP } : { c, error: e.message }; }
    })
  );
  renderWeather();
  loadPower();
  stamp("weather", data.weather.some((w) => w.stale || w.error));
  updateGlance();
}

function renderWeather() {
  const body = $("#weather-body");
  if (!body) return;
  if (!data.weather.length) return;
  const F = cfg.units === "F";
  const wind = F ? "mph" : "km/h";
  body.innerHTML = `<div class="wx-list">${data.weather
    .map(({ c, d, error, alerts, aqi }, idx) => {
      if (error) return `<div class="wx"><div class="wx-city">${esc(c.name)}</div><div class="err">Weather unavailable</div></div>`;
      const cur = d.current, dl = d.daily, hr = d.hourly;
      const [ico, desc] = wmo(cur.weather_code, cur.is_day);
      // hourly from the current hour (times are local to the city)
      const nowIdx = Math.max(0, hr.time.findIndex((t) => t >= cur.time.slice(0, 13)));
      const hours = hr.time.slice(nowIdx, nowIdx + 12).map((t, i) => {
        const j = nowIdx + i;
        const hh = Number(t.slice(11, 13));
        const lbl = i === 0 ? "Now" : `${hh % 12 || 12}${hh < 12 ? "a" : "p"}`;
        return `<div class="wx-h">${lbl}${wmo(i === 0 ? cur.weather_code : hr.weather_code[j], hr.is_day[j])[0]}<b>${Math.round(i === 0 ? cur.temperature_2m : hr.temperature_2m[j])}°</b>${hr.precipitation_probability[j] >= 20 ? `<span class="rp">${hr.precipitation_probability[j]}%</span>` : "&nbsp;"}</div>`;
      });
      const lo = Math.min(...dl.temperature_2m_min), hi = Math.max(...dl.temperature_2m_max);
      const days = dl.time.map((t, i) => {
        const name = i === 0 ? "Today" : new Date(t + "T12:00").toLocaleDateString([], { weekday: "short" });
        const a = ((dl.temperature_2m_min[i] - lo) / (hi - lo || 1)) * 100, b = ((dl.temperature_2m_max[i] - lo) / (hi - lo || 1)) * 100;
        return `<div class="wx-d"><span>${name}</span><span>${wmo(dl.weather_code[i])[0]}</span><span class="lo">${Math.round(dl.temperature_2m_min[i])}°</span>
          <div class="bar"><i style="left:${a}%;right:${100 - b}%"></i></div><span>${Math.round(dl.temperature_2m_max[i])}°</span></div>`;
      });
      const sun = (s) => { const hh = +s.slice(11, 13); return `${hh % 12 || 12}:${s.slice(14, 16)} ${hh < 12 ? "AM" : "PM"}`; };
      const sev = (a) => (["extreme", "severe"].includes(a.severity) ? "sev-high" : a.severity === "moderate" ? "sev-mid" : "sev-low");
      const alertHTML = (alerts || [])
        .slice(0, 2)
        .map((a) => `<a class="wx-alert ${sev(a)}" href="${esc(a.url)}" target="_blank" rel="noopener" title="${esc(a.headline || a.event)} — ${esc(a.source)}">${ic("triangle-alert")} <b>${esc(a.event)}</b>${a.ends ? ` · until ${esc(when(a.ends))}` : ""}</a>`)
        .join("");
      return `<div class="wx ${alerts?.length ? "has-alert" : ""} " data-wx="${idx}" data-wx-name="${esc(c.name)}" role="button" tabindex="0" aria-label="${esc(c.name)} — open full forecast">
        ${alertHTML}${powerBanner(c)}
        <div class="wx-top"><div class="wx-ico">${ico}</div>
          <span class="wx-chev wx-more" aria-hidden="true">${ic("chevron-right")}</span>
          <div><div class="wx-city">${esc(c.name)}</div><div class="wx-temp">${Math.round(cur.temperature_2m)}°</div></div>
          <div class="wx-right"><div><b>${esc(cur._obs && obsToCode(cur._obs) === cur.weather_code ? cur._obs : desc)}</b></div>
            ${cur._next ? `<div class="wx-next">${ic(/starting/.test(cur._next) ? "umbrella" : "clock")} ${esc(cur._next)}</div>` : ""}
            <div>H ${Math.round(dl.temperature_2m_max[0])}° · L ${Math.round(dl.temperature_2m_min[0])}° · Feels ${Math.round(cur.apparent_temperature)}°</div>
            <div class="wx-stats"><span title="Wind">${ic("wind")}${Math.round(cur.wind_speed_10m)} ${wind}</span><span title="Humidity">${ic("droplets")}${cur.relative_humidity_2m}%</span><span title="Chance of rain today">${ic("umbrella")}${dl.precipitation_probability_max[0] ?? 0}%</span></div>
            ${powerLine(c)}
            <div class="wx-stats">${aqi != null ? `<span class="aq ${aqiCls(aqi)}" title="US Air Quality Index: ${aqiLabel(aqi)}">AQI ${Math.round(aqi)}</span>` : ""}${dl.uv_index_max?.[0] != null ? `<span class="uv" title="UV index today: ${uvLabel(dl.uv_index_max[0])}">UV ${Math.round(dl.uv_index_max[0])}</span>` : ""}</div>
          </div></div>
        <div class="wx-hours">${hours.join("")}</div>
        <div class="wx-days">${days.join("")}<div class="meta">${ic("sunrise")} ${sun(dl.sunrise[0])} · ${ic("sunset")} ${sun(dl.sunset[0])}${cur._src ? ` · <span class="wx-src">Now: ${esc(cur._src)}</span>` : ""}</div></div>
      </div>`;
    })
    .join("")}</div><div class="meta" style="justify-content:center;margin-top:8px">Tap a city for hour-by-hour, 10-day, radar and details · Alerts: NWS (US) & Environment Canada</div>`;
  updateBadges();
}


// ---------- City weather detail (tap a city): hour-by-hour, 10-day, detail tiles, air quality, alerts, radar
const wxDetail = { c: null, w: null, d: null, aq: null, day: -1 };
const compass = (deg) => ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"][Math.round(((deg % 360) + 360) % 360 / 22.5) % 16];
const fmtHour = (t) => { const h = +t.slice(11, 13); return `${h % 12 || 12}${h < 12 ? "am" : "pm"}`; };
const fmtClock = (t) => { const h = +t.slice(11, 13); return `${h % 12 || 12}:${t.slice(14, 16)} ${h < 12 ? "AM" : "PM"}`; };
function moonPhase(date = new Date()) {
  const lp = 2551443, newMoon = Date.UTC(1970, 0, 7, 20, 35) / 1000;
  const phase = (((date.getTime() / 1000 - newMoon) % lp) + lp) % lp / lp; // 0..1
  const names = [["🌑", "New moon"], ["🌒", "Waxing crescent"], ["🌓", "First quarter"], ["🌔", "Waxing gibbous"], ["🌕", "Full moon"], ["🌖", "Waning gibbous"], ["🌗", "Last quarter"], ["🌘", "Waning crescent"]];
  const [e, n] = names[Math.round(phase * 8) % 8];
  return { e, n, lit: Math.round((1 - Math.cos(phase * 2 * Math.PI)) / 2 * 100) };
}
async function openWxDetail(idx) {
  const w = (data.weather || [])[idx];
  if (!w || w.error) return;
  Object.assign(wxDetail, { c: w.c, w, d: null, aq: null, day: -1 });
  openModal(`${ic("map-pin")} ${esc(w.c.name)}`, `<div id="wxDet">${wxHeroHTML()}${skeleton(8)}</div>`);
  $("#modal").classList.add("sheet-full");
  const F = cfg.units === "F";
  const u = new URL("https://api.open-meteo.com/v1/forecast");
  Object.entries({
    latitude: w.c.lat, longitude: w.c.lon, timezone: "auto", forecast_days: 10,
    current: "temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m,relative_humidity_2m,dew_point_2m,pressure_msl,cloud_cover,precipitation",
    hourly: "temperature_2m,apparent_temperature,precipitation_probability,precipitation,snowfall,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m,relative_humidity_2m,uv_index,visibility,pressure_msl,cloud_cover",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_sum,snowfall_sum,precipitation_probability_max,precipitation_hours,sunrise,sunset,daylight_duration,uv_index_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant",
    temperature_unit: F ? "fahrenheit" : "celsius", wind_speed_unit: F ? "mph" : "kmh", precipitation_unit: F ? "inch" : "mm",
  }).forEach(([k, v]) => u.searchParams.set(k, v));
  const aqU = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${w.c.lat}&longitude=${w.c.lon}&current=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide&hourly=us_aqi&forecast_days=2&timezone=auto`;
  const [d, aq] = await Promise.all([api(u).catch(() => null), api(aqU).catch(() => null)]);
  if (wxDetail.c !== w.c) return; // user moved on
  wxDetail.d = d; wxDetail.aq = aq;
  drawWxDetail();
}
function wxHeroHTML() {
  const { w } = wxDetail;
  const cur = w.d.current, dl = w.d.daily;
  const [ico, desc] = wmo(cur.weather_code, cur.is_day);
  const sev = (a) => (["extreme", "severe"].includes(a.severity) ? "sev-high" : a.severity === "moderate" ? "sev-mid" : "sev-low");
  const alerts = (w.alerts || []).map((a) => `<details class="wxd-alert ${sev(a)}"><summary>${ic("triangle-alert")} <b>${esc(a.event)}</b>${a.ends ? ` · until ${esc(when(a.ends))}` : ""}</summary>
    ${a.headline ? `<p><b>${esc(a.headline)}</b></p>` : ""}${a.description ? `<p>${esc(a.description).replace(/\n{2,}/g, "</p><p>").replace(/\n/g, " ")}</p>` : ""}${a.instruction ? `<p><b>What to do:</b> ${esc(a.instruction)}</p>` : ""}
    <p class="muted">${esc(a.source || "")}${a.url ? ` · <a href="${esc(a.url)}" target="_blank" rel="noopener">Full alert ${ic("external-link", "xs")}</a>` : ""}</p></details>`).join("");
  return `<div class="wxd-hero"><div class="wxd-ico">${ico}</div><div class="wxd-temp">${Math.round(cur.temperature_2m)}°</div>
    <div class="wxd-desc">${esc(cur._obs && obsToCode(cur._obs) === cur.weather_code ? cur._obs : desc)}</div>
    <div class="wxd-hl">H ${Math.round(dl.temperature_2m_max[0])}° · L ${Math.round(dl.temperature_2m_min[0])}° · Feels like ${Math.round(cur.apparent_temperature)}°</div>
    ${cur._next ? `<div class="wx-next">${ic(/starting/.test(cur._next) ? "umbrella" : "clock")} ${esc(cur._next)}</div>` : ""}</div>${alerts}`;
}
function tempChart(vals, labels) {
  if (vals.length < 2) return "";
  const W = 64 * vals.length, H = 56, min = Math.min(...vals), max = Math.max(...vals), rng = max - min || 1;
  const x = (i) => i * 64 + 32, y = (v) => 10 + (1 - (v - min) / rng) * (H - 20);
  const pts = vals.map((v, i) => `${x(i)},${y(v).toFixed(1)}`).join(" ");
  return `<svg class="wxd-chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="tg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    <polygon points="${x(0)},${H} ${pts} ${x(vals.length - 1)},${H}" fill="url(#tg)"/><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2"/>${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v).toFixed(1)}" r="2.5" fill="var(--accent)"/>`).join("")}</svg>`;
}
// ============================================================ power outages (by the utility that serves each city)
const POWER = [
  { re: /manalapan/i, name: "JCP&L", full: "Jersey Central Power & Light", live: { state: "nj", county: "Monmouth", town: "Manalapan Township" },
    map: "https://outages.firstenergycorp.com/nj.html", report: "https://www.firstenergycorp.com/outages_help.html", phone: "1-888-544-4877", sms: "Text OUT to 544487", alerts: "https://www.firstenergycorp.com/outages_help/outage_alerts.html", logo: "firstenergycorp.com" },
  { re: /mississauga/i, name: "Alectra", full: "Alectra Utilities", map: "https://experience.arcgis.com/experience/8371de586076441192a1fa7058816c00",
    report: "https://alectrautilities.com/report-outage", phone: "1-833-253-2872", note: "Press 1 for outages", x: "https://x.com/AlectraNews", logo: "alectrautilities.com" },
];
const powerFor = (c) => POWER.find((u) => u.re.test(c?.name || ""));
data.power = data.power || {};
async function loadPower() {
  const jobs = (data.weather || []).map(({ c }) => ({ c, u: powerFor(c) })).filter(({ u }) => u?.live);
  await Promise.all(jobs.map(async ({ c, u }) => {
    const prev = data.power[c.name];
    if (prev && Date.now() - prev.at < 10 * 60e3) return;
    try { data.power[c.name] = { at: Date.now(), ...(await api(`/api/extras?kind=power&state=${u.live.state}&county=${encodeURIComponent(u.live.county)}&town=${encodeURIComponent(u.live.town)}`)) }; }
    catch { data.power[c.name] = { at: Date.now(), error: true }; }
  }));
  if (jobs.length) { renderWeather(); if ($("#wxDet")) drawWxDetail(); queueToday?.(); }
}
// one row on each city card: status + a button straight to the utility's outage map (same for every city)
function powerLine(c) {
  const u = powerFor(c); if (!u) return "";
  const p = data.power[c.name];
  let st = `<span>${esc(u.name)}</span>`, cls = "";
  if (u.live) {
    if (!p) st = `<span>Checking ${esc(u.name)}…</span>`;
    else if (p.error) st = `<span>${esc(u.name)} · check the map</span>`;
    else if (p.out) { st = `<b>${p.out.toLocaleString()} out</b> <span>· ${esc(u.name)}</span>`; cls = "out"; }
    else { st = `<b>No outages</b> <span>· ${esc(u.name)}</span>`; cls = "ok"; }
  }
  return `<div class="wx-pow ${cls}">${ic("zap", "xs")} Power: ${st}<a class="wx-pow-btn" href="${esc(u.map)}" target="_blank" rel="noopener">Outage map ${ic("external-link", "xs")}</a></div>`;
}
// red banner on the card when customers are out
function powerBanner(c) {
  const u = powerFor(c), p = data.power[c.name];
  if (!u || !p || p.error || !p.out) return "";
  return `<a class="wx-alert sev-mid wx-powout" href="${esc(p.url || u.map)}" target="_blank" rel="noopener">${ic("zap")} <b>Power outage</b> · ${p.out.toLocaleString()} customer${p.out === 1 ? "" : "s"} out${p.pct ? ` (${esc(p.pct)})` : ""}${p.etr ? ` · back by ${esc(p.etr.slice(11).replace(/^0/, ""))}` : ""}</a>`;
}
// full block in the city's detail sheet
function powerHTML(c) {
  const u = powerFor(c); if (!u) return "";
  const p = data.power[c.name];
  const status = u.live ? (p && !p.error ? `<div class="pw-stat ${p.out ? "out" : "ok"}"><b>${p.out ? `${p.out.toLocaleString()} customers out` : "No outages reported"}</b><span>${p.served ? `${p.pct || "0%"} of ${p.served.toLocaleString()} customers in ${esc(u.live.town.replace(/ Township$/, ""))}` : ""}${p.cause ? ` · Cause: ${esc(p.cause)}` : ""}${p.etr ? ` · Estimated restoration ${esc(p.etr)}` : ""}${p.updated ? ` · Updated ${esc(p.updated.slice(11))}` : ""}</span></div>` : `<div class="pw-stat"><span>${p?.error ? "Live status unavailable right now — check the map." : "Checking…"}</span></div>`) : `<div class="pw-stat"><span>${esc(u.full)} shares outages on its live map.</span></div>`;
  const lk = (href, icon, label, sub) => `<a class="res-opt" href="${href}" ${href.startsWith("tel:") ? "" : 'target="_blank" rel="noopener"'}>${icon}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</span></a>`;
  return `<h5 class="sch-day">Power outages <small>${esc(u.full)}</small></h5>${status}<div class="res-opts pw-links">
    ${lk(u.map, `<img src="https://www.google.com/s2/favicons?domain=${u.logo}&sz=64" alt="" onerror="this.style.visibility='hidden'">`, "Outage map", "Live map of current outages")}
    ${p?.url ? lk(p.url, ic("map-pin"), `${esc(u.live.town.replace(/ Township$/, ""))} town page`, "Cause, crews and restoration time") : ""}
    ${lk(u.report, ic("triangle-alert"), "Report an outage", "Online")}
    ${lk(`tel:${u.phone.replace(/\D/g, "")}`, ic("phone"), `Call ${u.phone}`, u.sms || u.note || "")}
    ${u.alerts ? lk(u.alerts, ic("bell"), "Get outage texts", "Sign up for alerts from JCP&L") : ""}
    ${u.x ? lk(u.x, ic("newspaper"), "@AlectraNews on X", "Updates during big outages") : ""}
  </div>`;
}
// Local weather stories for a city: the town first, then its state/province (Google News)
const WX_WORDS = /weather|storm|snow|rain|flood|wind|forecast|cold|heat|ice|icy|freez|thunder|tornado|hurricane|blizzard|nor'?easter|power outage|outages|winter|temperature|fog|hail|advisory|warning|watch|squall|frost|wildfire|smoke|air quality|drought/i;
const CA_PROV = /\b(ON|QC|BC|AB|MB|SK|NS|NB|NL|PE|YT|NT|NU|Ontario|Quebec|British Columbia|Alberta|Manitoba|Saskatchewan|Nova Scotia|New Brunswick|Newfoundland|Prince Edward Island)\b/;
const wxNewsCache = {};
async function fillWxNews(c) {
  const el = $("#wxNews"); if (!el || !c) return;
  const [town, region = ""] = c.name.split(",").map((x) => x.trim());
  const cc = CA_PROV.test(region) || /canada/i.test(c.name) ? "CA" : "US";
  const key = c.name;
  let items = wxNewsCache[key] && Date.now() - wxNewsCache[key].at < 20 * 60e3 ? wxNewsCache[key].items : null;
  if (!items) {
    const q1 = `"${town}" (weather OR storm OR snow OR rain OR flooding OR forecast OR "power outage")`;
    const q2 = `${region || town} weather when:3d`;
    const [a, b] = await Promise.all([fetchFeedItems([["Google News", gnewsCC(q1, cc)]], false), region ? fetchFeedItems([["Google News", gnewsCC(q2, cc)]], false) : Promise.resolve([])]);
    const seen = new Set();
    items = [...a.map((i) => ({ ...i, local: true })), ...b]
      .filter((i) => WX_WORDS.test(`${i.title} ${i.desc || ""}`))
      .filter((i) => !i.ts || i.ts > Date.now() - 7 * 86400e3)
      .filter((i) => { const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60); return !seen.has(k) && seen.add(k); })
      .sort((x, y) => (y.local - x.local) || (y.ts || 0) - (x.ts || 0))
      .slice(0, 12);
    wxNewsCache[key] = { at: Date.now(), items };
  }
  const el2 = $("#wxNews"); if (!el2 || wxDetail?.c?.name !== key) return;
  const more = `https://news.google.com/search?q=${encodeURIComponent(`${town} ${region} weather`)}&hl=en-${cc}&gl=${cc}`;
  el2.innerHTML = items.length
    ? `<div class="wxn-list">${items.slice(0, 6).map((i) => `<a class="wxn" href="${esc(i.link)}" target="_blank" rel="noopener"><b>${esc(i.title)}</b><small>${esc(i.source || "")}${i.ts ? ` · ${ago(i.ts)}` : ""}${i.local ? "" : ` · ${esc(region)}`}</small></a>`).join("")}</div><a class="wxn-more" href="${esc(more)}" target="_blank" rel="noopener">More weather news for ${esc(town)} ${ic("external-link", "xs")}</a>`
    : `<div class="empty">No recent weather stories for ${esc(town)}. <a href="${esc(more)}" target="_blank" rel="noopener">Search Google News</a></div>`;
}
function drawWxDetail() {
  const box = $("#wxDet");
  if (!box) return;
  const { d, aq, w, c } = wxDetail;
  const F = cfg.units === "F";
  const wind = F ? "mph" : "km/h", pu = F ? "in" : "mm";
  if (!d) { box.innerHTML = wxHeroHTML() + `<div class="err">Couldn't load the detailed forecast right now.</div>`; return; }
  const cur = d.current, hr = d.hourly, dl = d.daily;
  const nowIdx = Math.max(0, hr.time.findIndex((t) => t >= cur.time.slice(0, 13)));
  // hour-by-hour: next 48h, or the chosen day
  let from = nowIdx, to = nowIdx + 48, title = "Next 48 hours";
  if (wxDetail.day >= 0) { const day = dl.time[wxDetail.day]; from = hr.time.findIndex((t) => t.startsWith(day)); to = from + 24; if (wxDetail.day === 0) from = nowIdx; title = wxDetail.day === 0 ? "Rest of today" : new Date(day + "T12:00").toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }); }
  const idx = [...Array(Math.max(0, to - from)).keys()].map((k) => from + k).filter((j) => j < hr.time.length);
  const hrs = idx.map((j, k) => {
    const isNow = j === nowIdx && wxDetail.day <= 0;
    const t = hr.time[j];
    const newDay = k > 0 && t.slice(11, 13) === "00";
    const pp = hr.precipitation_probability[j], amt = hr.precipitation[j];
    return `<div class="wxd-h ${newDay ? "nd" : ""}">${newDay ? `<i class="wxd-day">${esc(new Date(t.slice(0, 10) + "T12:00").toLocaleDateString([], { weekday: "short" }))}</i>` : ""}<span class="t">${isNow ? "Now" : fmtHour(t)}</span>${wmo(isNow ? w.d.current.weather_code : hr.weather_code[j], hr.is_day[j])[0]}<span class="rp">${pp >= 10 ? `${pp}%` : "&nbsp;"}</span><span class="amt">${amt >= (F ? 0.01 : 0.1) ? `${F ? amt.toFixed(2) : amt.toFixed(1)}${pu}` : "&nbsp;"}</span><span class="wd">${ic("wind", "xs")}${Math.round(hr.wind_speed_10m[j])}</span></div>`;
  }).join("");
  const chart = tempChart(idx.map((j, k) => (j === nowIdx && wxDetail.day <= 0 ? w.d.current.temperature_2m : hr.temperature_2m[j])), []);
  const temps = idx.map((j) => `<span>${Math.round(j === nowIdx && wxDetail.day <= 0 ? w.d.current.temperature_2m : hr.temperature_2m[j])}°</span>`).join("");
  // 10-day
  const lo = Math.min(...dl.temperature_2m_min), hi = Math.max(...dl.temperature_2m_max);
  const days = dl.time.map((t, i) => {
    const name = i === 0 ? "Today" : new Date(t + "T12:00").toLocaleDateString([], { weekday: "short" });
    const a = ((dl.temperature_2m_min[i] - lo) / (hi - lo || 1)) * 100, b = ((dl.temperature_2m_max[i] - lo) / (hi - lo || 1)) * 100;
    const pp = dl.precipitation_probability_max[i], snow = dl.snowfall_sum?.[i] || 0, rain = dl.precipitation_sum[i] || 0;
    return `<button class="wxd-d ${wxDetail.day === i ? "on" : ""}" data-wxday="${i}"><span class="n">${name}<small>${esc(new Date(t + "T12:00").toLocaleDateString([], { month: "numeric", day: "numeric" }))}</small></span><span class="i">${wmo(dl.weather_code[i])[0]}${pp >= 20 ? `<small>${pp}%</small>` : ""}</span>
      <span class="lo">${Math.round(dl.temperature_2m_min[i])}°</span><span class="bar"><i style="left:${a}%;right:${100 - b}%"></i></span><span class="hi">${Math.round(dl.temperature_2m_max[i])}°</span></button>
      ${wxDetail.day === i ? `<div class="wxd-dsum">${[pp >= 10 ? `${pp}% chance of ${snow > 0 ? "snow" : "rain"}` : "Dry", rain >= (F ? 0.01 : 0.1) ? `${snow > 0 ? `${snow.toFixed(1)} ${F ? "in" : "cm"} snow` : `${F ? rain.toFixed(2) : rain.toFixed(1)} ${pu}`}` : "", `Wind ${compass(dl.wind_direction_10m_dominant[i])} up to ${Math.round(dl.wind_speed_10m_max[i])} ${wind} (gusts ${Math.round(dl.wind_gusts_10m_max[i])})`, `UV ${Math.round(dl.uv_index_max[i] ?? 0)}`, `Sunrise ${fmtClock(dl.sunrise[i])} · Sunset ${fmtClock(dl.sunset[i])}`].filter(Boolean).map(esc).join(" · ")}</div>` : ""}`;
  }).join("");
  // detail tiles
  const j = nowIdx;
  const vis = hr.visibility?.[j];
  const visTxt = vis == null ? "—" : F ? `${(vis / 1609).toFixed(vis >= 16090 ? 0 : 1)} mi` : `${(vis / 1000).toFixed(vis >= 10000 ? 0 : 1)} km`;
  const pr = cur.pressure_msl, pr3 = hr.pressure_msl?.[Math.max(0, j - 3)];
  const trend = pr3 == null ? "" : pr - pr3 > 1 ? "Rising" : pr3 - pr > 1 ? "Falling" : "Steady";
  const prTxt = F ? `${(pr * 0.02953).toFixed(2)} inHg` : `${Math.round(pr)} hPa`;
  const uvNow = hr.uv_index?.[j] ?? 0;
  const day0 = dl.daylight_duration?.[0];
  const sunNext = (() => { const now = cur.time; if (now < dl.sunrise[0]) return ["sunrise", "Sunrise", fmtClock(dl.sunrise[0]), `Sunset ${fmtClock(dl.sunset[0])}`]; if (now < dl.sunset[0]) return ["sunset", "Sunset", fmtClock(dl.sunset[0]), `Sunrise ${fmtClock(dl.sunrise[0])}`]; return ["sunrise", "Sunrise", fmtClock(dl.sunrise[1]), `Tomorrow · sunset ${fmtClock(dl.sunset[1])}`]; })();
  const next24 = hr.precipitation.slice(j, j + 24).reduce((s2, v) => s2 + (v || 0), 0);
  const moon = moonPhase();
  const feelsWhy = cur.apparent_temperature < cur.temperature_2m - 2 ? "Wind is making it feel colder." : cur.apparent_temperature > cur.temperature_2m + 2 ? "Humidity is making it feel warmer." : "Similar to the actual temperature.";
  const tile = (icon, label, big, sub = "", extra = "") => `<div class="wxd-tile"><div class="lbl">${ic(icon, "xs")} ${label}</div><div class="big">${big}</div>${extra}${sub ? `<div class="sub">${sub}</div>` : ""}</div>`;
  const arrow = `<svg class="wxd-dir" viewBox="0 0 24 24" style="transform:rotate(${(cur.wind_direction_10m + 180) % 360}deg)"><path d="M12 2l5 12h-10z" fill="var(--accent)"/><rect x="11" y="13" width="2" height="9" fill="var(--accent)"/></svg>`;
  const uvPct = Math.min(100, (uvNow / 11) * 100);
  const aqc = aq?.current;
  const aqiNow = aqc?.us_aqi ?? w.aqi;
  const tiles = [
    tile("thermometer", "Feels like", `${Math.round(cur.apparent_temperature)}°`, esc(feelsWhy)),
    tile("wind", "Wind", `${Math.round(cur.wind_speed_10m)} <small>${wind}</small>`, `Gusts ${Math.round(cur.wind_gusts_10m)} ${wind} · from the ${compass(cur.wind_direction_10m)}`, arrow),
    tile("droplets", "Humidity", `${cur.relative_humidity_2m}%`, `Dew point ${Math.round(cur.dew_point_2m)}°`),
    tile("sun", "UV index", `${Math.round(uvNow)} <small>${uvLabel(uvNow)}</small>`, `Today's peak ${Math.round(dl.uv_index_max[0] ?? 0)}`, `<div class="wxd-meter uv"><i style="left:${uvPct}%"></i></div>`),
    tile("umbrella", "Precipitation", `${F ? next24.toFixed(2) : next24.toFixed(1)} <small>${pu}</small>`, `Expected in the next 24 hours · ${dl.precipitation_probability_max[0] ?? 0}% chance today`),
    tile("eye", "Visibility", visTxt, vis == null ? "" : vis >= 10000 ? "Clear view" : vis >= 4000 ? "Some haze" : "Poor — fog or heavy precip"),
    tile("gauge", "Pressure", prTxt, trend ? `${trend} over the last 3 hours` : ""),
    tile("cloud", "Cloud cover", `${cur.cloud_cover}%`, cur.cloud_cover < 20 ? "Mostly clear" : cur.cloud_cover < 60 ? "Partly cloudy" : "Mostly cloudy"),
    tile(sunNext[0], sunNext[1], sunNext[2], `${sunNext[3]}${day0 ? ` · ${Math.floor(day0 / 3600)}h ${Math.round((day0 % 3600) / 60)}m of daylight` : ""}`),
    tile("moon", "Moon", `${moon.e} <small>${moon.lit}%</small>`, moon.n),
  ].join("");
  const aqHTML = aqiNow != null ? `<h5 class="sch-day">Air quality</h5><div class="wxd-aq"><div class="wxd-aqv ${aqiCls(aqiNow)}"><b>${Math.round(aqiNow)}</b><span>${aqiLabel(aqiNow)}</span></div><div class="wxd-meter aq"><i style="left:${Math.min(100, aqiNow / 3)}%"></i></div>
      ${aqc ? `<div class="wxd-pol">${[["PM2.5", aqc.pm2_5], ["PM10", aqc.pm10], ["Ozone", aqc.ozone], ["NO₂", aqc.nitrogen_dioxide]].filter(([, v]) => v != null).map(([n, v]) => `<span><small>${n}</small>${Math.round(v)} µg/m³</span>`).join("")}</div>` : ""}</div>` : "";
  box.innerHTML = wxHeroHTML() +
    `<h5 class="sch-day">${esc(title)}${wxDetail.day >= 0 ? ` <button class="linkish" data-wxday="${wxDetail.day}">Back to next 48h</button>` : ""}</h5>
     <div class="wxd-hours"><div class="wxd-hscroll"><div class="wxd-temps">${temps}</div>${chart}<div class="wxd-hrow">${hrs}</div></div></div>
     <h5 class="sch-day">10-day forecast <small>Tap a day for its hours</small></h5><div class="wxd-days">${days}</div>
     <div class="wxd-tiles">${tiles}</div>${aqHTML}
     <h5 class="sch-day">Weather news <small>${esc(c.name.split(",")[0])}</small></h5><div id="wxNews">${skeleton(3)}</div>
     ${powerHTML(c)}
     <h5 class="sch-day">Radar</h5><div id="wxRadar"><button class="btn wide" data-wxradar>${ic("map", "xs")} Show live radar</button></div>
     <div class="meta" style="justify-content:center;margin-top:10px">Forecast: Open-Meteo · Now: ${esc(w.d.current._src || "Forecast model")}</div>`;  fillWxNews(c);
}
function radarHTML(c) {
  const z = 7;
  return `<div class="wxd-radar"><iframe title="Radar" loading="lazy" src="https://embed.windy.com/embed2.html?lat=${c.lat}&lon=${c.lon}&detailLat=${c.lat}&detailLon=${c.lon}&zoom=${z}&level=surface&overlay=radar&product=radar&menu=&message=true&marker=true&calendar=now&type=map&location=coordinates&metricWind=${cfg.units === "F" ? "mph" : "km%2Fh"}&metricTemp=%C2%B0${cfg.units === "F" ? "F" : "C"}"></iframe></div>
    <div class="hub-links"><a class="chip" href="https://www.rainviewer.com/map.html?loc=${c.lat},${c.lon},8&oFa=0&oC=1&oU=0&oCS=1&oF=0&oAP=1&c=3&o=83&lm=1&layer=radar&sm=1&sn=1" target="_blank" rel="noopener">RainViewer ${ic("external-link", "xs")}</a><a class="chip" href="https://zoom.earth/maps/radar/#view=${c.lat},${c.lon},8z" target="_blank" rel="noopener">Zoom Earth ${ic("external-link", "xs")}</a></div>`;
}

// ============================================================ markets
function allSymbols() {
  const s = new Set();
  if (cfg.ticker.on) cfg.ticker.symbols.forEach((x) => s.add(x));
  if (sectionOn("markets")) cfg.markets.groups.forEach((g) => g.symbols.forEach((x) => s.add(x)));
  if (sectionOn("markets") && cfg.markets.converter) s.add("CAD=X");
  (cfg.alerts?.prices || []).forEach((p) => s.add(p.symbol));
  return [...s];
}

async function loadMarkets() {
  const syms = allSymbols();
  if (!syms.length) { renderMarkets(); renderTicker(); return; }
  const chunks = [];
  for (let i = 0; i < syms.length; i += 50) chunks.push(syms.slice(i, i + 50));
  let failed = false;
  await Promise.all(
    chunks.map(async (c) => {
      try {
        const d = await api(`/api/quotes?s=${encodeURIComponent(c.join(","))}`);
        d.quotes.forEach((q) => (data.quotes[q.symbol] = q));
      } catch { failed = true; }
    })
  );
  data.marketsError = failed;
  await loadRates();
  renderMarkets();
  renderTicker();
  stamp("markets", failed);
  updateGlance();
}

function spark(arr, prev, up) {
  if (!arr || arr.length < 2) return "";
  const vals = prev != null ? [...arr, prev] : arr;
  const min = Math.min(...vals), max = Math.max(...vals), rng = max - min || 1;
  const W = 160, H = 34;
  const x = (i) => (i / (arr.length - 1)) * W;
  const y = (v) => H - 2 - ((v - min) / rng) * (H - 4);
  const pts = arr.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const col = up ? "var(--up)" : "var(--down)";
  const base = prev != null ? `<line x1="0" x2="${W}" y1="${y(prev)}" y2="${y(prev)}" stroke="var(--muted)" stroke-dasharray="2 3" stroke-width="1" opacity=".5"/>` : "";
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${base}<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`;
}

function renderMarkets(force = false) {
  if (!force && document.activeElement?.closest?.("[data-mort-box]")) { renderMarkets.pending = true; return; }
  const status = $("#markets-extra");
  if (status) {
    const open = marketOpen();
    status.innerHTML = `<span class="mk-status ${open ? "open" : ""}">● US market ${open ? "open" : "closed"}</span>`;
  }
  const body = $("#markets-body");
  if (!body) return;
  if (!cfg.markets.groups.length) { body.innerHTML = `<div class="mk-grid"><a class="q" href="/economy.html">🇺🇸 US Economic Watch →</a><a class="q" href="/economy-canada.html">🇨🇦 Canadian Economic Watch →</a></div>` + emptyState("No watchlists yet.", "markets"); return; }
  const tabsList = marketTabs();
  let tab = cfg.markets.tab || "all";
  if (!tabsList.some(([k]) => k === tab)) tab = "all";
  const economicTiles = `<div class="mk-grid" style="margin:12px 0 18px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
    <a class="q" href="/economy.html" style="text-decoration:none;display:block;padding:18px"><div class="q-top"><span class="sym">🇺🇸 US Economic Watch</span></div><div class="nm" style="margin-top:12px">GDP · Jobs · Inflation · Housing</div><div class="nm" style="margin-top:10px;color:var(--accent,#80c6ff)">Open US dashboard →</div></a>
    <a class="q" href="/economy-canada.html" style="text-decoration:none;display:block;padding:18px"><div class="q-top"><span class="sym">🇨🇦 Canadian Economic Watch</span></div><div class="nm" style="margin-top:12px">GDP · Jobs · Inflation · Housing</div><div class="nm" style="margin-top:10px;color:var(--accent,#80c6ff)">Open Canada dashboard →</div></a>
  </div>`;
  const tabBar = `<div class="tabs mk-tabs" role="tablist">${tabsList.map(([k, l, i]) => `<button data-mktab="${esc(k)}" class="${k === tab ? "on" : ""}">${i ? ic(i, "xs") + " " : ""}${l}</button>`).join("")}</div>`;
  const err = data.marketsError ? `<div class="err">Some quotes are delayed — showing the last prices received.</div>` : "";
  if (tab.startsWith("re:")) { body.innerHTML = economicTiles + tabBar + reMarketTabHTML(tab.slice(3)); return; }
  if (tab === "fx") { body.innerHTML = economicTiles + tabBar + converterHTML(true) + fxGroupHTML(); return; }
  const groups = tab.startsWith("grp:") ? cfg.markets.groups.filter((g) => g.name === tab.slice(4)) : cfg.markets.groups;
  const extras = tab === "all" ? realEstateMarketsHTML() + converterHTML() : "";
  const viewSeg = `<div class="seg mk-view">${[["tiles", "layout-grid", "Tiles"], ["list", "list", "List"]].map(([v, i, l]) => `<button data-mkview="${v}" class="${cfg.markets.view === v ? "on" : ""}">${ic(i)} ${l}</button>`).join("")}</div>`;
  body.innerHTML = economicTiles + tabBar + viewSeg + groups.map((g) => groupHTML(g, tab !== "all")).join("") + extras + err;
}
function marketTabs() {
  const t = [["all", "All"]];
  cfg.markets.groups.forEach((g) => t.push([`grp:${g.name}`, esc(g.name)]));
  if (cfg.markets.realestate) {
    const order = reDefaults().country === "US" ? ["US", "CA"] : ["CA", "US"];
    order.forEach((c) => t.push([`re:${c}`, `${RE_MARKETS[c].flag} Real estate ${c === "CA" ? "Canada" : "U.S."}`]));
  }
  if (cfg.markets.converter) t.push(["fx", "USD ⇄ CAD", "arrow-left-right"]);
  return t;
}
function quoteTile(s) {
  const q = data.quotes[s];
  if (!q) return `<div class="q"><div class="q-top"><span class="sym">${esc(label(s))}</span></div>${skeleton(2)}</div>`;
  if (q.error) return `<div class="q"><div class="q-top"><span class="sym">${esc(label(s))}</span></div><div class="px">—</div><div class="nm">No data for ${esc(s)}</div></div>`;
  return `<a class="q ${q.change == null ? "" : q.change >= 0 ? "q-up" : "q-down"}" href="https://finance.yahoo.com/quote/${encodeURIComponent(s)}" target="_blank" rel="noopener" title="${esc(q.name)}">
    <div class="q-top"><span class="sym">${tickerLogo(s)}${esc(label(s))}</span><span class="pct ${cls(q.change)}">${sign(q.pct)}${fmtNum(q.pct, 2)}%</span></div>
    <div class="px">${fmtNum(q.price, priceDigits(q.price))}</div>
    <div class="nm"><span class="${cls(q.change)}">${sign(q.change)}${fmtNum(q.change, priceDigits(q.price))}</span> · ${esc(q.name)}</div>
    ${spark(q.spark, q.prev, q.change >= 0)}
  </a>`;
}
function quoteRow(s) {
  const q = data.quotes[s];
  if (!q || q.error) return `<div class="mk-row"><span class="sym">${esc(label(s))}</span><span class="nm">${q ? "No data" : "Loading…"}</span><span></span><span></span><span></span></div>`;
  return `<a class="mk-row" href="https://finance.yahoo.com/quote/${encodeURIComponent(s)}" target="_blank" rel="noopener">
    <span class="sym">${tickerLogo(s)}${esc(label(s))}</span><span class="nm">${esc(q.name)}</span>
    <span class="mini">${spark(q.spark, q.prev, q.change >= 0)}</span>
    <span class="px">${fmtNum(q.price, priceDigits(q.price))}</span>
    <span class="pct ${cls(q.change)}">${sign(q.pct)}${fmtNum(q.pct, 2)}%</span></a>`;
}
function groupHTML(g, single) {
  const list = cfg.markets.view === "list";
  const inner = list ? `<div class="mk-list">${g.symbols.map(quoteRow).join("")}</div>` : `<div class="mk-grid">${g.symbols.map(quoteTile).join("")}</div>`;
  const col = !single && cfg.markets.collapsed?.[g.name];
  return `<div class="mk-group ${col ? "collapsed" : ""}"><h3><button data-grp-toggle="${esc(g.name)}">${ic("chevron-down", "chev")}${esc(g.name)} <small>${g.symbols.length}</small></button></h3>${inner}</div>`;
}
function fxGroupHTML() {
  const fx = ["CAD=X", "EURUSD=X", "GBPUSD=X", "JPY=X"].filter((s) => data.quotes[s]);
  return fx.length ? `<div class="mk-group"><h3><button>${ic("arrow-left-right", "chev")}Currencies</button></h3><div class="mk-grid">${fx.map(quoteTile).join("")}</div></div>` : "";
}
function reMarketTabHTML(c) {
  const M = RE_MARKETS[c], snap = RE_SNAPSHOT[c], def = reDefaults();
  const tiles = (arr) => `<div class="re-tiles">${arr.map(([l, val, sub]) => `<div class="re-tile"><small>${esc(l)}</small><b>${esc(val)}</b><span>${esc(sub)}</span></div>`).join("")}</div>`;
  const areas = (def.areas[c] || []).filter((a) => reLocal(a));
  const seen = new Set();
  const uniq = areas.filter((a) => { const k = reLocal(a).name; return !seen.has(k) && seen.add(k); });
  let pick = marketREArea[c];
  if (!uniq.includes(pick)) pick = uniq.includes(def.area[c]) ? def.area[c] : uniq[0];
  const loc = pick ? reLocal(pick) : null;
  const areaChips = uniq.length ? `<div class="chips mk-reareas">${uniq.map((a) => `<button class="chip ${a === pick ? "on" : ""}" data-mk-rearea="${c}|${esc(a)}">${esc(a)}</button>`).join("")}</div>` : "";
  const localHTML = loc ? `<h4 class="re-h local">${ic("map-pin")} ${esc(loc.name)} <small>${esc(loc.assoc)} · ${esc(loc.period)}</small></h4>${tiles(loc.tiles)}
    <p class="re-src">${esc(loc.summary)} <a href="${esc(loc.source)}" target="_blank" rel="noopener">Source ${ic("external-link", "xs")}</a></p>` : "";
  return `<div class="re re-mk">
    <div class="re-col"><b>${M.flag} ${c === "CA" ? "Canada" : "U.S."} rates</b><div class="re-rates">${RATE_ROWS[c].map(rateChip).join("") || `<span class="hint">Rates loading…</span>`}</div></div>
    ${uniq.length ? `<h4 class="re-h">${ic("building-2")} Local markets</h4>${areaChips}${localHTML}` : ""}
    <h4 class="re-h">${ic("flag")} National · ${esc(snap.source[0])} ${esc(snap.period)}</h4>${tiles(snap.tiles)}
    <p class="re-src">Next update ${esc(snap.next)} · <a href="${esc(snap.source[1])}" target="_blank" rel="noopener">${esc(snap.source[0])} ${ic("external-link", "xs")}</a> · <button class="linkish" data-mk-renews="${c}">Agent briefing &amp; news ${ic("arrow-right", "xs")}</button></p>
    ${mortgageHTML(c)}
  </div>`;
}
const marketREArea = {};

function converterHTML(force = false) {
  if (!cfg.markets.converter && !force) return "";
  const q = data.quotes["CAD=X"];
  const rate = q && !q.error ? q.price : null;
  const usd = converterHTML.usd ?? 1000;
  return `<div class="conv">${ic("arrow-left-right")}<b>USD ⇄ CAD</b>
    <label>US$ <input type="number" inputmode="decimal" id="convUsd" value="${usd}"></label>
    <label>C$ <input type="number" inputmode="decimal" id="convCad" value="${rate ? (usd * rate).toFixed(2) : ""}"></label>
    <span class="hint">${rate ? `1 USD = ${rate.toFixed(4)} CAD` : "Loading rate…"}</span></div>`;
}

function renderTicker() {
  const track = $("#tickerTrack");
  if (!cfg.ticker.on || !cfg.ticker.symbols.length) { $("#ticker").hidden = true; return; }
  $("#ticker").hidden = false;
  const items = cfg.ticker.symbols
    .map((s) => {
      const q = data.quotes[s];
      if (!q || q.error) return `<span class="tk"><b>${esc(label(s))}</b><span class="px">—</span></span>`;
      return `<span class="tk"><b>${esc(label(s))}</b><span class="px">${fmtNum(q.price, priceDigits(q.price))}</span><span class="${cls(q.change)}">${q.change >= 0 ? "▲" : "▼"} ${fmtNum(Math.abs(q.pct), 2)}%</span></span>`;
    })
    .join("");
  track.innerHTML = items + items;
  track.style.animationDuration = `${Math.max(30, cfg.ticker.symbols.length * 5)}s`;
}

// ============================================================ at a glance
function updateGlance() {
  // Local weather line under the greeting (first city in Weather settings)
  const el = $("#localWx");
  const w = data.weather.find((x) => x.d);
  if (!w) { el.innerHTML = ""; return; }
  const cur = w.d.current, dl = w.d.daily;
  const [ico, desc] = wmo(cur.weather_code, cur.is_day);
  const alert = (w.alerts || [])[0];
  el.innerHTML = `<a href="#sec-weather" data-view-link="weather">${ico} <b>${Math.round(cur.temperature_2m)}°</b> ${esc(w.c.name.split(",")[0])} · ${esc(desc)} · H ${Math.round(dl.temperature_2m_max[0])}° L ${Math.round(dl.temperature_2m_min[0])}°</a>` +
    (alert ? ` <span class="warn-t">· ${ic("triangle-alert", "xs")} ${esc(alert.event)}</span>` : "");
}

// ============================================================ calendar (private .ics links)
const WIN_TZ = {
  "Eastern Standard Time": "America/New_York", "Central Standard Time": "America/Chicago", "Mountain Standard Time": "America/Denver",
  "Pacific Standard Time": "America/Los_Angeles", "GMT Standard Time": "Europe/London", "W. Europe Standard Time": "Europe/Berlin",
  "Romance Standard Time": "Europe/Paris", "India Standard Time": "Asia/Kolkata", "US Eastern Standard Time": "America/Indianapolis",
};
function tzOffsetMs(tz, t) {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value]));
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - t;
  } catch { return null; }
}
function icsDate(val, params = {}) {
  const m = val.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
  if (!m) return null;
  const [, y, mo, d, h, mi, se, z] = m;
  if (h === undefined) return { date: new Date(+y, +mo - 1, +d), allDay: true };
  if (z) return { date: new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +se)), allDay: false };
  const tz = WIN_TZ[params.TZID] || params.TZID;
  if (tz) {
    const guess = Date.UTC(+y, +mo - 1, +d, +h, +mi, +se);
    const off = tzOffsetMs(tz, guess);
    if (off !== null) { const off2 = tzOffsetMs(tz, guess - off); return { date: new Date(guess - (off2 ?? off)), allDay: false }; }
  }
  return { date: new Date(+y, +mo - 1, +d, +h, +mi, +se), allDay: false };
}
const icsText = (v) => (v || "").replace(/\\n/gi, " ").replace(/\\([,;\\])/g, "$1").trim();
function parseICS(text) {
  const lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events = [];
  let cur = null;
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") { cur = { exdates: [] }; continue; }
    if (line === "END:VEVENT") { if (cur?.start) events.push(cur); cur = null; continue; }
    if (!cur) continue;
    const i = line.indexOf(":");
    if (i < 0) continue;
    const [name, ...ps] = line.slice(0, i).split(";");
    const params = Object.fromEntries(ps.map((x) => x.split("=")).map(([k, v]) => [k, (v || "").replace(/"/g, "")]));
    const val = line.slice(i + 1);
    switch (name) {
      case "UID": cur.uid = val; break;
      case "SUMMARY": cur.title = icsText(val); break;
      case "LOCATION": cur.location = icsText(val); break;
      case "DESCRIPTION": cur.desc = icsText(val).slice(0, 1500); break;
      case "URL": cur.url = val; break;
      case "STATUS": cur.status = val; break;
      case "RRULE": cur.rrule = Object.fromEntries(val.split(";").map((x) => x.split("="))); break;
      case "DTSTART": { const d = icsDate(val, params); if (d) { cur.start = d.date; cur.allDay = d.allDay; } break; }
      case "DTEND": { const d = icsDate(val, params); if (d) cur.end = d.date; break; }
      case "EXDATE": for (const v of val.split(",")) { const d = icsDate(v, params); if (d) cur.exdates.push(d.date.getTime()); } break;
      case "RECURRENCE-ID": { const d = icsDate(val, params); if (d) cur.recurrenceId = d.date.getTime(); break; }
    }
  }
  return events;
}
const DOW = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
function expandEvents(events, from, to) {
  const out = [];
  const overridden = new Set(events.filter((e) => e.recurrenceId).map((e) => `${e.uid}|${e.recurrenceId}`));
  for (const e of events) {
    if (e.status === "CANCELLED") continue;
    const dur = (e.end || e.start) - e.start || (e.allDay ? 86400e3 : 0);
    const push = (st) => {
      const en = new Date(st.getTime() + dur);
      if (en > from && st < to && !e.exdates.includes(st.getTime()) && !overridden.has(`${e.uid}|${st.getTime()}`))
        out.push({ ...e, start: st, end: en });
    };
    if (!e.rrule || e.recurrenceId) { push(e.start); continue; }
    const r = e.rrule, freq = r.FREQ, interval = +r.INTERVAL || 1, count = +r.COUNT || Infinity;
    const until = r.UNTIL ? icsDate(r.UNTIL)?.date : null;
    const byday = r.BYDAY ? r.BYDAY.split(",").map((x) => DOW[x.slice(-2)]).filter((x) => x !== undefined) : null;
    let n = 0, guard = 0;
    const cursor = new Date(e.start);
    const okDate = (d) => (!until || d <= until) && n < count;
    if (freq === "WEEKLY") {
      const days = byday?.length ? byday : [e.start.getDay()];
      const weekStart = new Date(cursor); weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      while (guard++ < 2000) {
        for (const dw of [...days].sort()) {
          const d = new Date(weekStart); d.setDate(d.getDate() + dw);
          d.setHours(e.start.getHours(), e.start.getMinutes(), e.start.getSeconds(), 0);
          if (d < e.start) continue;
          if (!okDate(d) || d > to) { guard = 1e9; break; }
          n++; push(d);
        }
        weekStart.setDate(weekStart.getDate() + 7 * interval);
        if (weekStart > to) break;
      }
    } else if (["DAILY", "MONTHLY", "YEARLY"].includes(freq)) {
      while (guard++ < 3000 && cursor <= to && okDate(cursor)) {
        if (!(freq === "DAILY" && byday && !byday.includes(cursor.getDay()))) { n++; push(new Date(cursor)); }
        if (freq === "DAILY") cursor.setDate(cursor.getDate() + interval);
        else if (freq === "MONTHLY") cursor.setMonth(cursor.getMonth() + interval);
        else cursor.setFullYear(cursor.getFullYear() + interval);
      }
    } else push(e.start);
  }
  return out.sort((a, b) => a.start - b.start);
}

async function loadCalendar() {
  if (!$("#calendar-body")) return;
  const cals = cfg.calendars || [];
  const prev = data.calRaw || [];
  data.calRaw = await Promise.all(cals.map(async (c, i) => {
    const color = c.color || CAL_COLORS[i % CAL_COLORS.length];
    try { return { cal: c.name, color, events: parseICS(await api(`/api/ics?url=${encodeURIComponent(c.url)}`, true)) }; }
    catch (e) { return { cal: c.name, color, events: prev.find((p) => p.cal === c.name)?.events, error: `${c.name}: ${e.message}` }; }
  }));
  data.calErrors = data.calRaw.filter((r) => r.error).map((r) => r.error);
  refreshCalData();
  renderCalendar();
  renderBrief();
  updateBadges();
  stamp("calendar", !!data.calErrors.length);
}
const CAL_COLORS = ["#5b8cff", "#22c27a", "#f5b041", "#ff5c6c", "#a78bfa", "#38bdf8"];
const LOCAL_CAL = "Daily HQ", LOCAL_COLOR = "#ec4899", GAME_CAL = "My games", GAME_COLOR = "#ff8a3d";
const sod = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const dkey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const plusDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const calUI = { month: null, sel: null, list: [] };
function calMonthView() {
  const v = store.get(pkey("dhq-cal-view"));
  return v ? v === "month" : !matchMedia("(max-width: 680px)").matches;
}
function myGames() {
  const seen = new Set(), out = [];
  for (const { L, events } of data.sports || [])
    for (const e of events || []) {
      if (!isMine(L, e) || seen.has(e.id)) continue;
      seen.add(e.id);
      const st = new Date(e.date);
      out.push({ title: matchup(e), start: st, end: new Date(st.getTime() + 3 * 3600e3), cal: GAME_CAL, color: GAME_COLOR, game: true, tv: (e.broadcasts || []).slice(0, 2).join(", "), detail: e.state !== "pre" ? e.detail : "", league: L.key });
    }
  return out;
}
function calEventsBetween(from, to, games = true) {
  const hidden = new Set(cfg.calHidden || []);
  const out = [];
  for (const r of data.calRaw || [])
    if (r.events && !hidden.has(r.cal)) out.push(...expandEvents(r.events, from, to).map((e) => ({ ...e, cal: r.cal, color: r.color })));
  if (!hidden.has(LOCAL_CAL))
    for (const e of cfg.events || []) {
      const st = new Date(e.start), en = new Date(e.end || e.start);
      if (en > from && st < to) out.push({ ...e, start: st, end: en, cal: LOCAL_CAL, color: LOCAL_COLOR, local: true });
    }
  if (games && !hidden.has(GAME_CAL)) for (const g of myGames()) if (g.end > from && g.start < to) out.push(g);
  return out.sort((a, b) => a.start - b.start || b.allDay - a.allDay);
}
// today + tomorrow, used by the brief and alerts
function refreshCalData() {
  const t = sod(new Date());
  data.calendar = { events: calEventsBetween(t, plusDays(t, 2), false), errors: data.calErrors || [] };
}
const JOIN_RE = /https?:\/\/[^\s<>"')]*(?:teams\.microsoft\.com|teams\.live\.com|zoom\.us|meet\.google\.com|webex\.com|gotomeet|whereby\.com)[^\s<>"')]*/i;
const joinLink = (e) => [e.location, e.desc, e.url].map((x) => (x || "").match(JOIN_RE)?.[0]).find(Boolean);
const placeOf = (e) => {
  const l = (e.location || "").trim();
  return !l || /^https?:|microsoft teams|zoom meeting|google meet|webex/i.test(l) ? "" : l;
};
const mapsLink = (l) => `https://maps.apple.com/?q=${encodeURIComponent(l)}`;
const untilText = (ms) => {
  const m = Math.round(ms / 60000);
  if (m < 1) return "starting now";
  if (m < 60) return `in ${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  if (h < 24) return `in ${h}h${r ? ` ${r}m` : ""}`;
  const d = Math.round(h / 24);
  return `in ${d} day${d > 1 ? "s" : ""}`;
};
const calDayLabel = (d) => {
  const t = sod(new Date());
  if (sameDay(d, t)) return "Today";
  if (sameDay(d, plusDays(t, 1))) return "Tomorrow";
  if (sameDay(d, plusDays(t, -1))) return "Yesterday";
  return d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
};
function dayWeather() {
  const w = data.weather?.find((x) => x.d)?.d?.daily;
  const m = new Map();
  if (w) w.time.forEach((t, i) => m.set(t, { code: w.weather_code[i], hi: Math.round(w.temperature_2m_max[i]), lo: Math.round(w.temperature_2m_min[i]), pop: w.precipitation_probability_max?.[i] }));
  return m;
}
const evTime = (e) => (e.allDay ? "All day" : `${hm(e.start)}${e.end - e.start > 0 && !e.game ? ` – ${hm(e.end)}` : ""}`);

function renderCalendar() {
  const body = $("#calendar-body");
  if (!body) return;
  const now = new Date(), today = sod(now);
  calUI.sel ||= today;
  calUI.month ||= new Date(today.getFullYear(), today.getMonth(), 1);
  const month = calMonthView(), sel = calUI.sel;
  let gStart, gEnd;
  if (month) {
    gStart = plusDays(calUI.month, -calUI.month.getDay());
    const last = new Date(calUI.month.getFullYear(), calUI.month.getMonth() + 1, 0);
    gEnd = plusDays(last, 7 - last.getDay());
  } else {
    gStart = plusDays(sel, -sel.getDay());
    gEnd = plusDays(gStart, 7);
  }
  const evs = calEventsBetween(gStart, gEnd);
  const byDay = new Map();
  for (const e of evs) {
    const d = sod(e.start < gStart ? gStart : e.start);
    do { const k = dkey(d); byDay.has(k) ? byDay.get(k).push(e) : byDay.set(k, [e]); d.setDate(d.getDate() + 1); } while (d < e.end && d < gEnd);
  }
  const wx = dayWeather();
  const cells = [];
  for (let d = new Date(gStart); d < gEnd; d = plusDays(d, 1)) {
    const k = dkey(d), list = byDay.get(k) || [];
    const colors = [...new Set(list.map((e) => e.color))].slice(0, 4);
    const w = wx.get(k);
    cells.push(`<button class="cal-d ${month && d.getMonth() !== calUI.month.getMonth() ? "out" : ""} ${sameDay(d, today) ? "today" : ""} ${sameDay(d, sel) ? "sel" : ""} ${d < today ? "past" : ""} ${[0, 6].includes(d.getDay()) ? "we" : ""}" data-cal-day="${k}" aria-label="${esc(d.toDateString())}${list.length ? `, ${list.length} events` : ""}">
      <span class="cal-n">${d.getDate()}</span>${w && d >= today ? `<span class="cal-wx">${wmo(w.code)[0]}</span>` : ""}
      <span class="cal-dots">${colors.map((c) => `<i style="background:${esc(c)}"></i>`).join("")}</span></button>`);
  }
  const title = month
    ? calUI.month.toLocaleDateString([], { month: "long", year: "numeric" })
    : `${gStart.toLocaleDateString([], { month: "short", day: "numeric" })} – ${plusDays(gEnd, -1).toLocaleDateString([], { month: gStart.getMonth() === plusDays(gEnd, -1).getMonth() ? undefined : "short", day: "numeric" })}`;

  // filters: subscribed calendars + Daily HQ + games
  const hidden = new Set(cfg.calHidden || []);
  const srcs = [...(data.calRaw || []).map((r) => [r.cal, r.color]), [LOCAL_CAL, LOCAL_COLOR]];
  if ((data.sports || []).some(({ L }) => (L.teams || []).length)) srcs.push([GAME_CAL, GAME_COLOR]);
  const filters = srcs.length > 1 ? `<div class="cal-filters">${srcs.map(([n, c]) => `<button class="cal-f ${hidden.has(n) ? "off" : ""}" data-cal-filter="${esc(n)}" aria-pressed="${!hidden.has(n)}"><i style="background:${esc(c)}"></i>${esc(n)}</button>`).join("")}</div>` : "";

  // up next (next 30 days, timed events)
  const ahead = calEventsBetween(now, plusDays(today, 30));
  const nextEv = ahead.find((e) => !e.allDay && e.end > now);
  calUI.list = [];
  const reg = (e) => calUI.list.push(e) - 1;
  let nextHTML = "";
  if (nextEv) {
    const live = nextEv.start <= now, join = joinLink(nextEv), place = placeOf(nextEv);
    nextHTML = `<div class="cal-next" style="--evc:${esc(nextEv.color)}">
      <button class="cal-next-main" data-cal-ev="${reg(nextEv)}">
        <small>${live ? `<span class="pill live">NOW</span> until ${hm(nextEv.end)}` : `Up next · ${esc(calDayLabel(nextEv.start))} ${hm(nextEv.start)} · <b>${untilText(nextEv.start - now)}</b>`}</small>
        <b class="cal-next-t">${esc(nextEv.title || "Busy")}</b>
        <span class="cal-next-m">${esc(nextEv.cal)}${nextEv.tv ? ` · ${esc(nextEv.tv)}` : ""}</span></button>
      ${join || place ? `<div class="cal-next-acts">${join ? `<a class="btn sm primary" href="${esc(join)}" target="_blank" rel="noopener">${ic("video")} Join</a>` : ""}${place ? `<a class="btn sm" href="${esc(mapsLink(place))}" target="_blank" rel="noopener">${ic("map-pin")} ${esc(place.length > 28 ? place.slice(0, 27) + "…" : place)}</a>` : ""}</div>` : ""}
    </div>`;
  }

  // selected day list
  const dayEvs = calEventsBetween(sel, plusDays(sel, 1));
  const w = wx.get(dkey(sel));
  const dayHTML = `<div class="cal-dayh"><b>${esc(calDayLabel(sel))}</b>${calDayLabel(sel) !== sel.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }) ? `<small>${esc(sel.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }))}</small>` : ""}
      ${w ? `<span class="cal-daywx">${wmo(w.code)[0]} ${w.hi}° / ${w.lo}°${w.pop >= 30 ? ` · ${w.pop}% rain` : ""}</span>` : ""}
      <button class="mini-btn" data-cal-add="${dkey(sel)}">${ic("plus")} Add</button></div>
    ${dayEvs.map((e) => {
      const live = e.start <= now && e.end > now;
      return `<button class="ev ${live ? "now" : ""} ${e.end <= now ? "past" : ""}" data-cal-ev="${reg(e)}"><span class="ev-dot" style="background:${esc(e.color)}"></span>
        <span class="ev-main"><span class="ev-title">${e.game ? ic("trophy", "xs") + " " : ""}${esc(e.title || "Busy")}</span><span class="ev-meta">${evTime(e)}${placeOf(e) ? ` · ${esc(placeOf(e))}` : ""}${e.tv ? ` · ${esc(e.tv)}` : ""} · ${esc(e.cal)}</span></span>
        ${live ? `<span class="pill live">NOW</span>` : joinLink(e) && e.end > now ? ic("video", "xs") : ""}</button>`;
    }).join("") || `<div class="ev-none">Nothing scheduled. <button class="linkish" data-cal-add="${dkey(sel)}">Add something</button></div>`}`;

  const connect = !(cfg.calendars || []).length ? `<div class="cal-connect">${ic("link")} Show your Outlook, Google or iCloud events here. <button class="linkish" data-config="calendar">Connect a calendar</button></div>` : "";
  body.innerHTML = `
    <form class="cal-quick" data-cal-quick><span class="cal-quick-ic">${ic("sparkles")}</span><input name="q" placeholder="Quick add: Lunch with Alex Tue 12:30" autocomplete="off" enterkeyhint="done"><button class="btn sm primary" type="submit" aria-label="Add">${ic("plus")}</button></form>
    ${nextHTML}
    <div class="cal-top">
      <div class="cal-nav"><button class="icon-btn sm" data-cal-nav="-1" aria-label="Previous">${ic("chevron-left")}</button><b>${esc(title)}</b><button class="icon-btn sm" data-cal-nav="1" aria-label="Next">${ic("chevron-right")}</button></div>
      <div class="cal-acts"><button class="mini-btn" data-cal-today>Today</button><button class="mini-btn" data-cal-view>${month ? "Week" : "Month"}</button></div>
    </div>
    <div class="cal-grid ${month ? "month" : "week"}">${["S", "M", "T", "W", "T", "F", "S"].map((x) => `<span class="cal-dow">${x}</span>`).join("")}${cells.join("")}</div>
    ${filters}
    <div class="cal-day">${dayHTML}</div>
    ${connect}
    ${data.calErrors?.length ? `<div class="err">${esc(data.calErrors.join(" · "))}</div>` : ""}`;
}

// ---------- quick add: "Lunch with Alex Tue 12:30", "Dentist Nov 12 3pm for 45m", "Gym tomorrow 6am"
const MONTHS3 = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
function parseQuick(text, base) {
  let s = ` ${text.trim()} `;
  const now = new Date();
  let date = null, time = null, dur = 60;
  const take = (re, fn) => { const m = s.match(re); if (!m) return false; fn(m); s = s.replace(m[0], " "); return true; };
  take(/\s(?:for\s)?(\d+(?:\.\d+)?)\s?(hours?|hrs?|h|minutes?|mins?|m)(?=\s)/i, (m) => (dur = /^h/i.test(m[2]) ? +m[1] * 60 : +m[1]));
  take(/\s(today|tonight)(?=\s)/i, (m) => { date = sod(now); if (/night/i.test(m[1])) time = [19, 0]; }) ||
    take(/\s(?:tomorrow|tmrw|tmr)(?=\s)/i, () => (date = plusDays(sod(now), 1))) ||
    take(/\s(?:on\s)?(next\s)?(sun|mon|tue|wed|thu|fri|sat)[a-z]*\.?(?=\s)/i, (m) => {
      const t = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(m[2].toLowerCase());
      let add = (t - now.getDay() + 7) % 7;
      if (add === 0 || m[1]) add += add === 0 ? 7 : 0;
      date = plusDays(sod(now), add);
    }) ||
    take(/\s(?:on\s)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s(\d{1,2})(?:st|nd|rd|th)?,?(?=\s)/i, (m) => {
      date = new Date(now.getFullYear(), MONTHS3.indexOf(m[1].toLowerCase()), +m[2]);
      if (date < sod(now)) date.setFullYear(date.getFullYear() + 1);
    }) ||
    take(/\s(?:on\s)?(\d{1,2})\/(\d{1,2})(?=\s)/, (m) => {
      date = new Date(now.getFullYear(), +m[1] - 1, +m[2]);
      if (date < sod(now)) date.setFullYear(date.getFullYear() + 1);
    });
  take(/\s(?:at\s|@\s?)?(\d{1,2})(?::(\d{2}))?\s?(am|pm|a|p)(?=\s)/i, (m) => { let h = +m[1] % 12; if (/^p/i.test(m[3])) h += 12; time = [h, +(m[2] || 0)]; }) ||
    take(/\s(?:at\s|@\s?)?(\d{1,2}):(\d{2})(?=\s)/, (m) => { let h = +m[1]; if (h < 7) h += 12; time = [h, +m[2]]; }) ||
    take(/\s(?:at\s)?(noon|midnight)(?=\s)/i, (m) => (time = /noon/i.test(m[1]) ? [12, 0] : [0, 0])) ||
    take(/\s(?:at|@)\s(\d{1,2})(?=\s)/i, (m) => { let h = +m[1]; if (h < 7) h += 12; time = [h, 0]; });
  date ||= sod(base || now);
  const start = new Date(date);
  if (time) start.setHours(time[0], time[1], 0, 0);
  const end = time ? new Date(start.getTime() + dur * 60000) : plusDays(start, 1);
  const title = s.replace(/\s(at|on|@)\s*$/i, " ").replace(/\s+/g, " ").trim();
  return { title: title || "New event", start, end, allDay: !time };
}

// ---------- local events + "send to your calendar"
const toLocalInput = (d) => `${dkey(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
const icsStamp = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function sendLinks(e) {
  const st = new Date(e.start), en = new Date(e.end);
  const q = (o) => Object.entries(o).filter(([, v]) => v !== "" && v != null).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  const allEnd = plusDays(sod(en), sameDay(st, en) || en.getHours() || en.getMinutes() ? 1 : 0);
  const ol = (host) => `https://${host}/calendar/0/deeplink/compose?` + q({ path: "/calendar/action/compose", rru: "addevent", subject: e.title, startdt: e.allDay ? dkey(st) : st.toISOString(), enddt: e.allDay ? dkey(allEnd) : en.toISOString(), allday: e.allDay ? "true" : "", location: e.location, body: e.notes });
  const g = "https://calendar.google.com/calendar/render?" + q({ action: "TEMPLATE", text: e.title, dates: e.allDay ? `${ymd(st)}/${ymd(allEnd)}` : `${icsStamp(st)}/${icsStamp(en)}`, location: e.location, details: e.notes });
  const ics = "/api/event.ics?" + q({ title: e.title, start: e.allDay ? ymd(st) : icsStamp(st), end: e.allDay ? ymd(allEnd) : icsStamp(en), location: e.location, notes: e.notes });
  return `<div class="send-cal"><small>Also add it to your calendar</small><div class="send-btns">
    <a class="btn sm" href="${esc(ol("outlook.live.com"))}" target="_blank" rel="noopener">${ic("mail")} Outlook.com</a>
    <a class="btn sm" href="${esc(ol("outlook.office.com"))}" target="_blank" rel="noopener">${ic("briefcase")} Outlook (work)</a>
    <a class="btn sm" href="${esc(g)}" target="_blank" rel="noopener">${ic("calendar-days")} Google</a>
    <a class="btn sm" href="${esc(ics)}">${ic("smartphone")} iPhone / Apple</a></div>
    <p class="hint">Opens that calendar with everything filled in — tap Save there. Subscribed calendars can take a while to refresh in Daily HQ.</p></div>`;
}
function eventForm(e = {}) {
  const st = e.start ? new Date(e.start) : (() => { const d = new Date(calUI.sel || new Date()); const n = new Date(); d.setHours(n.getHours() + 1, 0, 0, 0); return d; })();
  const en = e.end ? new Date(e.end) : new Date(st.getTime() + 3600e3);
  openModal(`${ic(e.id ? "pencil" : "calendar-plus")} ${e.id ? "Edit event" : "New event"}`, `
    <form class="ev-form" data-ev-form="${esc(e.id || "")}">
      <label class="fld">What<input name="title" value="${esc(e.title || "")}" placeholder="e.g. Lunch with Alex" required></label>
      <label class="chk"><input type="checkbox" name="allDay" ${e.allDay ? "checked" : ""}> All day</label>
      <div class="ev-when">
        <label class="fld">Starts<input type="${e.allDay ? "date" : "datetime-local"}" name="start" value="${e.allDay ? dkey(st) : toLocalInput(st)}" required></label>
        <label class="fld">Ends<input type="${e.allDay ? "date" : "datetime-local"}" name="end" value="${e.allDay ? dkey(plusDays(en, sameDay(st, en) ? 0 : -1)) : toLocalInput(en)}"></label>
      </div>
      <label class="fld">Where<input name="location" value="${esc(e.location || "")}" placeholder="Address or meeting link"></label>
      <label class="fld">Notes<textarea name="notes" rows="2">${esc(e.notes || "")}</textarea></label>
      <button class="btn primary wide" type="submit">${ic("check")} ${e.id ? "Save changes" : "Save to Daily HQ"}</button>
    </form>`);
}
function saveEventForm(form) {
  const f = new FormData(form), allDay = !!f.get("allDay");
  const parse = (v) => (allDay ? new Date(v + "T00:00") : new Date(v));
  const start = parse(f.get("start"));
  if (isNaN(start)) return toast("Pick a start date");
  let end = f.get("end") ? parse(f.get("end")) : null;
  if (allDay) end = plusDays(end && !isNaN(end) && end >= start ? end : start, 1);
  else if (!end || isNaN(end) || end <= start) end = new Date(start.getTime() + 3600e3);
  const id = form.dataset.evForm || `l${Date.now().toString(36)}`;
  const ev = { id, title: (f.get("title") || "").trim() || "New event", start: start.toISOString(), end: end.toISOString(), allDay, location: (f.get("location") || "").trim(), notes: (f.get("notes") || "").trim() };
  addLocalEvent(ev);
  showEvent(ev, true);
}
function addLocalEvent(ev) {
  cfg.events = (cfg.events || []).filter((x) => x.id !== ev.id);
  cfg.events.push(ev);
  const cutoff = Date.now() - 120 * 864e5;
  cfg.events = cfg.events.filter((x) => new Date(x.end) > cutoff).sort((a, b) => new Date(a.start) - new Date(b.start));
  calUI.sel = sod(new Date(ev.start));
  calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1);
  save(); refreshCalData(); renderCalendar(); renderBrief();
}
function showEvent(e, justSaved = false) {
  const st = new Date(e.start), en = new Date(e.end);
  const join = joinLink(e), place = placeOf(e);
  const when2 = e.allDay ? `${calDayLabel(st)} · All day` : `${calDayLabel(st)} · ${hm(st)}${e.game ? "" : ` – ${hm(en)}`}`;
  const local = e.local || (cfg.events || []).some((x) => x.id === e.id);
  openModal(`${e.game ? ic("trophy") : ic("calendar-days")} ${esc(e.title || "Busy")}`, `
    ${justSaved ? `<div class="ok-note">${ic("check")} Saved to Daily HQ${cfg.sync?.code ? " and synced to your devices" : ""}.</div>` : ""}
    <div class="ev-det">
      <div>${ic("clock")} ${esc(when2)}${!e.allDay && en > new Date() && st > new Date() ? ` <small>(${untilText(st - new Date())})</small>` : ""}</div>
      <div><i class="ev-dot" style="background:${esc(e.color || LOCAL_COLOR)}"></i> ${esc(e.cal || LOCAL_CAL)}</div>
      ${e.tv ? `<div>${ic("tv")} ${esc(e.tv)}</div>` : ""}
      ${place ? `<div>${ic("map-pin")} <a href="${esc(mapsLink(place))}" target="_blank" rel="noopener">${esc(place)}</a></div>` : ""}
      ${join ? `<a class="btn primary wide" href="${esc(join)}" target="_blank" rel="noopener">${ic("video")} Join meeting</a>` : ""}
      ${e.notes ? `<p class="ev-notes">${esc(e.notes)}</p>` : e.desc && !e.game ? `<p class="ev-notes">${esc(e.desc.slice(0, 400))}${e.desc.length > 400 ? "…" : ""}</p>` : ""}
    </div>
    ${local ? sendLinks(e) + `<div class="ev-acts"><button class="btn" data-ev-edit="${esc(e.id)}">${ic("pencil")} Edit</button><button class="btn danger" data-ev-del="${esc(e.id)}">${ic("trash-2")} Delete</button></div>` : ""}
    ${e.game ? `<button class="btn wide" data-cal-scores>${ic("trophy")} Open Scores</button>` : ""}
    ${!local && !e.game ? `<p class="hint">From your ${esc(e.cal)} calendar — edit it there.</p>` : ""}`);
}

// ============================================================ brief
let briefEvents = [];
let backSpot = null;
function showBackPill(label) {
  let b = $("#backPill");
  if (!b) { b = document.createElement("button"); b.id = "backPill"; b.className = "back-pill"; b.dataset.backPill = ""; document.body.append(b); }
  b.innerHTML = `${ic("chevron-left")} Back to ${esc(label)}`;
  b.hidden = false;
}
function hideBackPill() { const b = $("#backPill"); if (b) b.hidden = true; backSpot = null; }
function goBack() {
  const spot = backSpot;
  hideBackPill();
  if (!spot) return;
  if (spot.view && document.body.dataset.view !== spot.view) setView(spot.view);
  requestAnimationFrame(() => scrollTo({ top: spot.y, behavior: "smooth" }));
}
function goToSection(id, from = "Your brief") {
  const spot = { view: document.body.dataset.view || "home", y: scrollY };
  if (cfg.collapsed?.[id]) { delete cfg.collapsed[id]; save(); $(`#sec-${id}`)?.classList.remove("collapsed"); }
  const el = $(`#sec-${id}`);
  if (!el) return;
  if (matchMedia("(max-width: 680px)").matches) {
    if (["sports", "weather", "news", "markets", "calendar", "nearby"].includes(id)) { setView(id); backSpot = spot; showBackPill(from); return; }
    if (document.body.dataset.view && document.body.dataset.view !== "home") setView("home");
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  backSpot = spot;
  showBackPill(from);
}
function renderBrief() {
  const body = $("#brief-body");
  if (!body) return;
  const rows = [];
  // weather
  const w = data.weather.find((x) => x.d);
  if (w) {
    const cur = w.d.current, dl = w.d.daily, hr = w.d.hourly;
    const [icon, desc] = wmo(cur.weather_code, cur.is_day);
    const nowIdx = Math.max(0, hr.time.findIndex((t) => t >= cur.time.slice(0, 13)));
    const today = cur.time.slice(0, 10);
    let rain = "";
    for (let j = nowIdx; j < hr.time.length && hr.time[j].startsWith(today); j++)
      if (hr.precipitation_probability[j] >= 50) { const hh = +hr.time[j].slice(11, 13); rain = ` ${[51,53,55,56,57,61,63,65,66,67,80,81,82].includes(hr.weather_code[j]) || true ? "Rain" : "Precipitation"} likely around ${hh % 12 || 12} ${hh < 12 ? "AM" : "PM"}.`; break; }
    const aq = w.aqi != null ? ` Air quality ${aqiLabel(w.aqi).toLowerCase()}.` : "";
    rows.push(`<div class="br-row">${icon}<div><button class="br-link" data-goto="weather"><b>${Math.round(cur.temperature_2m)}° and ${esc(desc.toLowerCase())}</b> in ${esc(w.c.name.split(",")[0])} ${ic("chevron-right", "xs")}</button>${cur._next ? ` <b>${esc(cur._next)}.</b>` : ""} High ${Math.round(dl.temperature_2m_max[0])}°, low ${Math.round(dl.temperature_2m_min[0])}°.${rain}${aq}</div></div>`);
    for (const a of data.weather.flatMap((x) => (x.alerts || []).map((al) => ({ al, city: x.c.name.split(",")[0] }))).slice(0, 2))
      rows.push(`<div class="br-row warn">${ic("triangle-alert")}<div><button class="br-link" data-goto="weather"><b>${esc(a.al.event)}</b> for ${esc(a.city)}${a.al.ends ? ` until ${esc(when(a.al.ends))}` : ""}. ${ic("chevron-right", "xs")}</button></div></div>`);
  }
  // commute
  const cm = commuteRow(); if (cm) rows.push(cm);
  // calendar: every event is tappable; the summary jumps to today in the calendar
  if (data.calendar) {
    const now = new Date(), end = new Date(); end.setHours(23, 59, 59);
    const todays = data.calendar.events.filter((e) => e.end > now && e.start <= end);
    const left = todays.filter((e) => !e.allDay);
    const allDay = todays.filter((e) => e.allDay);
    briefEvents = [...left, ...allDay];
    const chips = briefEvents.slice(0, 6).map((e, i) => `<button class="br-ev" data-brief-ev="${i}"><i style="background:${esc(e.color || LOCAL_COLOR)}"></i><span class="br-ev-t">${e.allDay ? "All day" : e.start <= now ? "Now" : hm(e.start)}</span> ${esc(e.title || "Busy")}</button>`).join("");
    const more = briefEvents.length > 6 ? `<button class="br-ev more" data-brief-cal>+${briefEvents.length - 6} more</button>` : "";
    if ((cfg.calendars || []).length || (cfg.events || []).length || briefEvents.length)
      rows.push(`<div class="br-row">${ic("calendar-days")}<div><button class="br-link" data-brief-cal>${left.length ? `<b>${left.length} ${left.length === 1 ? "event" : "events"} left today</b>` : "<b>No more meetings today</b>"}${allDay.length ? ` · ${allDay.length} all-day` : ""} ${ic("chevron-right", "xs")}</button>${chips || more ? `<div class="br-evs">${chips}${more}</div>` : ""}</div></div>`);
  }
  // sports
  const mine = data.sports.flatMap(({ L, events }) => (events || []).filter((e) => isMine(L, e)).map((e) => ({ e, L })));
  const live = mine.filter((x) => x.e.state === "in");
  const recent = mine.filter((x) => x.e.state === "post" && Date.now() - new Date(x.e.date) < 30 * 3600e3);
  const tonight = mine.filter((x) => x.e.state === "pre" && sameDay(new Date(x.e.date), new Date()));
  const seenG = new Set();
  const sport = [];
  for (const { e, L } of [...live, ...recent, ...tonight]) {
    if (seenG.has(e.id)) continue; seenG.add(e.id);
    const [a, b] = [e.teams.find((t) => t.homeAway === "away"), e.teams.find((t) => t.homeAway === "home")];
    if (!a || !b) continue;
    const fin = e.state === "post", liveG = e.state === "in";
    const tl = (t, o) => `<span class="bs-t ${fin && +t.score < +o.score ? "lose" : ""} ${(L.teams || []).includes(t.abbr) ? "mine" : ""}">${imgOr(t.logo, t.abbr, "bs-logo")}<span class="bs-n">${esc(t.abbr || t.name)}</span>${liveG || fin ? `<b class="bs-s">${esc(t.score ?? "")}</b>` : ""}</span>`;
    const st = liveG ? `<span class="pill live">LIVE</span><span class="bs-d">${esc(e.detail)}</span>` : fin ? `<span class="pill final">${esc(e.detail || "Final")}</span>` : `<span class="bs-d">${hm(e.date)}${e.broadcasts?.length ? ` · ${esc(e.broadcasts[0])}` : ""}</span>`;
    sport.push(`<button class="bs-game ${liveG ? "is-live" : ""}" data-game="${esc(e.id)}" data-path="${esc(LEAGUES[L.key]?.path || "")}" title="${esc(matchup(e))}">${leagueBadge(L.key, "bs-lg")}${tl(a, b)}<span class="bs-at">${liveG || fin ? "–" : "@"}</span>${tl(b, a)}<span class="bs-st">${st}</span>${ic("chevron-right", "xs")}</button>`);
  }
  if (sport.length) rows.push(`<div class="br-row">${ic("trophy")}<div class="bs-list">${sport.slice(0, 5).join("")}</div></div>`);
  // markets
  const idx = ["^GSPC", "^IXIC", "^DJI"].map((s) => data.quotes[s]).filter((q) => q && !q.error);
  if (idx.length) {
    const movers = cfg.markets.groups.flatMap((g) => g.symbols).filter((s) => !/^\^|=X$|=F$/.test(s)).map((s) => data.quotes[s]).filter((q) => q && !q.error && q.pct != null).sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct));
    const top = movers[0];
    rows.push(`<div class="br-row">${ic("trending-up")}<div><button class="br-link" data-goto="markets">${marketOpen() ? "" : "<b>Market closed.</b> "}${idx.map((q) => `${esc(label(q.symbol))} <span class="${cls(q.pct)}">${sign(q.pct)}${fmtNum(q.pct, 2)}%</span>`).join(" · ")}${top ? `. Top mover: <b>${esc(label(top.symbol))}</b> <span class="${cls(top.pct)}">${sign(top.pct)}${fmtNum(top.pct, 1)}%</span>` : ""}. ${ic("chevron-right", "xs")}</button></div></div>`);
  }
  // headlines
  const cat = cfg.news.categories.find((c) => c.on && data.news[c.id]?.items?.length);
  if (cat) rows.push(`<div class="br-row">${ic("newspaper")}<div class="br-heads">${data.news[cat.id].items.slice(0, 3).map((i) => `<a href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.title)}</a>`).join("")}</div></div>`);
  rows.push(...extrasRows());
  body.innerHTML = rows.length ? `<div class="brief">${rows.join("")}</div>` : skeleton(4);
  loadExtras();
  loadCommute();
}

// ============================================================ modal, game details, standings
function openModal(title, html) {
  if ($("#modal")) $("#modal").dataset.evopen = "";
  $("#modal").classList.remove("sheet-full");
  $("#modalTitle").innerHTML = title;
  $("#modalBody").innerHTML = html;
  $("#modal").hidden = false;
  document.body.classList.add("modal-open");
}
function closeModal() {
  // closing the welcome screen counts as finishing it, so it never comes back on its own
  if (cfg.needsSetup && $("#modal .w-sync")) { delete cfg.needsSetup; save(); setTimeout(ensureBackup, 1500); }
  $("#modal").hidden = true;
  $("#modal").dataset.evopen = "";
  $("#modal").classList.remove("sheet-full");
  document.body.classList.remove("modal-open");
  clearInterval(openModal.timer);
}
async function espnOrProxy(direct, proxy) {
  try { return await espnJSON(direct); } catch { return await api(proxy); }
}
async function showGame(path, id) {
  if (showGame.id !== id) { gdState.tab = "cast"; gdState.team = 0; gdState.period = "all"; }
  showGame.id = id; showGame.path = path;
  const lg = Object.values(LEAGUES).find((l) => l.path === path);
  openModal(`${lg ? lg.name : ""} game`, skeleton(6));
  const load = async () => {
    try {
      const d = await espnOrProxy(`${ESPN}${path}/summary?event=${id}`, `/api/sports?path=${path}&kind=summary&event=${id}`);
      showGame.d = d;
      const keepTop = $("#modalBody").scrollTop;
      const fg = findGame(id);
      $("#modalBody").innerHTML = (fg && fg.e.state !== "post" ? `<div class="gv-bar">${voiceBtn(fg.e, true)}<small>Calls out the start, every score and the final while Daily HQ is open</small><button class="btn gv-test" data-vtest>Test</button></div>` : "") + gameDetailHTML(d, path, id);
      $("#modalBody").scrollTop = keepTop;
      const st = d.header?.competitions?.[0]?.status?.type?.state;
      if (st !== "in") clearInterval(openModal.timer);
    } catch { $("#modalBody").innerHTML = `<div class="err">Couldn't load game details right now.</div>`; }
  };
  await load();
  clearInterval(openModal.timer);
  openModal.timer = setInterval(() => { if (!$("#modal").hidden) load(); }, 30000);
}
// ESPN-style game page: Gamecast · Box score · Plays · Team stats · Matchup
const GD_TABS = [["cast", "Gamecast"], ["box", "Box score"], ["plays", "Plays"], ["stats", "Team stats"], ["match", "Matchup"]];
const gdState = { tab: "cast", team: 0, period: "all" };
function gameDetailHTML(d, path, id) {
  const comp = d.header?.competitions?.[0] || {};
  const espnUrl = (d.header?.links || []).find((l) => (l.rel || []).includes("summary"))?.href || `https://www.espn.com/${path.split("/")[1]}/game/_/gameId/${id}`;
  if (!comp.competitors?.length) return `<div class="empty">Details for this game aren't available yet.</div><a class="btn wide" href="${esc(espnUrl)}" target="_blank" rel="noopener">Open on ESPN ${ic("external-link", "xs")}</a>`;
  const st = comp.status?.type || {};
  const pre = st.state === "pre", live = st.state === "in";
  const teams = [...(comp.competitors || [])].sort((a) => (a.homeAway === "away" ? -1 : 1));
  const byId = Object.fromEntries(teams.map((t) => [String(t.team?.id ?? t.id), t]));
  const ab = (t) => t?.team?.abbreviation || "";
  const logo = (t, cls = "") => { const u = t?.team?.logos?.[0]?.href || t?.team?.logo; return u ? `<img class="${cls}" src="${esc(u)}" alt="" loading="lazy">` : ""; };
  const sportOf = path.split("/")[0], hockey = sportOf === "hockey", base = sportOf === "baseball", soccer = sportOf === "soccer";
  // ---- header
  const head = `<div class="gd-head">${teams.map((t) => `<div class="gd-team ${t.winner ? "win" : ""}">${logo(t)}<span>${esc(t.team?.shortDisplayName || t.team?.displayName)}</span><b>${pre ? "" : esc(t.score ?? "")}</b><small>${esc(t.record?.[0]?.summary || t.records?.[0]?.summary || "")}</small></div>`).join(`<div class="gd-vs">${live ? `<span class="pill live">LIVE</span>` : ""}<span>${esc(pre ? when(comp.date || d.header?.competitions?.[0]?.date) : st.shortDetail || st.detail || "")}</span></div>`)}</div>`;
  const tabs = `<div class="gd-tabs" role="tablist">${GD_TABS.filter(([k]) => !(pre && (k === "box" || k === "plays" || k === "stats"))).map(([k, l]) => `<button role="tab" data-gdtab="${k}" class="${gdState.tab === k ? "on" : ""}">${l}</button>`).join("")}</div>`;
  if (pre && ["box", "plays", "stats"].includes(gdState.tab)) gdState.tab = "cast";
  // ---- shared pieces
  const periods = Math.max(0, ...teams.map((t) => (t.linescores || []).length));
  const reg = hockey ? 3 : base ? 9 : soccer ? 2 : 4;
  const pLabel = (i) => (i + 1 > reg ? (hockey ? (i === 3 ? "OT" : "SO") : base ? i + 1 : "OT") : i + 1);
  const line = periods ? `<div class="gd-scroll"><table class="gd-line"><thead><tr><th></th>${Array.from({ length: periods }, (_, i) => `<th>${pLabel(i)}</th>`).join("")}<th>T</th></tr></thead><tbody>${teams.map((t) => `<tr><td>${logo(t, "gd-mini")}${esc(ab(t))}</td>${Array.from({ length: periods }, (_, i) => `<td>${esc(t.linescores?.[i]?.displayValue ?? "")}</td>`).join("")}<td><b>${esc(t.score ?? "")}</b></td></tr>`).join("")}</tbody></table></div>` : "";
  // plays (hockey/basketball/baseball/soccer use d.plays; football uses drives)
  let plays = d.plays || [];
  if (!plays.length && d.drives) plays = [...(d.drives.previous || []), ...(d.drives.current ? [d.drives.current] : [])].flatMap((dr) => (dr.plays || []).map((p) => ({ ...p, team: p.team || dr.team })));
  if (!plays.length && d.keyEvents) plays = d.keyEvents;
  const scoring = (d.scoringPlays?.length ? d.scoringPlays : plays.filter((p) => p.scoringPlay)).slice(-30);
  const per = (p) => p.period?.displayValue || (p.period?.number ? (hockey ? `${["1st", "2nd", "3rd"][p.period.number - 1] || "OT"}` : `Q${p.period.number}`) : "");
  const tmOf = (p) => byId[String(p.team?.id ?? "")];
  const playRow = (p) => { const tm = tmOf(p); return `<li class="${p.scoringPlay ? "sc" : ""}"><span class="gd-when">${esc(per(p))}${p.clock?.displayValue ? ` ${esc(p.clock.displayValue)}` : ""}</span>${tm ? logo(tm, "gd-mini") : `<span class="gd-mini"></span>`}<span class="gd-ptxt">${p.scoringPlay && p.awayScore != null ? `<b>${esc(p.awayScore)}–${esc(p.homeScore)}</b> ` : ""}${esc(p.text || p.type?.text || "")}</span></li>`; };
  // win probability
  const wp = (d.winprobability || []).slice(-1)[0];
  let homeP = wp ? wp.homeWinPercentage : null;
  if (homeP == null && d.predictor) { const hp = d.predictor.homeTeam?.gameProjection ?? d.predictor.homeTeam?.teamChanceLoss; homeP = hp != null ? Number(d.predictor.homeTeam?.gameProjection) / 100 : null; }
  const home = teams.find((t) => t.homeAway === "home") || teams[1], away = teams.find((t) => t.homeAway === "away") || teams[0];
  const wpHTML = homeP != null && !isNaN(homeP) && st.state !== "post" ? `<h4 class="gd-h">${pre ? "Matchup predictor" : "Win probability"}</h4><div class="gd-wp"><span>${logo(away, "gd-mini")}<b>${Math.round((1 - homeP) * 100)}%</b></span><div class="gd-wpbar"><i style="width:${Math.round((1 - homeP) * 100)}%"></i></div><span><b>${Math.round(homeP * 100)}%</b>${logo(home, "gd-mini")}</span></div>` : "";
  // leaders side by side
  const leaders = (d.leaders || []).map((tl) => `<div class="gd-lcol"><div class="gd-lteam">${logo(byId[String(tl.team?.id)] || { team: tl.team }, "gd-mini")}<b>${esc(tl.team?.abbreviation || "")}</b></div>${(tl.leaders || []).slice(0, 3).map((c) => { const L = c.leaders?.[0]; if (!L) return ""; return `<div class="gd-ldr">${L.athlete?.headshot?.href ? `<img src="${esc(L.athlete.headshot.href)}" alt="" loading="lazy">` : `<span class="gd-hs"></span>`}<span><small>${esc(c.displayName || c.name || "")}</small><b>${esc(L.athlete?.shortName || L.athlete?.displayName || "")}</b><em>${esc(L.displayValue || "")}</em></span></div>`; }).join("")}</div>`).join("");
  const info = d.gameInfo || {};
  const nets = [...new Set((comp.broadcasts || []).map((b) => b.media?.shortName || b.names?.join(", ")).filter(Boolean))];
  const watchHTML = watchBlock(nets.length ? nets : [...new Set((comp.geoBroadcasts || []).map((g) => g?.media?.shortName).filter(Boolean))], `${away?.team?.displayName || ""} vs ${home?.team?.displayName || ""}`, st.state);
  const pick = d.pickcenter?.[0] || d.odds?.[0];
  const odds = cfg.sports.odds !== false && pick?.details ? `<div class="gd-kv"><span>Line</span><b>${esc(pick.details)}</b></div>${pick.overUnder != null ? `<div class="gd-kv"><span>Over/under</span><b>${esc(pick.overUnder)}</b></div>` : ""}` : "";
  const infoHTML = `<h4 class="gd-h">Game info</h4><div class="gd-info">${info.venue?.fullName ? `<div class="gd-kv"><span>Venue</span><b>${esc(info.venue.fullName)}${info.venue.address?.city ? ` · ${esc(info.venue.address.city)}${info.venue.address.state ? `, ${esc(info.venue.address.state)}` : ""}` : ""}</b></div>` : ""}${nets.length ? `<div class="gd-kv"><span>TV</span><b>${esc(nets.join(", "))}</b></div>` : ""}${info.attendance ? `<div class="gd-kv"><span>Attendance</span><b>${Number(info.attendance).toLocaleString()}</b></div>` : ""}${odds}${(info.officials || []).length ? `<div class="gd-kv"><span>Officials</span><b>${esc(info.officials.slice(0, 4).map((o) => o.displayName || o.fullName).join(", "))}</b></div>` : ""}</div>`;
  const recap = d.article?.headline ? `<a class="gd-recap" href="${esc(d.article.links?.web?.href || espnUrl)}" target="_blank" rel="noopener"><small>${st.state === "post" ? "Recap" : "Preview"}</small><b>${esc(d.article.headline)}</b>${d.article.description ? `<span>${esc(d.article.description)}</span>` : ""}</a>` : "";
  const vids = (d.videos || []).filter((v) => v.links?.web?.href || v.links?.mobile?.href).slice(0, 6);
  const vidHTML = vids.length ? `<h4 class="gd-h">Highlights</h4><div class="gd-vids">${vids.map((v) => `<a href="${esc(v.links?.mobile?.href || v.links?.web?.href)}" target="_blank" rel="noopener">${v.thumbnail ? `<img src="${esc(v.thumbnail)}" alt="" loading="lazy">` : ""}<span>${esc(v.headline || "")}${v.duration ? ` <small>${Math.floor(v.duration / 60)}:${String(v.duration % 60).padStart(2, "0")}</small>` : ""}</span></a>`).join("")}</div>` : "";
  let body = "";
  if (gdState.tab === "cast") {
    const last = live && plays.length ? plays[plays.length - 1] : null;
    body = (last ? `<div class="gd-last"><small>Last play</small>${playRow(last).replace(/^<li[^>]*>|<\/li>$/g, "")}</div>` : "") + line + wpHTML +
      (scoring.length ? `<h4 class="gd-h">Scoring summary</h4><ol class="gd-plays">${scoring.map(playRow).join("")}</ol>` : "") +
      watchHTML + (leaders ? `<h4 class="gd-h">${pre ? "Players to watch" : "Game leaders"}</h4><div class="gd-leaders">${leaders}</div>` : "") + recap + vidHTML + infoHTML;
  } else if (gdState.tab === "box") {
    const pl = d.boxscore?.players || [];
    if (!pl.length) body = `<div class="empty">The box score isn't available for this game.</div>`;
    else {
      const ti = Math.min(gdState.team, pl.length - 1), T = pl[ti];
      body = `<div class="gd-seg">${pl.map((x, i) => `<button data-gdteam="${i}" class="${i === ti ? "on" : ""}">${logo({ team: x.team }, "gd-mini")}${esc(x.team?.abbreviation || x.team?.shortDisplayName || "")}</button>`).join("")}</div>` +
        (T.statistics || []).map((g) => {
          const labels = g.labels || g.names || [];
          const ath = (g.athletes || []).filter((a) => a.athlete);
          if (!ath.length) return "";
          return `<h4 class="gd-h">${esc(g.name || g.text || g.type || "Players")}</h4><div class="gd-scroll"><table class="gd-box"><thead><tr><th>Player</th>${labels.map((l) => `<th>${esc(l)}</th>`).join("")}</tr></thead><tbody>${ath.map((a) => `<tr class="${a.starter ? "st" : ""}"><td><b>${esc(a.athlete.shortName || a.athlete.displayName)}</b>${a.athlete.position?.abbreviation ? ` <small>${esc(a.athlete.position.abbreviation)}</small>` : ""}</td>${a.didNotPlay ? `<td colspan="${labels.length}" class="dnp">${esc(a.reason || "Did not play")}</td>` : (a.stats || []).map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}${g.totals?.length ? `<tr class="tot"><td>Team</td>${g.totals.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>` : ""}</tbody></table></div>`;
        }).join("");
    }
  } else if (gdState.tab === "plays") {
    if (!plays.length) body = `<div class="empty">Play-by-play isn't available for this game.</div>`;
    else {
      const pers = [...new Set(plays.map(per).filter(Boolean))];
      const sel = gdState.period === "all" || !pers.includes(gdState.period) ? (live ? "all" : "all") : gdState.period;
      const list = plays.filter((p) => sel === "all" || per(p) === sel).slice().reverse();
      body = `<div class="nb-filters"><button data-gdper="all" class="${sel === "all" ? "on" : ""}">All</button><button data-gdper="scoring" class="${gdState.period === "scoring" ? "on" : ""}">Scoring</button>${pers.map((x) => `<button data-gdper="${esc(x)}" class="${sel === x ? "on" : ""}">${esc(x)}</button>`).join("")}</div>
        <ol class="gd-plays gd-pbp">${(gdState.period === "scoring" ? scoring.slice().reverse() : list).slice(0, 300).map(playRow).join("")}</ol>`;
    }
  } else if (gdState.tab === "stats") {
    const tt = d.boxscore?.teams || [];
    if (tt.length < 2) body = `<div class="empty">Team stats aren't available for this game.</div>`;
    else {
      const [A, B] = tt[0].homeAway === "home" ? [tt[1], tt[0]] : tt;
      const name = (x) => x.label || x.displayName || x.abbreviation || x.name;
      const rows = (A.statistics || []).map((sa) => { const sb = (B.statistics || []).find((x) => x.name === sa.name) || {}; const va = parseFloat(sa.displayValue), vb = parseFloat(sb.displayValue); const tot = (isFinite(va) ? va : 0) + (isFinite(vb) ? vb : 0); const pa = tot > 0 && isFinite(va) && isFinite(vb) && !/[-:]/.test(sa.displayValue) ? (va / tot) * 100 : null; return `<div class="gd-ts"><b>${esc(sa.displayValue ?? "")}</b><span>${esc(name(sa) || "")}${pa != null ? `<i class="gd-tsbar"><u style="width:${pa}%"></u></i>` : ""}</span><b>${esc(sb.displayValue ?? "")}</b></div>`; }).join("");
      body = `<div class="gd-ts gd-tsh">${logo(A, "gd-mini")}<span></span>${logo(B, "gd-mini")}</div>${rows}`;
    }
  } else {
    // matchup: season series, last five, injuries, standings, news
    const ser = (d.seasonseries || [])[0];
    const serHTML = ser?.events?.length ? `<h4 class="gd-h">Season series <small>${esc(ser.summary || "")}</small></h4><div class="gd-ser">${ser.events.map((e) => { const cs = e.competitors || []; return `<div><small>${esc(new Date(e.date).toLocaleDateString([], { month: "short", day: "numeric" }))}</small>${cs.map((c) => `<span class="${c.winner ? "w" : ""}">${esc(c.team?.abbreviation || "")} ${esc(c.score ?? "")}</span>`).join("")}${e.statusType?.state === "pre" || e.status?.type?.state === "pre" ? "" : ""}</div>`; }).join("")}</div>` : "";
    const l5 = (d.lastFiveGames || []).map((tm) => `<div class="gd-l5"><div class="gd-lteam">${logo({ team: tm.team }, "gd-mini")}<b>${esc(tm.team?.abbreviation || tm.team?.displayName || "")}</b><span class="gd-form">${(tm.events || []).map((e) => `<i class="${/W/.test(e.gameResult) ? "w" : /L/.test(e.gameResult) ? "l" : "t"}">${esc(e.gameResult || "")}</i>`).join("")}</span></div>${(tm.events || []).map((e) => `<div class="gd-l5r"><span>${esc(e.atVs || "")} ${esc(e.opponent?.abbreviation || "")}</span><b>${esc(e.gameResult || "")} ${esc(e.score || "")}</b><small>${e.gameDate ? esc(new Date(e.gameDate).toLocaleDateString([], { month: "short", day: "numeric" })) : ""}</small></div>`).join("")}</div>`).join("");
    const inj = (d.injuries || []).map((tm) => { const list = (tm.injuries || []).filter((x) => x.athlete?.displayName).slice(0, 10); if (!list.length) return ""; return `<div class="gd-inj"><b>${esc(tm.team?.abbreviation || tm.team?.displayName || "")}</b><ul>${list.map((x) => `<li>${esc(x.athlete.displayName)}${x.athlete.position?.abbreviation ? ` <small>${esc(x.athlete.position.abbreviation)}</small>` : ""} — <span class="inj-st">${esc(x.status || x.type?.description || "Out")}</span>${x.details?.type ? ` <small>(${esc(x.details.type)})</small>` : ""}</li>`).join("")}</ul></div>`; }).join("");
    const grp = (d.standings?.groups || []).map((g) => { const ents = g.standings?.entries || []; if (!ents.length) return ""; const cols = (ents[0].stats || []).slice(0, 4); return `<h4 class="gd-h">${esc(g.header || "Standings")}</h4><div class="gd-scroll"><table class="gd-box gd-std"><thead><tr><th>Team</th>${cols.map((c) => `<th>${esc(c.abbreviation || c.shortDisplayName || c.name || "")}</th>`).join("")}</tr></thead><tbody>${ents.map((en) => `<tr class="${teams.some((t) => ab(t) === en.team?.abbreviation || t.team?.displayName === en.team) ? "st" : ""}"><td>${esc(en.team?.abbreviation || en.team?.displayName || en.team || "")}</td>${cols.map((c) => `<td>${esc((en.stats || []).find((x) => x.name === c.name)?.displayValue ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }).join("");
    const news = (d.news?.articles || []).filter((a) => a.links?.web?.href).slice(0, 5).map((a) => `<a class="wn-i" href="${esc(a.links.web.href)}" target="_blank" rel="noopener"><span><b>${esc(a.headline)}</b><small>${esc(a.published ? ago(Date.parse(a.published)) : "")}</small></span></a>`).join("");
    body = wpHTML + serHTML + (l5 ? `<h4 class="gd-h">Last 5 games</h4><div class="gd-l5s">${l5}</div>` : "") + (inj ? `<h4 class="gd-h">Injuries</h4><div class="gd-injs">${inj}</div>` : "") + grp + (news ? `<h4 class="gd-h">News</h4><div class="gd-news">${news}</div>` : "");
    if (!body) body = `<div class="empty">No matchup details for this game yet.</div>`;
  }
  return head + tabs + `<div class="gd-body">${body}</div>` + `<a class="btn wide gd-espn" href="${esc(espnUrl)}" target="_blank" rel="noopener">Open on ESPN ${ic("external-link", "xs")}</a>`;
}
const STANDING_COLS = {
  hockey: [["gamesPlayed", "GP"], ["wins", "W"], ["losses", "L"], ["otLosses", "OTL"], ["points", "PTS"], ["pointsFor", "GF"], ["pointsAgainst", "GA"], ["differential", "DIFF"], ["streak", "STRK"]],
  basketball: [["wins", "W"], ["losses", "L"], ["winPercent", "PCT"], ["gamesBehind", "GB"], ["avgPointsFor", "PPG"], ["avgPointsAgainst", "OPP"], ["differential", "DIFF"], ["streak", "STRK"]],
  football: [["wins", "W"], ["losses", "L"], ["ties", "T"], ["winPercent", "PCT"], ["pointsFor", "PF"], ["pointsAgainst", "PA"], ["differential", "DIFF"], ["streak", "STRK"]],
  baseball: [["wins", "W"], ["losses", "L"], ["winPercent", "PCT"], ["gamesBehind", "GB"], ["pointsFor", "RS"], ["pointsAgainst", "RA"], ["differential", "DIFF"], ["streak", "STRK"]],
  soccer: [["gamesPlayed", "GP"], ["wins", "W"], ["ties", "D"], ["losses", "L"], ["pointsFor", "F"], ["pointsAgainst", "A"], ["pointDifferential", "GD"], ["points", "PTS"]],
};
async function showStandings(key) {
  const L = LEAGUES[key];
  const mineTeams = cfg.sports.leagues.find((x) => x.key === key)?.teams || [];
  openModal(`${leagueBadge(key)} ${L.name} standings`, skeleton(8));
  try {
    const d = await espnOrProxy(`https://site.api.espn.com/apis/v2/sports/${L.path}/standings`, `/api/sports?path=${L.path}&kind=standings`);
    const groups = [];
    const walk = (n) => { if (n?.standings?.entries?.length) groups.push({ name: n.name || n.abbreviation || L.name, entries: n.standings.entries }); (n?.children || []).forEach(walk); };
    walk(d);
    const sport = L.path.split("/")[0];
    const cols = STANDING_COLS[sport] || STANDING_COLS.basketball;
    const stat = (e, n) => e.stats?.find((s) => s.name === n || s.type === n.toLowerCase())?.displayValue ?? "";
    const num = (e, n) => Number(e.stats?.find((s) => s.name === n)?.value ?? 0);
    const sortKey = sport === "hockey" || sport === "soccer" ? "points" : "winPercent";
    $("#modalBody").innerHTML = groups.length
      ? groups.map((g) => `<h4 class="gd-h">${esc(g.name)}</h4><table class="st-table"><thead><tr><th>#</th><th class="tl">Team</th>${cols.map(([, h]) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
          [...g.entries].sort((a, b) => num(b, sortKey) - num(a, sortKey)).map((e, i) => `<tr class="${mineTeams.includes(e.team?.abbreviation) ? "mine" : ""}"><td>${i + 1}</td><td class="tl">${e.team?.logos?.[0]?.href ? `<img src="${esc(e.team.logos[0].href)}" alt="">` : ""}${esc(e.team?.shortDisplayName || e.team?.displayName)}</td>${cols.map(([n]) => `<td>${esc(stat(e, n))}</td>`).join("")}</tr>`).join("")
        }</tbody></table>`).join("")
      : `<div class="empty">Standings aren't available right now.</div>`;
  } catch { $("#modalBody").innerHTML = `<div class="err">Couldn't load standings right now.</div>`; }
}

// ============================================================ air quality
const aqiLabel = (v) => (v <= 50 ? "Good" : v <= 100 ? "Moderate" : v <= 150 ? "Unhealthy for sensitive groups" : v <= 200 ? "Unhealthy" : "Very unhealthy");
const aqiCls = (v) => (v <= 50 ? "aq-good" : v <= 100 ? "aq-mod" : "aq-bad");
const uvLabel = (v) => (v < 3 ? "Low" : v < 6 ? "Moderate" : v < 8 ? "High" : "Very high");

// ============================================================ alerts (in-app + device notifications)
const SEEN_KEY = pkey("dailyhq.alertsSeen"), LOG_KEY = pkey("dailyhq.alertLog");
// On the very first run, quietly record what's already happening instead of alerting on it
let alertsBootstrap = !store.get(SEEN_KEY);
const alertsLoaded = new Set();
function checkAlerts(kind) {
  if (kind) alertsLoaded.add(kind);
  const A = cfg.alerts || {};
  const cands = [];
  const etDay = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
  const muted = new Set(A.mute || []);
  if (A.gameStart || A.finals || A.pregame) for (const { L, events } of data.sports) for (const e of events || []) {
    if (!isMine(L, e) || muted.has(`lg:${L.key}`)) continue;
    if ((L.teams || []).filter((ab) => e.teams.some((t) => t.abbr === ab)).every((ab) => muted.has(`tm:${L.key}:${ab}`))) continue;
    const [a, b] = [e.teams.find((t) => t.homeAway === "away"), e.teams.find((t) => t.homeAway === "home")];
    if (!a || !b) continue;
    const lgName = LEAGUES[L.key]?.name || "";
    const mineT = [a, b].find((t) => (L.teams || []).includes(t.abbr)) || a;
    const tm = (t) => ({ abbr: t.abbr, logo: t.logo, name: t.name, score: t.score, record: t.record, winner: t.winner, mine: (L.teams || []).includes(t.abbr) });
    const vis = { t: "game", lg: L.key, a: tm(a), b: tm(b), path: LEAGUES[L.key]?.path, id: e.id, icon: mineT.logo, state: e.state, detail: e.detail, tv: (e.broadcasts || []).slice(0, 2).join(", ") };
    const mins = (new Date(e.date) - Date.now()) / 6e4;
    if (A.pregame && e.state === "pre" && mins > 0 && mins <= 30) cands.push({ id: `pre-${e.id}`, title: `${lgName} · Starting soon: ${a.name} @ ${b.name}`, body: `${hm(e.date)}${e.broadcasts?.length ? ` on ${e.broadcasts.slice(0, 2).join(", ")}` : ""}`, vis: { ...vis, state: "pre", detail: hm(e.date) } });
    if (A.gameStart && e.state === "in") cands.push({ id: `start-${e.id}`, title: `${lgName} · Game on: ${a.name} @ ${b.name}`, body: e.broadcasts?.length ? `Watch on ${e.broadcasts.slice(0, 2).join(", ")}` : e.detail, vis: { ...vis, live: true } });
    if (A.finals && e.state === "post" && Date.now() - new Date(e.date) < 8 * 3600e3) cands.push({ id: `final-${e.id}`, title: `${lgName} · Final: ${a.name} ${a.score}, ${b.name} ${b.score}`, body: e.detail, vis });
  }
  if (A.rainToday) for (const w of data.weather) {
    if (muted.has(`city:${w.c.name}`) || !w.d) continue;
    const pop = w.d.daily?.precipitation_probability_max?.[0] ?? 0, code = w.d.daily?.weather_code?.[0];
    if (pop >= 60 && new Date().getHours() >= 6) cands.push({ id: `rain-${w.c.name}-${etDay}`, title: `${[71, 73, 75, 77, 85, 86].includes(code) ? "Snow" : "Rain"} likely today · ${w.c.name.split(",")[0]}`, body: `${pop}% chance — high ${Math.round(w.d.daily.temperature_2m_max[0])}°`, vis: { t: "wx", ev: [71, 73, 75, 77, 85, 86].includes(code) ? "snow" : "rain" } });
  }
  if (A.weather) for (const w of data.weather) for (const al of w.alerts || []) if (!muted.has(`city:${w.c.name}`)) cands.push({ id: `wx-${w.c.name}-${al.event}-${al.ends}`, title: `${al.event}`, body: `${w.c.name}${al.ends ? ` until ${when(al.ends)}` : ""}`, vis: { t: "wx", ev: al.event } });
  if (+A.eventMins && data.calendar) for (const e of data.calendar.events || []) {
    if (e.allDay || muted.has(`cal:${e.cal}`)) continue;
    const mins = (e.start - Date.now()) / 6e4;
    if (mins > 0 && mins <= +A.eventMins) cands.push({ id: `ev-${e.uid || e.id || e.title}-${+e.start}`, title: `${e.title || "Event"} in ${Math.max(1, Math.round(mins))} min`, body: [hm(e.start), placeOf(e), joinLink(e) ? "Tap to join" : ""].filter(Boolean).join(" · "), vis: { t: "cal", color: e.color, join: joinLink(e) } });
  }
  if (+A.movePct) for (const s of new Set(cfg.markets.groups.filter((g) => !muted.has(`board:${g.name}`)).flatMap((g) => g.symbols))) {
    const q = data.quotes[s];
    if (!q || q.error || q.pct == null || Math.abs(q.pct) < +A.movePct) continue;
    cands.push({ id: `move-${s}-${etDay}-${Math.floor(Math.abs(q.pct) / +A.movePct)}-${q.pct > 0 ? "u" : "d"}`, title: `${label(s)} ${q.pct > 0 ? "up" : "down"} ${fmtNum(Math.abs(q.pct), 1)}% today`, body: `${fmtNum(q.price, priceDigits(q.price))} · ${q.name}`, vis: { t: "mk", sym: s, up: q.pct > 0, icon: stockLogo(s) } });
  }
  for (const pt of A.prices || []) {
    const q = data.quotes[pt.symbol];
    if (!q || q.error) continue;
    if (pt.above && q.price >= +pt.above) cands.push({ id: `px-${pt.symbol}-a${pt.above}-${etDay}`, title: `${label(pt.symbol)} above ${pt.above}`, body: `Now ${fmtNum(q.price, priceDigits(q.price))}`, vis: { t: "mk", sym: pt.symbol, up: true, icon: stockLogo(pt.symbol) } });
    if (pt.below && q.price <= +pt.below) cands.push({ id: `px-${pt.symbol}-b${pt.below}-${etDay}`, title: `${label(pt.symbol)} below ${pt.below}`, body: `Now ${fmtNum(q.price, priceDigits(q.price))}`, vis: { t: "mk", sym: pt.symbol, up: false, icon: stockLogo(pt.symbol) } });
  }
  let seen;
  try { seen = JSON.parse(store.get(SEEN_KEY)); } catch {}
  seen = new Set(Array.isArray(seen) ? seen : []);
  const fresh = cands.filter((c) => !seen.has(c.id));
  fresh.forEach((c) => seen.add(c.id));
  store.set(SEEN_KEY, JSON.stringify([...seen].slice(-400)));
  if (alertsBootstrap) {
    const need = ["sports", "weather", "markets"].filter((x) => x === "markets" ? sectionOn("markets") : sectionOn(x));
    if (need.every((x) => alertsLoaded.has(x))) alertsBootstrap = false;
    return;
  }
  for (const c of fresh.slice(0, 4)) notify(c);
}
// ---------- logos and icons for alerts
const INDEX_ICON = { "^GSPC": "🇺🇸", "^DJI": "🇺🇸", "^IXIC": "🇺🇸", "^RUT": "🇺🇸", "^GSPTSE": "🇨🇦", "^VIX": "📈", "CAD=X": "💱", "EURUSD=X": "💱", "GC=F": "🥇", "CL=F": "🛢️", "BTC-USD": "₿", "ETH-USD": "Ξ" };
function stockLogo(sym) {
  if (!sym || /^\^|=|-USD$/.test(sym)) return "";
  return `https://financialmodelingprep.com/image-stock/${encodeURIComponent(sym.toUpperCase())}.png`;
}
function wxAlertIcon(ev = "") {
  const e = ev.toLowerCase();
  const f = /tornado|thunder|severe storm/.test(e) ? "thunderstorms-rain" : /blizzard|snow|winter|ice|freez|frost|sleet/.test(e) ? (/sleet|ice|freezing rain/.test(e) ? "sleet" : "snow")
    : /flood|rain|hurricane|tropical/.test(e) ? "rain" : /fog|smoke|air quality|dust/.test(e) ? "fog" : /heat/.test(e) ? "clear-day" : "";
  return f ? `<img class="nv-wx" src="/wx/${f}.svg" alt="">` : `<span class="nv-ic warn">${ic(/wind|gale/.test(e) ? "wind" : "triangle-alert")}</span>`;
}
const imgOr = (src, fallback, cls = "") => src
  ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" data-fb="${esc(fallback || "")}" onerror="const s=document.createElement('span');s.className='nv-fb ${cls}';s.textContent=this.dataset.fb;this.replaceWith(s)">`
  : `<span class="nv-fb ${cls}">${esc(fallback || "")}</span>`;
function alertVis(v) {
  if (!v) return `<span class="nv nv-plain">${ic("bell")}</span>`;
  if (v.t === "game") return `<span class="nv nv-game ${v.live ? "live" : ""}">${LEAGUES[v.lg] ? leagueBadge(v.lg, "nv-lg") : ""}<span class="nv-teams">${imgOr(v.a?.logo, v.a?.abbr, "nv-team")}${imgOr(v.b?.logo, v.b?.abbr, "nv-team")}</span></span>`;
  if (v.t === "todo") return `<span class="nv nv-plain">${ic("square-check")}</span>`;
  if (v.t === "wx") return `<span class="nv nv-wxw">${wxAlertIcon(v.ev)}</span>`;
  if (v.t === "cal") return `<span class="nv nv-cal" style="--evc:${esc(v.color || "#ec4899")}">${ic(v.join ? "video" : "calendar-days")}</span>`;
  if (v.t === "mk") return `<span class="nv nv-mk">${v.icon ? imgOr(v.icon, label(v.sym).slice(0, 4), "nv-stock") : `<span class="nv-fb nv-stock">${esc(INDEX_ICON[v.sym] || label(v.sym).slice(0, 4))}</span>`}<span class="nv-dir ${v.up ? "up" : "down"}">${ic(v.up ? "trending-up" : "trending-down", "xs")}</span></span>`;
  return `<span class="nv nv-plain">${ic("bell")}</span>`;
}
// Game alerts look like the Sports cards: league + status, then each team with logo and score
function alertGameCard(a, unread) {
  const v = a.vis, live = v.state === "in" || v.live, fin = v.state === "post" || /^final/i.test(a.title.split("· ").pop() || "");
  const lgName = LEAGUES[v.lg]?.name || "";
  const status = live ? `<span class="pill live">LIVE</span> ${esc(v.detail || "")}` : fin ? `<span class="pill final">${esc(v.detail || "Final")}</span>` : `<span class="pill">${esc(v.detail || "")}</span>`;
  const lose = (t, o) => fin && (t.winner === false || (t.winner == null && o && +t.score < +o.score));
  const row = (t, o) => `<div class="g-team ${lose(t, o) ? "lose" : ""} ${t.mine ? "mine" : ""}">${imgOr(t.logo, t.abbr, "nv-row-logo")}<span class="nm">${esc(t.name || t.abbr || "")}${t.record ? `<small>${esc(t.record)}</small>` : ""}</span><span class="sc">${live || fin ? esc(t.score ?? "") : ""}</span></div>`;
  return `<button class="bell-game game ${live ? "is-live" : fin ? "is-final" : ""} ${unread ? "unread" : ""}" ${alertTarget(v)}>
    <div class="bg-h">${LEAGUES[v.lg] ? leagueBadge(v.lg, "bg-lg") : ""}<b>${esc(lgName)}</b><span class="g-status">${status}</span><small>${ago(a.t)}</small></div>
    ${row(v.a, v.b)}${row(v.b, v.a)}
    ${v.tv ? `<div class="g-meta"><span class="tv">${ic("tv")}${esc(v.tv)}</span></div>` : ""}</button>`;
}
function alertTarget(v) {
  if (!v) return "";
  if (v.t === "game" && v.path && v.id) return `data-game="${esc(v.id)}" data-path="${esc(v.path)}"`;
  if (v.t === "wx") return `data-goto="weather"`;
  if (v.t === "cal") return v.join ? `data-open-url="${esc(v.join)}"` : `data-goto="calendar"`;
  if (v.t === "mk") return `data-goto="markets"`;
  return "";
}
const UNREAD_KEY = pkey("dailyhq.alertUnread");
const unreadCount = () => Number(store.get(UNREAD_KEY)) || 0;
function setUnread(n) {
  store.set(UNREAD_KEY, String(n));
  const b = $("#bellBadge");
  if (b) { b.hidden = !n; b.textContent = n > 9 ? "9+" : String(n); }
  // number on the home-screen icon (installed app; needs notification permission on iPhone)
  try { if (n && navigator.setAppBadge) navigator.setAppBadge(n); else if (navigator.clearAppBadge) navigator.clearAppBadge(); } catch {}
}
// Older game alerts were saved without team details — rebuild them from the loaded scores (or the title)
function upgradeAlert(a) {
  const m = /^(start|final)-(.+)$/.exec(a.id || "");
  if (!m || (a.vis?.t === "game" && a.vis.a?.name)) return a;
  const eid = m[2];
  for (const { L, events } of data.sports || []) {
    const e = (events || []).find((x) => x.id === eid);
    if (!e) continue;
    const A = e.teams.find((t) => t.homeAway === "away"), B = e.teams.find((t) => t.homeAway === "home");
    if (!A || !B) break;
    const tm = (t) => ({ abbr: t.abbr, logo: t.logo, name: t.name, score: t.score, record: t.record, winner: e.state === "post" ? t.winner : undefined, mine: (L.teams || []).includes(t.abbr) });
    const fin = m[1] === "final";
    return { ...a, title: a.title.includes(" · ") ? a.title : `${LEAGUES[L.key]?.name || ""} · ${a.title}`, vis: { t: "game", lg: L.key, a: tm(A), b: tm(B), path: LEAGUES[L.key]?.path, id: e.id, state: fin ? "post" : e.state === "in" ? "in" : "post", detail: fin ? e.detail : e.state === "in" ? e.detail : "Final", tv: (e.broadcasts || []).slice(0, 2).join(", "), icon: tm(A).mine ? A.logo : B.logo } };
  }
  // not in the loaded scores any more: rebuild from the title, logos found by team name
  const t = a.title.replace(/^.*· /, "");
  const allTeams = (data.sports || []).flatMap(({ L, events }) => (events || []).flatMap((e) => e.teams.map((x) => ({ ...x, lg: L.key, mine: (L.teams || []).includes(x.abbr) }))));
  const find = (n) => allTeams.find((x) => x.name === n) || { name: n };
  let mm = /^Final: (.+?) (\d+), (.+?) (\d+)$/.exec(t);
  if (mm) {
    const A = find(mm[1]), B = find(mm[3]);
    return { ...a, vis: { t: "game", lg: A.lg || B.lg, a: { ...A, score: mm[2], winner: +mm[2] > +mm[4] }, b: { ...B, score: mm[4], winner: +mm[4] > +mm[2] }, state: "post", detail: a.body || "Final" } };
  }
  mm = /^Game on: (.+?) @ (.+)$/.exec(t);
  if (mm) {
    const A = find(mm[1]), B = find(mm[2]);
    return { ...a, vis: { t: "game", lg: A.lg || B.lg, a: A, b: B, state: "pre", detail: "Game started", tv: (a.body || "").replace(/^Watch on /, "") } };
  }
  return a;
}
function renderBellPop() {
  let log = [];
  try { log = JSON.parse(store.get(LOG_KEY)) || []; } catch {}
  const up = log.map(upgradeAlert);
  if (JSON.stringify(up) !== JSON.stringify(log)) { log = up; if (data.sports?.length) store.set(LOG_KEY, JSON.stringify(log)); }
  const unread = unreadCount();
  const perm = "Notification" in window ? Notification.permission : "unsupported";
  $("#bellPop").innerHTML = `<div class="bell-h"><b>Alerts</b><span class="pop-acts"><button class="mini-btn" data-config="alerts">Settings</button><button class="pop-x" data-pop-close aria-label="Close">${ic("x")}</button></span></div>
    ${perm !== "granted" && perm !== "unsupported" ? `<button class="btn primary wide" data-quick="notif">${ic("bell-ring")} Also show alerts on this device</button>` : ""}
    ${log.length ? log.slice(0, 15).map((a, i) => { if (a.vis?.t === "game" && a.vis.a?.name) return alertGameCard(a, i < unread); const tg = alertTarget(a.vis); return `<${tg ? "button" : "div"} class="bell-item ${i < unread ? "unread" : ""}" ${tg}>${alertVis(a.vis)}<div><b>${esc(a.title)}</b>${a.body ? `<span>${esc(a.body)}</span>` : ""}<small>${ago(a.t)}</small></div>${tg ? ic("chevron-right", "xs") : "<span></span>"}</${tg ? "button" : "div"}>`; }).join("")
      : `<div class="empty">No alerts yet. You'll see game starts, final scores, weather warnings and stock moves here.</div>`}`;
}
function toggleBell(force) {
  const pop = $("#bellPop");
  const open = force ?? pop.hidden;
  if (open) { renderBellPop(); $("#appsPop").hidden = true; }
  pop.hidden = !open;
  if (open) setUnread(0);
}
function inQuiet() {
  const q = cfg.alerts?.quiet;
  if (!q?.on) return false;
  const h = new Date().getHours();
  return q.from > q.to ? h >= q.from || h < q.to : h >= q.from && h < q.to;
}
function logAlertOnly(c) {
  setUnread(unreadCount() + 1);
  let log = [];
  try { log = JSON.parse(store.get(LOG_KEY)) || []; } catch {}
  log.unshift({ ...c, t: Date.now(), quiet: true });
  store.set(LOG_KEY, JSON.stringify(log.slice(0, 15)));
}
function notify(c) {
  if (inQuiet()) { logAlertOnly(c); return; }
  const t = $("#toast");
  t.innerHTML = c.vis?.t === "game" && c.vis.a?.name ? alertGameCard({ ...c, t: Date.now() }, false) : `${alertVis(c.vis)}<span class="toast-txt"><b>${esc(c.title)}</b>${c.body ? `<span>${esc(c.body)}</span>` : ""}</span>`;
  t.classList.add("alert-toast"); t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; t.classList.remove("alert-toast"); }, 5000);
  setUnread(unreadCount() + 1);
  let log = [];
  try { log = JSON.parse(store.get(LOG_KEY)) || []; } catch {}
  log.unshift({ ...c, t: Date.now() });
  store.set(LOG_KEY, JSON.stringify(log.slice(0, 15)));
  if ("Notification" in window && Notification.permission === "granted") {
    // icon = team / company logo where the device shows one (Android, Mac, Windows); iPhone always shows the app icon
    const opts = { body: c.body || "", icon: c.vis?.icon || "/icon-192.png", badge: "/icon-192.png", tag: c.id, data: { url: "/?alerts" } };
    navigator.serviceWorker?.ready?.then((r) => r.showNotification(c.title, opts)).catch(() => { try { new Notification(c.title, opts); } catch {} });
  }
}

// ============================================================ brief extras: on this day, holidays, things to do nearby
const homeCC = () => cfg.homeCC || (cfg.units === "C" ? "CA" : "US");
let extrasBusy = false;
async function loadExtras(force = false) {
  if (extrasBusy) return;
  const X = (data.extras ||= {}), now = Date.now(), today = new Date().toDateString();
  const need = [];
  if (cfg.extras.onThisDay && (force || X.otd?.day !== today)) need.push("otd");
  if (cfg.extras.holidays && (force || !X.hol || now - X.hol.t > 12 * 3600e3 || X.hol.cc !== homeCC())) need.push("hol");
  const c0 = cfg.weather.cities[0];
  if (cfg.extras.events && c0 && (force || !X.ev || now - X.ev.t > 3 * 3600e3 || X.ev.city !== c0.name)) need.push("ev");
  if (!need.length) return;
  extrasBusy = true;
  const d = new Date();
  await Promise.all(need.map(async (k) => {
    try {
      if (k === "otd") { const r = await api(`/api/extras?kind=onthisday&m=${d.getMonth() + 1}&d=${d.getDate()}`); X.otd = { day: today, items: r.items || [] }; }
      if (k === "hol") { const r = await api(`/api/extras?kind=holidays&cc=${homeCC()}`); X.hol = { t: now, cc: homeCC(), items: r.items || [] }; }
      if (k === "ev") { const r = await api(`/api/extras?kind=events&lat=${c0.lat}&lon=${c0.lon}&radius=${cfg.extras.radius || 25}`); X.ev = { t: now, city: c0.name, items: r.items || [], needsKey: !!r.needsKey }; }
    } catch { if (k === "otd") X.otd = { day: today, items: [] }; if (k === "hol") X.hol = { t: now, cc: homeCC(), items: [] }; if (k === "ev") X.ev = { t: now, city: c0?.name, items: [] }; }
  }));
  extrasBusy = false;
  renderBrief();
}
const dayDiff = (iso) => { const a = new Date(iso + "T12:00:00"), b = new Date(); b.setHours(12, 0, 0, 0); return Math.round((a - b) / 864e5); };
function extrasRows() {
  const X = data.extras || {}, rows = [];
  if (cfg.extras.holidays && X.hol?.items?.length) {
    const h = X.hol.items.find((x) => dayDiff(x.date) >= 0 && dayDiff(x.date) <= 30);
    if (h) { const n = dayDiff(h.date); rows.push(`<div class="br-row">${ic("flag")}<div><b>${esc(h.name)}</b> ${n === 0 ? "is today" : n === 1 ? "is tomorrow" : `in ${n} days`} <small class="muted">· ${esc(new Date(h.date + "T12:00:00").toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }))}</small></div></div>`); }
  }
  if (cfg.extras.events && X.ev?.items?.length) {
    const top = X.ev.items.slice(0, 3);
    rows.push(`<div class="br-row">${ic("calendar-plus")}<div><button class="br-link" data-events><b>Things to do near ${esc(X.ev.city.split(",")[0])}</b> · ${X.ev.items.length} this week ${ic("arrow-right", "xs")}</button><div class="br-sub">${top.map((e) => `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.name)}</a> <small class="muted">${esc(evWhen(e))}</small>`).join("<br>")}</div></div></div>`);
  }
  if (cfg.extras.onThisDay && X.otd?.items?.length) {
    const i = X.otd.items[new Date().getDate() % X.otd.items.length];
    rows.push(`<div class="br-row">${ic("clock")}<div><b>On this day in ${esc(i.year)}:</b> ${esc(i.text)}${i.link ? ` <a href="${esc(i.link)}" target="_blank" rel="noopener">More ${ic("external-link", "xs")}</a>` : ""}</div></div>`);
  }
  return rows;
}
const evWhen = (e) => { const n = dayDiff(e.date); const d = n === 0 ? "Today" : n === 1 ? "Tomorrow" : new Date(e.date + "T12:00:00").toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }); return `${d}${e.time && !e.tba ? " · " + hm(new Date(`${e.date}T${e.time}`)) : ""}${e.venue ? " · " + e.venue : ""}`; };
function showEvents(filter = "All") {
  const X = data.extras?.ev; if (!X?.items?.length) return;
  const segs = ["All", ...new Set(X.items.map((e) => e.segment).filter((s) => s && s !== "Undefined"))];
  const list = X.items.filter((e) => filter === "All" || e.segment === filter);
  const byDay = {}; for (const e of list) (byDay[e.date] ||= []).push(e);
  openModal(`${ic("calendar-plus")} Things to do near ${esc(X.city.split(",")[0])}`, `
    <p class="hint">Concerts, games, shows and family events in the next 7 days within ${cfg.extras.radius || 25} miles. Change the distance in Customize → General.</p>
    <div class="chips">${segs.map((s) => `<span class="chip add ${s === filter ? "sel" : ""}" data-ev-seg="${esc(s)}">${esc(s === "Arts & Theatre" ? "Arts & theatre" : s)}</span>`).join("")}</div>
    ${Object.entries(byDay).map(([d, evs]) => `<h4 class="gd-h">${esc(dayDiff(d) === 0 ? "Today" : dayDiff(d) === 1 ? "Tomorrow" : new Date(d + "T12:00:00").toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }))}</h4>
      <div class="ev-list">${evs.map((e) => `<a class="ev" href="${esc(e.url)}" target="_blank" rel="noopener">${e.img ? `<img src="${esc(e.img)}" alt="" loading="lazy">` : `<span class="ev-noimg">${ic("calendar-plus")}</span>`}<span><b>${esc(e.name)}</b><small>${e.time && !e.tba ? esc(hm(new Date(`${e.date}T${e.time}`))) + " · " : ""}${esc(e.venue)}${e.city ? ", " + esc(e.city) : ""}${e.price != null ? ` · from $${Math.round(e.price)}` : ""}</small></span></a>`).join("")}</div>`).join("") || `<div class="empty">Nothing in that category this week.</div>`}
    <p class="hint" style="margin-top:12px">Event listings from Ticketmaster.</p>`);
  $("#modalBody").onclick = (ev) => { const s = ev.target.closest("[data-ev-seg]"); if (s) showEvents(s.dataset.evSeg); };
}

// ============================================================ commute (typical drive time; live traffic opens in your maps app)
const toMin = (hhmm) => { const [h, m] = String(hhmm || "09:00").split(":").map(Number); return h * 60 + (m || 0); };
function commuteLeg() {
  const C = cfg.commute;
  if (!C?.on || !C.home || !C.work) return null;
  const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  if (!(C.days || []).includes(day)) return null;
  const arrive = toMin(C.arrive);
  if (mins >= 240 && mins <= arrive + 30) return { from: C.home, to: C.work, label: "To work", arrive };
  if (mins >= 14 * 60 && mins <= 20 * 60) return { from: C.work, to: C.home, label: "Home" };
  return null;
}
let commuteBusy = false;
async function loadCommute() {
  const C = cfg.commute;
  if (!C?.on || !C.home || !C.work || C.mode === "transit" || commuteBusy) return;
  const key = `${C.home.lat},${C.home.lon}|${C.work.lat},${C.work.lon}`;
  if (data.commute?.key === key && Date.now() - data.commute.t < 12 * 3600e3) return;
  commuteBusy = true;
  try { const r = await api(`/api/extras?kind=route&from=${C.home.lat},${C.home.lon}&to=${C.work.lat},${C.work.lon}`); data.commute = { key, t: Date.now(), minutes: r.minutes, km: r.km }; }
  catch { data.commute = { key, t: Date.now(), minutes: null }; }
  commuteBusy = false;
  renderBrief();
}
function commuteLinks(a, b, mode) {
  const g = `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lon}&destination=${b.lat},${b.lon}&travelmode=${mode === "transit" ? "transit" : "driving"}`;
  const ap = `https://maps.apple.com/?saddr=${a.lat},${a.lon}&daddr=${b.lat},${b.lon}&dirflg=${mode === "transit" ? "r" : "d"}`;
  const wz = `https://waze.com/ul?ll=${b.lat},${b.lon}&navigate=yes`;
  return `<span class="cm-links"><a href="${esc(g)}" target="_blank" rel="noopener">Google Maps</a> · <a href="${esc(ap)}" target="_blank" rel="noopener">Apple Maps</a>${mode === "transit" ? "" : ` · <a href="${esc(wz)}" target="_blank" rel="noopener">Waze</a>`}</span>`;
}
function commuteRow() {
  const leg = commuteLeg(); if (!leg) return "";
  const C = cfg.commute, mins = data.commute?.minutes;
  let main;
  if (C.mode === "transit") main = `<b>${leg.label}:</b> check your train or bus`;
  else if (mins == null) main = `<b>${leg.label}</b>`;
  else {
    main = `<b>${leg.label}: about ${mins} min</b> drive <small class="muted">(typical, without traffic)</small>`;
    if (leg.arrive != null) { const leave = leg.arrive - mins - 5; const d = new Date(); d.setHours(Math.floor(leave / 60), leave % 60, 0, 0); main += ` · leave by <b>${hm(d)}</b> to arrive ${hm(new Date(new Date().setHours(Math.floor(leg.arrive / 60), leg.arrive % 60, 0, 0)))}`; }
  }
  return `<div class="br-row">${ic("map-pin")}<div>${main}<div class="br-sub">Live traffic: ${commuteLinks(leg.from, leg.to, C.mode)}</div></div></div>`;
}
let cmResults = { home: [], work: [] };
async function commuteSearch(which) {
  const q = $(`#cm-q-${which}`)?.value.trim(); if (!q) return;
  try { cmResults[which] = (await api(`/api/extras?kind=geocode&q=${encodeURIComponent(q)}`)).items || []; if (!cmResults[which].length) toast("No matches — try adding the town and state"); }
  catch { toast("Address search isn't available right now"); }
  renderSettings();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cm]"); if (b) {
    const [act, which, k] = b.dataset.cm.split(":");
    if (act === "search") commuteSearch(which);
    if (act === "pick") { const r = cmResults[which][+k]; cfg.commute[which] = { label: r.label.split(",").slice(0, 3).join(","), lat: +r.lat.toFixed(5), lon: +r.lon.toFixed(5) }; cmResults[which] = []; data.commute = null; if (cfg.commute.home && cfg.commute.work) cfg.commute.on = true; save(); renderSettings(); renderBrief(); }
    if (act === "clear") { delete cfg.commute[which]; data.commute = null; save(); renderSettings(); renderBrief(); }
    if (act === "day") { const d = +which, days = new Set(cfg.commute.days || []); days.has(d) ? days.delete(d) : days.add(d); cfg.commute.days = [...days].sort(); save(); renderSettings(); renderBrief(); }
    if (act === "mode") { cfg.commute.mode = which; save(); renderSettings(); renderBrief(); }
    return;
  }
  if (e.target.closest("[data-events]")) showEvents();
});
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.id?.startsWith("cm-q-")) { e.preventDefault(); commuteSearch(e.target.id.slice(5)); } });
function setCommuteHTML() {
  const C = cfg.commute;
  const place = (which, label) => `<div class="fld"><span>${label}</span>${C[which]
    ? `<div class="row"><span class="grow">${ic("map-pin")} ${esc(C[which].label)}</span><button class="btn sm" data-cm="clear:${which}">Change</button></div>`
    : `<div class="inline"><input id="cm-q-${which}" placeholder="Street address or place" autocomplete="street-address"><button class="btn" data-cm="search:${which}">Search</button></div>${cmResults[which].length ? `<div class="sugg">${cmResults[which].map((r, k) => `<button data-cm="pick:${which}:${k}">${esc(r.label.split(",").slice(0, 2).join(","))}<small>${esc(r.label.split(",").slice(2, 5).join(","))}</small></button>`).join("")}</div>` : ""}`}</div>`;
  return `<div class="set"><h4>${ic("map-pin")} Commute</h4><p class="hint">On the days you pick, your brief shows the drive to work in the morning and home in the afternoon, when to leave, and one-tap live traffic in Google Maps, Apple Maps or Waze. Drive times are typical times without traffic.</p>
    <div class="row"><span class="grow">Show my commute in the brief</span>${sw("cm-on", !!C.on)}</div>
    ${place("home", "Home")}${place("work", "Work")}
    <div class="row"><span class="grow">Arrive at work by</span><input type="time" data-act="cm-arrive" value="${esc(C.arrive || "09:00")}" style="width:auto"></div>
    <div class="row"><span class="grow">How I get there</span><span class="seg">${[["drive", "Drive"], ["transit", "Transit"]].map(([v, l]) => `<button data-cm="mode:${v}" class="${(C.mode || "drive") === v ? "on" : ""}">${l}</button>`).join("")}</span></div>
    <div class="chips">${["S", "M", "T", "W", "T", "F", "S"].map((l, d) => `<span class="chip add ${(C.days || []).includes(d) ? "sel" : ""}" data-cm="day:${d}">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d]}</span>`).join("")}</div></div>`;
}
function setExtrasHTML() {
  const X = cfg.extras;
  return `<div class="set"><h4>${ic("sparkles")} Brief extras</h4>
    <div class="row"><span class="grow">On this day in history</span>${sw("ex-otd", X.onThisDay !== false)}</div>
    <div class="row"><span class="grow">Upcoming public holidays</span>${sw("ex-hol", X.holidays !== false)}</div>
    <div class="row"><span class="grow">Things to do nearby <small class="muted">(near ${esc(cfg.weather.cities[0]?.name || "your first weather city")})</small></span>${sw("ex-ev", X.events !== false)}</div>
    <div class="row"><span class="grow">Distance for things to do</span><select data-act="ex-rad" style="width:auto">${[10, 25, 50, 75].map((n) => `<option value="${n}" ${+X.radius === n ? "selected" : ""}>${n} miles</option>`).join("")}</select></div></div>`;
}

// ============================================================ onboarding (first run / new person)
function showWelcome() {
  const leagues = ["nhl", "nfl", "nba", "mlb", "mls", "epl", "pga", "cricket"];
  openModal(`${ic("sparkles")} Welcome to Daily HQ`, `
    <p class="hint">Scores, news, weather, markets and your calendar on one screen. Set the basics now, then fine-tune any time from Customize.</p>
    <label class="fld">Your first name<input id="wName" value="${esc(cfg.name || "")}" placeholder="e.g. Alex" autocomplete="given-name"></label>
    <label class="fld">Your city<div class="inline" style="margin-top:4px"><input id="wCity" placeholder="Search a city…" enterkeyhint="search"><button class="btn" data-w="city">Search</button></div></label>
    <button class="btn wide" data-w="locate" style="margin-top:-4px">${ic("map-pin")} Use my location</button>
    <div id="wCities" class="chips">${cfg.weather.cities.map((c) => `<span class="chip">${esc(c.name)}</span>`).join("")}</div>
    <div id="wCityRes"></div>
    <div class="fld">Show on your home page<div class="chips">${cfg.sections.map((s) => `<span class="chip add ${s.on ? "sel" : ""}" data-w="section" data-k="${s.id}">${ic(SECTION_META[s.id].icon, "xs")} ${esc(s.id === "brief" ? "Brief" : SECTION_META[s.id].title)}</span>`).join("")}</div><p class="hint" style="margin:6px 0 0">Tap to turn on or off. You can change this any time.</p></div>
    <div class="fld">News you're interested in<div class="chips">${INTERESTS.map(([id, label]) => `<span class="chip add ${(id === "realestate" ? cfg.markets.realestate : cfg.news.categories.find((c) => c.id === id)?.on) ? "sel" : ""}" data-w="interest" data-k="${id}">${label}</span>`).join("")}</div><p class="hint" style="margin:6px 0 0">Top news, sports and local news are always included.</p></div>
    <div class="fld">Leagues you follow<div class="chips">${leagues.map((k) => `<span class="chip add ${cfg.sports.leagues.some((l) => l.key === k) ? "sel" : ""}" data-w="league" data-k="${k}">${LEAGUES[k].icon} ${LEAGUES[k].name}</span>`).join("")}</div></div>
    <button class="btn primary wide" data-w="done">Start using Daily HQ</button>
    <details class="w-sync"><summary>Already set up on another device?</summary>
      <p class="hint">Enter the sync code from Customize → General on your other device.</p>
      <div class="inline"><input id="wCode" placeholder="XXXX-XXXX-XXXX"><button class="btn" data-w="code">Use code</button></div></details>`);
}
const INTERESTS = [["ai", "💻 Tech"], ["markets", "📈 Business"], ["politics", "🏛️ Politics"], ["entertainment", "🎬 Entertainment"], ["science", "🔬 Science"], ["health", "🩺 Health"], ["gaming", "🎮 Gaming"], ["travel", "✈️ Travel"], ["food", "🍳 Food"], ["parenting", "👪 Parenting"], ["realestate", "🏠 Real estate"]];
const gnewsCC = (q, cc) => (cc === "CA" ? `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-CA&gl=CA&ceid=CA:en` : gnews(q));
// Local news for a city the person chose: the city itself plus its state/province
function addLocalNews(city, region, cc) {
  const cat = cfg.news.categories.find((c) => c.id === "local");
  if (!cat || !city) return;
  const add = (name, q) => { const url = gnewsCC(q, cc); if (!cat.feeds.some((f) => f.url === url || f.name === name)) cat.feeds.push({ name, url, on: true }); };
  add(city, region ? `"${city}" ${region}` : `"${city}"`);
  if (region && region !== city) add(region, `${region} news`);
  cat.on = true;
}
// News for every team the person follows, kept in step as they follow and unfollow teams
let teamFeedT;
function queueTeamFeeds() { clearTimeout(teamFeedT); teamFeedT = setTimeout(() => syncTeamFeeds().catch(() => {}), 1500); }
async function syncTeamFeeds() {
  const cat = cfg.news.categories.find((c) => c.id === "sports");
  if (!cat) return;
  const want = [];
  for (const L of cfg.sports.leagues) {
    if (!L.teams?.length || !LEAGUES[L.key] || isListKind(LEAGUES[L.key])) continue;
    if (!teamCache[L.key]) { try { teamCache[L.key] = await fetchTeams(LEAGUES[L.key].path); } catch { continue; } }
    const byAbbr = Object.fromEntries((teamCache[L.key] || []).map((t) => [t.abbr, t]));
    for (const ab of L.teams) if (byAbbr[ab]?.name) want.push(byAbbr[ab].name);
  }
  // ESPN headlines for every league you follow (ESPN publishes one RSS feed per league)
  const ESPN_RSS = { nfl: "nfl", ncaaf: "ncf", nba: "nba", ncaam: "ncb", nhl: "nhl", mlb: "mlb", pga: "golf", lpga: "golf", mls: "soccer", epl: "soccer", ucl: "soccer", laliga: "soccer", seriea: "soccer", bundesliga: "soccer", ligue1: "soccer" };
  const leagueFeeds = [...new Set(cfg.sports.leagues.map((L) => ESPN_RSS[L.key]).filter(Boolean))];
  const before = JSON.stringify(cat.feeds);
  cat.feeds = cat.feeds.filter((f) => f.auto !== "league" || leagueFeeds.includes(f.league));
  for (const lg of leagueFeeds) {
    const url = `https://www.espn.com/espn/rss/${lg}/news`;
    if (cat.feeds.some((f) => f.url === url)) continue;
    cat.feeds.push({ name: `ESPN ${lg === "ncf" ? "College Football" : lg === "ncb" ? "College Hoops" : lg === "soccer" ? "Soccer" : lg === "golf" ? "Golf" : lg.toUpperCase()}`, url, on: true, auto: "league", league: lg });
  }
  cat.feeds = cat.feeds.filter((f) => f.auto !== "team" || want.includes(f.team));
  for (const name of want) {
    const short = name.split(" ").slice(-1)[0].toLowerCase();
    if (cat.feeds.some((f) => f.team === name || f.name.toLowerCase() === name.toLowerCase() || f.url.includes(encodeURIComponent(name)) || (!f.auto && f.name.toLowerCase() === short))) continue;
    cat.feeds.push({ name, url: gnews(`"${name}"`), on: true, auto: "team", team: name });
  }
  if (JSON.stringify(cat.feeds) !== before) { save(); if (sectionOn("news")) loadCategory(cat).then(() => renderNews()).catch(() => {}); }
}
function setHomeCountry(cc) {
  if (!cc) return;
  cfg.homeCC = cc;
  cfg.units = cc === "US" || cc === "LR" || cc === "MM" ? "F" : "C";
  if (cc === "US" || cc === "CA") cfg.realestate.country = cc;
}
const lastGeo = { region: "" };
async function welcomeAction(a) {
  const w = a.dataset.w;
  if (w === "interest") {
    const k = a.dataset.k, on = !a.classList.contains("sel");
    if (k === "realestate") cfg.markets.realestate = on;
    const c = cfg.news.categories.find((x) => x.id === k); if (c) c.on = on;
    a.classList.toggle("sel", on); save(); return;
  }
  if (w === "section") {
    const s = cfg.sections.find((x) => x.id === a.dataset.k); if (!s) return;
    if (s.on && cfg.sections.filter((x) => x.on).length === 1) return toast("Keep at least one section");
    s.on = !s.on; a.classList.toggle("sel", s.on); save(); return;
  }
  if (w === "locate") {
    if (!navigator.geolocation) return toast("Location isn't available here — search for your city instead");
    a.disabled = true; a.innerHTML = `${ic("map-pin")} Finding you…`;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude: lat, longitude: lon } = pos.coords;
      let name = "My location", cc = "";
      try {
        const g = await api(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
        cc = g.countryCode || "";
        const region = cc === "US" || cc === "CA" ? abbrevRegion(g.principalSubdivision || "") : g.countryName;
        lastGeo.region = g.principalSubdivision || "";
        name = [g.city || g.locality, region].filter(Boolean).join(", ") || name;
      } catch {}
      if (!cfg.weather.cities.some((c) => c.name === name)) cfg.weather.cities.unshift({ name, lat: +lat.toFixed(4), lon: +lon.toFixed(4) });
      setHomeCountry(cc); addLocalNews((name.split(",")[0] || "").trim(), cc === "US" || cc === "CA" ? (await Promise.resolve(lastGeo.region)) : "", cc); save();
      $("#wCities").innerHTML = cfg.weather.cities.map((c) => `<span class="chip">${esc(c.name)}</span>`).join("");
      a.innerHTML = `${ic("check")} ${esc(name)}`;
    }, () => { a.disabled = false; a.innerHTML = `${ic("map-pin")} Use my location`; toast("Couldn't get your location — search for your city instead"); }, { timeout: 12000, maximumAge: 600000 });
    return;
  }
  if (w === "league") {
    const k = a.dataset.k, i = cfg.sports.leagues.findIndex((l) => l.key === k);
    if (i >= 0) cfg.sports.leagues.splice(i, 1); else cfg.sports.leagues.push({ key: k, teams: [], showAll: true });
    a.classList.toggle("sel"); save();
  } else if (w === "city") {
    const q = $("#wCity").value.trim(); if (!q) return;
    try {
      const d = await api(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en`);
      $("#wCityRes").innerHTML = `<div class="sugg">${(d.results || []).map((r, k) => `<button data-w="pick" data-k="${k}">${esc(r.name)}<small>${esc([r.admin1, r.country].filter(Boolean).join(", "))}</small></button>`).join("") || "<p class='hint'>No matches</p>"}</div>`;
      welcomeAction.res = d.results || [];
    } catch { toast("City search failed"); }
  } else if (w === "pick") {
    const r = welcomeAction.res[+a.dataset.k];
    const region = r.country_code === "US" || r.country_code === "CA" ? abbrevRegion(r.admin1) : r.country;
    cfg.weather.cities.push({ name: [r.name, region].filter(Boolean).join(", "), lat: r.latitude, lon: r.longitude });
    if (cfg.weather.cities.length === 1) { setHomeCountry(r.country_code); addLocalNews(r.name, r.admin1 || "", r.country_code); }
    $("#wCities").innerHTML = cfg.weather.cities.map((c) => `<span class="chip">${esc(c.name)}</span>`).join("");
    $("#wCityRes").innerHTML = ""; $("#wCity").value = ""; save();
  } else if (w === "code") {
    const code = cleanCode($("#wCode").value);
    try { await syncPull(code, true); closeModal(); afterConfigReplaced(); toast("Your settings are synced"); } catch (e) { toast(e.message); }
  } else if (w === "done") {
    cfg.name = $("#wName").value.trim();
    delete cfg.needsSetup; save(); renameProfileEntry(); setTimeout(ensureBackup, 1500);
    closeModal(); tickClock(); buildShell(); refresh();
    setTimeout(maybeInstallTip, 45000);
    if (cfg.sports.leagues.length) { openPicker = cfg.sports.leagues[0].key; openSettings("sports"); ensureTeams(openPicker).then(renderSettings); toast("Pick your teams — or skip to see every game"); }
  }
}

// ============================================================ beta: feedback + install tip
const BETA = window.DHQ_BETA || null;
function openFeedback(kind = "") {
  if (!BETA) return toast("Feedback isn't available here");
  const kinds = [["idea", "💡 Idea"], ["problem", "🐞 Something's wrong"], ["confusing", "🤔 Confusing"], ["like", "👍 I like this"]];
  openModal(`${ic("send")} Send feedback to Dean`, `
    <p class="hint">What's working, what's broken, what's confusing — anything helps. It goes straight to Dean with the app version (${esc(BETA.version)}).</p>
    <div class="chips" id="fbKinds">${kinds.map(([k, l]) => `<span class="chip add ${k === kind ? "sel" : ""}" data-k="${k}">${l}</span>`).join("")}</div>
    <label class="fld">Your note<textarea id="fbText" rows="6" placeholder="e.g. The weather for my city was wrong this morning…" style="width:100%"></textarea></label>
    <button class="btn primary wide" id="fbSend">${ic("send")} Send</button>`);
  let k = kind;
  $("#fbKinds").onclick = (e) => { const c = e.target.closest("[data-k]"); if (!c) return; k = c.dataset.k; [...$("#fbKinds").children].forEach((x) => x.classList.toggle("sel", x === c)); };
  $("#fbSend").onclick = async () => {
    const text = $("#fbText").value.trim(); if (!text) return toast("Write a short note first");
    $("#fbSend").disabled = true;
    try { const r = await BETA.feedback(text, k, (location.hash || "home").slice(0, 40)); if (!r.ok) throw new Error(); closeModal(); toast("Thanks — Dean will see this"); }
    catch { $("#fbSend").disabled = false; toast("Couldn't send — check your connection"); }
  };
}
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
let installEvt = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; });
function maybeInstallTip(force = false) {
  const shown = +(store.get("dailyhq.installTip") || 0);
  const phone = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || matchMedia("(max-width: 820px)").matches;
  if (!force && (isStandalone() || !phone || shown >= 2 || !$("#modal").hidden || cfg.needsSetup)) return;
  store.set("dailyhq.installTip", String(shown + 1));
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent), chromeIOS = ios && /CriOS/i.test(navigator.userAgent);
  const steps = ios
    ? `<ol class="install-steps"><li>Tap the <b>Share</b> button ${chromeIOS ? "(top right, next to the address bar)" : "(the square with an arrow, at the bottom)"}.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Daily HQ now opens full-screen from its own icon.</li></ol>`
    : installEvt ? `<p class="hint">Your browser can install Daily HQ as an app.</p><button class="btn primary wide" id="installNow">${ic("smartphone")} Install Daily HQ</button>`
    : `<ol class="install-steps"><li>Open your browser's <b>⋮</b> menu.</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>`;
  openModal(`${ic("smartphone")} Put Daily HQ on your home screen`, `<p class="hint">It opens like a regular app — full screen, one tap, no browser bars.</p>${steps}<button class="btn wide" data-close-install style="margin-top:10px">Maybe later</button>`);
  $("[data-close-install]").onclick = closeModal;
  const b = $("#installNow"); if (b) b.onclick = async () => { closeModal(); installEvt.prompt(); installEvt = null; };
}
setTimeout(() => { if (!cfg.needsSetup) syncTeamFeeds().catch(() => {}); }, 8000);
if (BETA && !BETA.owner && $("#betaPill")) { $("#betaPill").hidden = false; $("#betaPill").onclick = () => openFeedback(); }
if (BETA) setTimeout(() => { if (!cfg.needsSetup && !store.get("dailyhq.installTip")) maybeInstallTip(); }, 20000);

// ============================================================ real estate (agent briefing + markets)
// Official monthly snapshot — update after each release (CREA mid-month, NAR around the 2nd week).
const RE_SNAPSHOT = {
  CA: {
    period: "September 2026", currency: "CAD", released: "2026-10-16", next: "2026-11-17",
    source: ["CREA", "https://creastats.crea.ca/en-CA/"],
    tiles: [
      ["Average sold price", "$666,538", "−1.6% year over year"],
      ["Sales activity", "−2.3%", "month over month · seasonally adjusted"],
      ["HPI benchmark price", "−3.4%", "year over year (−0.4% vs August)"],
      ["Months of inventory", "4.9", "national resale market · long-term average"],
      ["Sales / new listings", "48.8%", "national ratio · 45–65% = balanced"],
      ["Active listings", "200,000+", "+1.8% year over year"],
    ],
    snlr: 48.8, moi: 4.9, priceYoY: -1.6, salesChg: -2.3,
  },
  US: {
    period: "September 2026", currency: "USD", released: "2026-10-13", next: "2026-11-12",
    source: ["NAR", "https://www.nar.realtor/newsroom/existing-home-sales-increased-1-5-in-september-according-to-nar-report"],
    tiles: [
      ["Median sold price", "$417,500", "+1.3% year over year"],
      ["Existing-home sales", "3.99M", "annual rate · +1.5% m/m, −2.2% y/y"],
      ["Months' supply", "4.8", "4.5–6 months = balanced"],
      ["Homes for sale", "1.60M", "+4.6% year over year"],
      ["Single-family median", "$422,700", "+1.2% year over year"],
      ["Condo / co-op median", "$363,700", "+1.2% year over year"],
    ],
    moi: 4.8, priceYoY: 1.3, salesChg: -2.2,
  },
};
// Local association figures (agents need local, not just national). Update monthly.
const RE_LOCAL = {
  GTA: {
    name: "Greater Toronto Area", assoc: "TRREB", period: "September 2026", released: "2026-10-06",
    source: "https://trreb.ca/hlfiles/pdf/mw_september_2026_564895214753249.pdf",
    tiles: [
      ["Average sold price", "$1,006,409", "−5.1% year over year"],
      ["Median price", "$860,000", "all home types"],
      ["Sales", "5,040", "−9.0% year over year"],
      ["New listings", "16,500", "−14.4% year over year"],
      ["Active listings", "26,131", "−9.3% year over year"],
      ["Days on market", "34", "average listing DOM · 51 property DOM"],
      ["HPI composite benchmark", "$917,600", "−4.65% · detached $1,196,400"],
    ],
    summary: "GTA sales are down 9% and new listings down 14% from a year ago, so supply is tightening while prices sit about 5% lower. Buyers can still negotiate; well-priced listings are selling in about a month.",
    buyer: ["Prices are about 5% below last year — use recent comparables to anchor offers.", "Fewer new listings means good homes get attention; be pre-approved before showings.", "Condos remain the softest segment for negotiating."],
    seller: ["Price to today's comparables; last year's prices are not the benchmark.", "With new listings down 14%, a well-presented home stands out.", "Plan for about 30–50 days on market and build that into timing."],
  },
  Mississauga: {
    name: "Mississauga", assoc: "TRREB", period: "September 2026", released: "2026-10-07",
    source: "https://www.insauga.com/five-most-expensive-homes-sold-for-under-asking-in-mississauga-2/", board: "https://trreb.ca/",
    tiles: [
      ["Average sold price", "$929,600", "−4.1% y/y · +3.5% vs August"],
      ["Detached", "$1,285,467", "−6.9% year over year"],
      ["Semi-detached", "$870,161", "average price"],
      ["Townhouse", "$980,037", "average price"],
      ["Condo apartment", "$500,192", "−11.2% year over year"],
    ],
    summary: "Mississauga prices are below last year across home types, with condo apartments (−11%) softer than detached homes (−7%). Prices ticked up from August, so the slide may be levelling off.",
    buyer: ["Condo buyers have the most leverage — about 11% below last year.", "Detached prices are about 7% lower; target homes that have sat beyond 30 days.", "Lock in a rate hold now; the monthly bump suggests prices may be stabilizing."],
    seller: ["Condo sellers must price sharply against new competing listings.", "Detached and semi homes still draw interest when priced near recent sales.", "Top-end homes are selling under asking — set expectations with clients early."],
    parent: "GTA",
  },
  "Monmouth County": {
    name: "Monmouth County, NJ", assoc: "New Jersey REALTORS® · MLS", period: "August 2026", released: "2026-09-17",
    source: "https://www.newjerseyrealestatenetwork.com/blog/monmouth-county-real-estate-market-update/", board: "https://www.njrealtor.com/",
    tiles: [
      ["Single-family median", "$815,000", "+3.7% year over year"],
      ["Closed sales", "536", "+6.8% year over year"],
      ["Days on market", "28", "unchanged year over year"],
      ["New listings", "633", "−6.9% year over year"],
      ["Year-to-date median", "$806,000", "+5.9% · 102.0% of list price"],
      ["Townhouse-condo median", "$547,250", "+0.4% year over year"],
    ],
    summary: "Monmouth County is still a seller's market: single-family prices are up about 4%, homes sell in about 4 weeks, and buyers are paying about 102% of list price on average this year.",
    buyer: ["Expect competition on well-priced single-family homes; come in strong and pre-approved.", "Townhouse-condo prices are flat — a value angle for first-time buyers.", "Use escalation clauses carefully and set a firm ceiling."],
    seller: ["Prices are still rising; price at market, not above it, to draw multiple offers.", "Homes sell in about 28 days — prep and staging should be done before listing.", "New listings are down 7%, so supply works in sellers' favour."],
  },
  Brampton: {
    name: "Brampton", assoc: "TRREB", period: "September 2026", released: "2026-10-06",
    source: "https://www.insauga.com/home-prices-drop-4-as-sales-stall-in-brampton-report/", board: "https://trreb.ca/",
    tiles: [
      ["Average price", "≈ −4%", "vs August · all home types"],
      ["Detached", "$1,001,613", "234 sales · −1.9% vs August"],
      ["Semi-detached", "$778,223", "+0.5% vs August · sales −25%"],
      ["HPI benchmark (Mar)", "$855,000", "−11.3% year over year"],
    ],
    summary: "Brampton eased into the fall: average prices slipped about 4% from August and semi-detached sales fell by a quarter. Detached homes are hovering right around $1M, well under the GTA average.",
    buyer: ["Detached homes near $1M give move-up buyers a cheaper route than Mississauga or Toronto.", "Semi sales dropped 25% month over month — room to negotiate on listings that have sat.", "Watch the condo segment, which has seen the steepest declines this year."],
    seller: ["Price detached homes under the $1M mark when comparables allow; it widens the buyer pool.", "Slower semi sales mean presentation and pricing decide days on market.", "Use the GTA-wide drop in new listings (−14%) as a selling point for well-priced homes."],
    parent: "GTA",
  },
  "Oakville-Milton": {
    name: "Oakville & Milton", assoc: "Oakville, Milton and District Real Estate Board", period: "August 2026", released: "2026-09",
    source: "https://stats.crea.ca/board/oakv/", board: "https://www.omdreb.ca/",
    tiles: [
      ["Average price", "$1,152,029", "−4.7% year over year"],
      ["HPI benchmark", "$1,044,000", "−5.7% year over year"],
      ["Sales", "382", "−9% year over year"],
      ["New listings", "833", "−30.2% year over year"],
      ["Active listings", "1,766", "−20.5% · 4.6 months of inventory"],
      ["Oakville condo apt (Sep)", "$552,100", "TRREB HPI · −6.2% y/y"],
    ],
    summary: "Oakville-Milton supply is shrinking fast — new listings are down 30% and inventory 20% — while prices sit about 5% below last year. With 4.6 months of inventory, the market is moving toward balanced.",
    buyer: ["Prices are about 5% below last year, but fewer listings means less choice — act on the right home.", "Milton offers detached product well below Oakville prices for commuting families.", "Condo apartments are the softest segment for negotiating."],
    seller: ["With new listings down 30%, a well-prepared listing faces less competition than a year ago.", "Price to the benchmark (~$1.04M), not to 2025 sales.", "Inventory is 4.6 months — plan for a measured, not instant, sale."],
    parent: "GTA",
  },
  Hamilton: {
    name: "Hamilton", assoc: "Cornerstone Association of REALTORS®", period: "September 2026", released: "2026-10",
    source: "https://creastats.crea.ca/board/hami", board: "https://www.cornerstone.inc/",
    tiles: [
      ["HPI benchmark", "$718,600", "−5.1% y/y · −1.3% vs August"],
      ["Sales", "376", "−22.8% year over year"],
      ["New listings", "1,061", "−24.9% year over year"],
      ["Sales-to-new-listings", "35.4%", "buyer's market"],
    ],
    summary: "Hamilton remains a buyer's market: sales are down 23% from a year ago and the benchmark price is about 5% lower, with apartment-style homes seeing the largest adjustment.",
    buyer: ["A 35% sales-to-new-listings ratio gives buyers real leverage — conditions and price reductions are on the table.", "Apartment-style homes have seen the biggest price drops this year.", "Value for GTA commuters: the benchmark is roughly $200K below the GTA composite."],
    seller: ["Price at or slightly below the benchmark to stand out in a buyer's market.", "Expect conditional offers and longer days on market; set timelines with clients.", "New listings are down 25%, so a sharp listing still gets seen."],
  },
  Ottawa: {
    name: "Ottawa", assoc: "Ottawa Real Estate Board", period: "September 2026", released: "2026-10",
    source: "https://www.ctvnews.ca/ottawa/article/ottawa-home-sales-down-7-so-far-this-year/", board: "https://www.oreb.ca/",
    tiles: [
      ["Sales (Sep)", "1,010", "up from 1,002 in August"],
      ["Sales year to date", "−7%", "vs 2025"],
      ["Composite price (Aug)", "$637,700", "+1.0% year over year"],
      ["Single-family (Aug)", "$726,700", "+2.2% year over year"],
      ["Condo (Aug)", "$392,900", "−3.6% year over year"],
      ["Sales-to-new-listings (Aug)", "47.3%", "balanced market"],
    ],
    summary: "Ottawa is balanced and steady: prices are roughly flat to slightly up, while sales are running about 7% behind last year. Single-family homes are holding value better than condos.",
    buyer: ["Balanced conditions mean conditional offers (financing, inspection) are usually accepted.", "Condos are slightly cheaper than last year — the best value segment.", "Federal-workforce news moves this market; watch it when timing a purchase."],
    seller: ["Single-family prices are still up about 2% — price to recent comparables.", "Sales are slower than last year, so expect more showings before an offer.", "Condo sellers should price sharply against competing units."],
  },
  "Kitchener-Waterloo": {
    name: "Kitchener-Waterloo & Cambridge", assoc: "Cornerstone Association of REALTORS®", period: "September 2026", released: "2026-10",
    source: "https://stats.crea.ca/board/wrar", board: "https://www.cornerstone.inc/",
    tiles: [
      ["K-W HPI benchmark", "$630,200", "−5.6% y/y · +0.3% vs August"],
      ["Cambridge HPI", "$662,700", "−4.1% y/y · −0.6% vs August"],
      ["Sales", "−18.9%", "year over year · −14.2% vs August"],
      ["New listings", "−16.7%", "year over year · +38.4% vs August"],
      ["Months of supply", "3.8", "−5.0% year over year"],
    ],
    summary: "Waterloo Region sales dropped about 19% from a year ago while new listings jumped back after summer. Benchmark prices are 4–6% below last year but have stopped falling month to month in Kitchener-Waterloo.",
    buyer: ["Prices are 4–6% below last year and supply rose in September — more choice this fall.", "K-W benchmark ticked up from August; the bottom may be near.", "Cambridge is slightly pricier than K-W on the benchmark but still down 4% y/y."],
    seller: ["The September jump in new listings means more competition; price to the benchmark.", "3.8 months of supply is balanced — expect normal conditions in offers.", "Lead with the home's value versus GTA prices for relocating buyers."],
  },
};
const RE_ALIAS = {
  Toronto: "GTA", "Greater Toronto Area": "GTA", Oakville: "Oakville-Milton", Milton: "Oakville-Milton",
  Kitchener: "Kitchener-Waterloo", Waterloo: "Kitchener-Waterloo", Cambridge: "Kitchener-Waterloo", "Waterloo Region": "Kitchener-Waterloo",
  Manalapan: "Monmouth County",
};
const RE_BOARDS = {
  GTA: ["TRREB", "https://trreb.ca/"], Toronto: ["TRREB", "https://trreb.ca/"], Brampton: ["TRREB", "https://trreb.ca/"], Mississauga: ["TRREB", "https://trreb.ca/"],
  Ontario: ["CREA board statistics", "https://creastats.crea.ca/en-CA/"], Ottawa: ["Ottawa Real Estate Board", "https://www.oreb.ca/"],
  Oakville: ["OMDREB", "https://www.omdreb.ca/"], Milton: ["OMDREB", "https://www.omdreb.ca/"], "Oakville-Milton": ["OMDREB", "https://www.omdreb.ca/"],
  Hamilton: ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"], Burlington: ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"],
  "Kitchener-Waterloo": ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"], Kitchener: ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"], Waterloo: ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"], Cambridge: ["Cornerstone Association of REALTORS®", "https://www.cornerstone.inc/"],
  London: ["London St. Thomas Association of REALTORS", "https://www.lstar.ca/"],
  Vancouver: ["Greater Vancouver Realtors", "https://www.gvrealtors.ca/"], Calgary: ["CREB", "https://www.creb.com/"],
  "New Jersey": ["New Jersey REALTORS®", "https://www.njrealtor.com/"], "Monmouth County": ["New Jersey REALTORS®", "https://www.njrealtor.com/"], Manalapan: ["New Jersey REALTORS®", "https://www.njrealtor.com/"],
  "Middlesex County": ["New Jersey REALTORS®", "https://www.njrealtor.com/"], Hoboken: ["New Jersey REALTORS®", "https://www.njrealtor.com/"], "Jersey City": ["New Jersey REALTORS®", "https://www.njrealtor.com/"], Princeton: ["New Jersey REALTORS®", "https://www.njrealtor.com/"],
  "New York City": ["REBNY", "https://www.rebny.com/"], Florida: ["Florida Realtors", "https://www.floridarealtors.org/"], Miami: ["MIAMI REALTORS", "https://www.miamirealtors.com/"],
  Texas: ["Texas REALTORS", "https://www.texasrealtors.com/"], California: ["California Association of REALTORS", "https://www.car.org/"],
};
const reLocal = (area) => RE_LOCAL[area] || RE_LOCAL[RE_ALIAS[area]] || null;
const RE_MARKETS = {
  CA: {
    label: "Canada", flag: "🇨🇦",
    news: [["Canadian Mortgage Trends", "https://www.canadianmortgagetrends.com/feed/"], ["Canada housing", gnews("Canada housing market")], ["CREA & CMHC", gnews("CREA OR CMHC housing")]],
    suggest: { Ontario: ["GTA", "Toronto", "Mississauga", "Brampton", "Oakville", "Milton", "Hamilton", "Burlington", "Ottawa", "Kitchener-Waterloo", "Cambridge", "London"], "British Columbia": ["Vancouver", "Victoria"], Alberta: ["Calgary", "Edmonton"], Quebec: ["Montreal"], "Nova Scotia": ["Halifax"] },
    board: { Toronto: "https://trreb.ca/market-data/", Mississauga: "https://trreb.ca/market-data/", Brampton: "https://trreb.ca/market-data/", Ontario: "https://trreb.ca/market-data/" },
  },
  US: {
    label: "U.S.", flag: "🇺🇸",
    news: [["HousingWire", "https://www.housingwire.com/feed/"], ["US housing", gnews("US housing market")], ["Mortgage rates", gnews("mortgage rates Freddie Mac")]],
    suggest: { "New Jersey": ["Monmouth County", "Manalapan", "Middlesex County", "Hoboken", "Jersey City", "Princeton"], "New York": ["New York City", "Long Island", "Westchester"], Florida: ["Miami", "Tampa", "Orlando", "Naples"], "North Carolina": ["Charlotte", "Raleigh"], Texas: ["Austin", "Dallas"], California: ["Los Angeles", "San Francisco"] },
    board: {},
  },
};
const HOUSING_WORDS = /hous|home|mortgage|real estate|realtor|condo|rent|listing|propert|apartment|cmhc|crea|trreb|nar\b|zoning|develop|builder|construction|afford|price/i;
const reDefaults = () => {
  const r = (cfg.realestate ||= {});
  r.country ||= "CA";
  r.areas ||= { CA: ["Ontario", "GTA", "Mississauga", "Brampton", "Oakville", "Hamilton", "Ottawa", "Kitchener-Waterloo"], US: ["New Jersey", "Monmouth County"] };
  r.area ||= { CA: "", US: "" };
  return r;
};
let reView = null; // what's on screen; starts at the saved default
const reCur = () => (reView ||= { country: reDefaults().country, area: { ...reDefaults().area } });
let rePicker = false;
data.reSub = {};
const reOpen = new Set(["notes"]);

async function fetchFeedItems(feeds, onlyHousing = true) {
  const res = await Promise.all(feeds.map(async ([name, url]) => {
    try { return parseFeed(await api(`/api/feed?url=${encodeURIComponent(url)}`, true), { name }); } catch { return []; }
  }));
  const seen = new Set();
  return res.flat().filter((i) => i.title && i.link)
    .filter((i) => !onlyHousing || HOUSING_WORDS.test(i.title + " " + (i.desc || "")))
    .filter((i) => { const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60); return !seen.has(k) && seen.add(k); })
    .filter((i) => !i.ts || i.ts > Date.now() - 10 * 86400e3)
    .sort((a, b) => b.ts - a.ts);
}
async function loadRE() {
  const v = reCur();
  const items = await fetchFeedItems(RE_MARKETS[v.country].news);
  const prev = data.news.realestate;
  data.news.realestate = items.length || !prev || prev.country !== v.country ? { items, errors: [], empty: false, country: v.country } : { ...prev, stale: true };
  loadRESub();
}
async function loadRESub() {
  const v = reCur(), area = v.area[v.country];
  if (!area) return;
  const key = `${v.country}|${area}`;
  if (data.reSub[key]?.t > Date.now() - 10 * 60e3) return;
  data.reSub[key] = { loading: true, items: data.reSub[key]?.items || [] };
  if (activeNews === "realestate") renderNews();
  const items = await fetchFeedItems([[`${area} real estate`, gnews(`${area} real estate`)], [`${area} housing`, gnews(`${area} housing market`)]]);
  data.reSub[key] = { items, t: Date.now() };
  if (activeNews === "realestate") renderNews();
}
const RATE_ROWS = { CA: ["ca_overnight", "ca_prime", "ca_5y_posted", "ca_5y_bond"], US: ["us_30y", "us_15y", "us_fedfunds"] };
function rateChip(k) {
  const r = data.rates?.series?.[k];
  if (!r) return "";
  const bp = r.prev != null ? Math.round((r.value - r.prev) * 100) : 0;
  return `<span class="rate-chip" title="${esc(r.source)} · as of ${esc(r.date)}"><small>${esc(r.label)}</small><b>${r.value.toFixed(2)}%</b>${bp ? `<i class="${bp > 0 ? "down" : "up"}">${bp > 0 ? "▲" : "▼"}${Math.abs(bp)}bp</i>` : ""}<em>${esc(r.date)}</em></span>`;
}
// ---------- article pictures: from the feed, else the article's own share image, else the publisher's logo
const OG_KEY = "dailyhq.ogImages";
let ogCache = {};
try { ogCache = JSON.parse(localStorage.getItem(OG_KEY)) || {}; } catch {}
const imgFor = (i) => i.img || ogCache[i.link] || "";
function thumbHTML(i) {
  const img = imgFor(i);
  if (img) return `<img class="thumb" src="${esc(img)}" alt="" loading="lazy" onerror="this.outerHTML=this.dataset.ph" data-ph="${esc(phHTML(i, true))}">`;
  return phHTML(i, ogCache[i.link] === "");
}
function phHTML(i, done) {
  const fav = i.site ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(i.site)}&sz=64` : "";
  return `<span class="thumb ph" ${done ? "" : `data-og="${esc(i.link)}"`} title="${esc(i.source)}">${fav ? `<img src="${esc(fav)}" alt="" loading="lazy" onerror="this.remove()">` : ""}<small>${esc((i.source || "").slice(0, 14))}</small></span>`;
}
let ogBusy = false;
async function fillArticleImages() {
  if (ogBusy) return;
  ogBusy = true;
  try {
    const els = [...document.querySelectorAll("[data-og]")].slice(0, 36);
    const todo = [...new Set(els.map((e) => e.dataset.og))].filter((l) => !(l in ogCache));
    let changed = false;
    const run = async (link) => {
      try {
        const r = await fetch(`/api/ogimage?url=${encodeURIComponent(link)}`);
        const j = await r.json();
        if (!j.img && j.reason === "google") { for (const el of document.querySelectorAll(`[data-og="${CSS.escape(link)}"]`)) el.removeAttribute("data-og"); return; } // try again next visit
        ogCache[link] = j.img && /^https:/.test(j.img) ? j.img.replace(/&#0*38;/g, "&") : "";
      } catch { return; }
      changed = true;
      for (const el of document.querySelectorAll(`[data-og="${CSS.escape(link)}"]`)) {
        if (ogCache[link]) { const im = new Image(); im.className = "thumb"; im.alt = ""; im.onload = () => el.replaceWith(im); im.src = ogCache[link]; }
        else el.removeAttribute("data-og");
      }
    };
    for (let k = 0; k < todo.length; k += 4) await Promise.all(todo.slice(k, k + 4).map(run));
    if (changed) {
      const keys = Object.keys(ogCache);
      if (keys.length > 600) for (const k of keys.slice(0, keys.length - 600)) delete ogCache[k];
      try { localStorage.setItem(OG_KEY, JSON.stringify(ogCache)); } catch {}
    }
  } finally { ogBusy = false; }
}
function newsItemHTML(i, saveBtn, tag = "") {
  return `<div class="item"><div><a class="t" href="${esc(i.link)}" target="_blank" rel="noopener">${esc(i.title)}</a>
    <div class="meta">${i.ts > prevVisit ? `<span class="new"></span>` : ""}${favi(pubHost(i))}${esc(i.source)}${i.ts ? ` · ${ago(i.ts)}` : ""}${tag ? ` · <span class="re-tag">${esc(tag)}</span>` : ""}${saveBtn(i)}</div></div>
    ${thumbHTML(i)}</div>`;
}
function reRead(c) {
  const s = RE_SNAPSHOT[c];
  const bal = c === "CA" ? (s.snlr < 45 ? "buyer-leaning" : s.snlr > 65 ? "seller-leaning" : "broadly balanced") : (s.moi < 4.5 ? "seller-leaning" : s.moi > 6 ? "buyer-leaning" : "broadly balanced");
  const price = s.priceYoY < -0.5 ? "softer prices" : s.priceYoY > 0.5 ? "prices still edging up" : "flat prices";
  const sales = s.salesChg < 0 ? "slower sales" : "firmer sales";
  const summary = `National conditions are ${bal}, with ${sales} and ${price}. Use local comparables before setting a pricing or offer strategy.`;
  const buyer = c === "CA"
    ? [`Benchmark prices are ${Math.abs(-3.4)}% lower than a year ago, so there is room to negotiate on homes that have sat.`, "Get pre-approved at the stress-test rate (contract rate + 2% or 5.25%, whichever is higher).", "In a balanced market, financing and inspection conditions are more likely to be accepted."]
    : [`Months' supply of ${s.moi} is the highest in years, so buyers have more choice and negotiating room.`, "Lock in a rate quote and compare at least three lenders; small rate gaps add up.", "Ask about seller credits toward closing costs or a rate buydown."];
  const seller = c === "CA"
    ? ["Price to today's local benchmark, not last year's peak.", `With about ${s.moi} months of inventory, presentation and pricing decide days on market.`, "Expect buyers to include conditions; plan the timeline around them."]
    : ["Prices are still up slightly year over year, but well-priced homes sell first.", "Homes now take about a month to sell nationally; plan for showings and price checks.", "Consider offering credits instead of cutting the list price."];
  return { summary, buyer, seller };
}
function det(key, title, body) {
  return `<details class="re-det" data-re-det="${key}" ${reOpen.has(key) ? "open" : ""}><summary>${title}</summary><div class="re-det-b">${body}</div></details>`;
}
function qualGuide(c) {
  return c === "CA"
    ? `<ul>
        <li><b>Minimum down:</b> 5% of the first $500,000, 10% of the portion from $500,000 to $1.5M; 20% at $1.5M and above.</li>
        <li><b>Under 20% down:</b> mortgage default insurance (CMHC or private): 4.00% of the loan at 5–9.99% down, 3.10% at 10–14.99%, 2.80% at 15–19.99%.</li>
        <li><b>Stress test:</b> qualify at the higher of 5.25% or your contract rate + 2% (<a href="https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages" target="_blank" rel="noopener">OSFI</a>).</li>
        <li><b>Debt ratios:</b> housing costs (GDS) up to about 39% of gross income; all debts (TDS) up to about 44%.</li>
        <li><b>Amortization:</b> up to 25 years with insurance; 30 years for first-time buyers and new builds.</li>
      </ul>`
    : `<ul>
        <li><b>Minimum down:</b> conventional loans from 3% (first-time buyers) or 5%; FHA 3.5%; VA and USDA can be 0% for eligible buyers.</li>
        <li><b>Under 20% down:</b> conventional loans usually add private mortgage insurance (PMI) until you reach 20% equity.</li>
        <li><b>Debt-to-income:</b> lenders often look for total debts around 43% of gross income or less; some programs allow up to 50%.</li>
        <li><b>Rate shopping:</b> compare the APR, points and lender credits, not just the headline rate.</li>
      </ul>`;
}
function renderREHTML(saveBtn) {
  const v = reCur(), c = v.country, M = RE_MARKETS[c], area = v.area[c] || "", def = reDefaults();
  const isDef = def.country === c && (def.area[c] || "") === area;
  const snap = RE_SNAPSHOT[c];
  const local = area ? reLocal(area) : null;
  const read = local ? { summary: local.summary, buyer: local.buyer, seller: local.seller } : reRead(c);
  const tiles = (arr) => `<div class="re-tiles">${arr.map(([l, val, s]) => `<div class="re-tile"><small>${esc(l)}</small><b>${esc(val)}</b><span>${esc(s)}</span></div>`).join("")}</div>`;
  const nationalTiles = tiles(snap.tiles) + `<p class="re-src">Official ${esc(snap.source[0])} release ${esc(snap.released)} · next update ${esc(snap.next)} · <a href="${esc(snap.source[1])}" target="_blank" rel="noopener">${esc(snap.source[0])} ${ic("external-link", "xs")}</a></p>`;
  const board = area ? RE_BOARDS[area] : null;
  const parent = local?.parent ? RE_LOCAL[local.parent] : null;
  const localBlock = !area ? "" : local
    ? `<h4 class="re-h local">${ic("map-pin")} ${esc(local.name)} at a glance <small>${esc(local.assoc)} · ${esc(local.period)}${RE_ALIAS[area] ? ` · covers ${esc(area)}` : ""}</small></h4>${tiles(local.tiles)}
       <p class="re-src">Local association data released ${esc(local.released)} · <a href="${esc(local.source)}" target="_blank" rel="noopener">Source ${ic("external-link", "xs")}</a>${local.board ? ` · <a href="${esc(local.board)}" target="_blank" rel="noopener">${esc(local.assoc.split(" · ")[0])} ${ic("external-link", "xs")}</a>` : ""}</p>
       ${parent ? det("parent", `${esc(parent.name)} (${esc(parent.assoc)}) · ${esc(parent.period)}`, tiles(parent.tiles) + `<p class="re-src"><a href="${esc(parent.source)}" target="_blank" rel="noopener">${esc(parent.assoc)} Market Watch ${ic("external-link", "xs")}</a></p>`) : ""}`
    : `<div class="re-noloc">${ic("map-pin")} <div><b>${esc(area)}</b>: local figures aren't loaded yet.${board ? ` See the latest from <a href="${esc(board[1])}" target="_blank" rel="noopener">${esc(board[0])} ${ic("external-link", "xs")}</a>.` : ""} Local headlines are below.</div></div>`;
  const q = newsFilter.toLowerCase();
  const filt = (arr) => (q ? arr.filter((i) => (i.title + " " + i.source).toLowerCase().includes(q)) : arr);
  const nat = data.news.realestate && data.news.realestate.country === c ? data.news.realestate : null;
  const sub = area ? data.reSub[`${c}|${area}`] : null;
  const areas = def.areas[c] || [];
  const allSuggest = Object.entries(M.suggest).flatMap(([r, cs]) => [r, ...cs]).filter((x) => !areas.includes(x));
  const rates = c === "CA"
    ? [rateChip("ca_overnight"), `<span class="rate-chip" title="OSFI minimum qualifying rate"><small>Stress-test floor</small><b>5.25%</b><em>or contract + 2%, whichever is higher</em></span>`, rateChip("ca_5y_posted"), rateChip("ca_prime"), rateChip("ca_5y_bond")]
    : [rateChip("us_30y"), rateChip("us_15y"), rateChip("us_fedfunds")];
  return `<div class="re">
    <div class="re-top">
      <div class="seg re-country">${["CA", "US"].map((k) => `<button data-re-country="${k}" class="${c === k ? "on" : ""}">${RE_MARKETS[k].flag} ${RE_MARKETS[k].label}</button>`).join("")}</div>
      <button class="mini-btn re-def ${isDef ? "on" : ""}" data-re-default title="Open Real Estate here every time">${isDef ? "★ Your default" : "☆ Make this my default"}</button>
    </div>
    <div class="re-areas">
      <div class="re-areas-h"><button class="re-area-btn ${!area ? "on" : ""}" data-re-area="">${M.flag} ${M.label} overview</button><button class="re-add" data-re-add>${ic("plus", "xs")} Add area</button></div>
      <div class="re-chips">${areas.map((a) => `<span class="re-area ${area === a ? "on" : ""}"><button data-re-area="${esc(a)}">${ic(Object.keys(M.suggest).includes(a) ? "map-pin" : "house", "xs")} ${esc(a)}</button><button class="x" data-re-remove="${esc(a)}" aria-label="Remove ${esc(a)}">${ic("x", "xs")}</button></span>`).join("")}</div>
      ${rePicker ? `<div class="re-picker"><div class="inline"><input id="reNewArea" placeholder="Type any city, county, province or state"><button class="btn sm primary" data-re-addtyped>Add</button></div>
        <div class="re-chips wrap">${allSuggest.map((a) => `<button data-re-pick="${esc(a)}">+ ${esc(a)}</button>`).join("")}</div></div>` : `<div class="hint">Tap an area to switch the briefing.</div>`}
    </div>

    ${localBlock}
    ${local ? det("national", `${M.flag} National market at a glance · ${esc(snap.period)}`, nationalTiles) : `<h4 class="re-h">${ic("trending-up")} Market at a glance <small>${esc(snap.period)} · ${snap.currency} · national</small></h4>${nationalTiles}`}

    <div class="re-callout"><h4>What this means for clients${local ? ` <small>· ${esc(local.name)}</small>` : ""}</h4><p>${esc(read.summary)}</p>
      ${det("talk", "Buyer &amp; seller talking points", `<div class="re-two"><div><b>Buyers</b><ul>${read.buyer.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><div><b>Sellers</b><ul>${read.seller.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div><p class="hint">${local ? `Based on ${esc(local.assoc)} figures for ${esc(local.name)} — confirm with your own comparables.` : "General guidance from national figures — confirm with local data."}</p>`)}
    </div>

    <div class="re-desk"><h4 class="re-h">${ic("briefcase")} Mortgage desk · ${M.label}</h4>
      <p class="hint">National benchmarks, not lender offers.</p>
      <div class="re-rates">${rates.join("") || `<span class="hint">Rates loading…</span>`}</div>
      <p class="re-for"><b>For clients:</b> ${c === "CA" ? "ask the lender about the rate hold, fixed vs variable, prepayment penalties and renewal options. Confirm qualification again before removing financing conditions." : "compare APRs from at least three lenders, ask about points and lender credits, and lock the rate once under contract."}</p>
      ${det("guide", "Down payment &amp; qualification guide", qualGuide(c))}
      ${det("planner", "Payment &amp; rate-change planner", mortgageHTML(c))}
    </div>

    <h4 class="re-h">${ic("newspaper")} News agents need to know <small>${area ? esc(area) : `${M.label} housing, mortgages and development`}</small></h4>
    <div class="news-wrap">${area
      ? (!sub || (sub.loading && !sub.items.length) ? skeleton(4) : filt(sub.items).slice(0, 10).map((i) => newsItemHTML(i, saveBtn, area)).join("") || `<div class="empty">No recent housing headlines for ${esc(area)}.</div>`)
      : (nat ? filt(nat.items).slice(0, 10).map((i) => newsItemHTML(i, saveBtn, `${M.label} coverage`)).join("") || `<div class="empty">No national housing headlines right now.</div>` : skeleton(4))}</div>
  </div>`;
}

// ---------- mortgage calculator (Real Estate planner + Markets)
const ON_LTT = [[55000, 0.005], [250000, 0.01], [400000, 0.015], [2000000, 0.02], [Infinity, 0.025]];
function ontarioLTT(price) {
  let tax = 0, lo = 0;
  for (const [hi, r] of ON_LTT) { if (price > lo) tax += (Math.min(price, hi) - lo) * r; lo = hi; }
  return tax;
}
function cmhcRate(downPct) { return downPct >= 20 ? 0 : downPct >= 15 ? 0.028 : downPct >= 10 ? 0.031 : downPct >= 5 ? 0.04 : null; }
function caMinDown(price) { return price >= 1500000 ? price * 0.2 : Math.min(price, 500000) * 0.05 + Math.max(0, price - 500000) * 0.1; }
function mortgageDefaults() {
  const c = reDefaults().country;
  return (cfg.mortgage ||= { country: c, price: c === "CA" ? 1000000 : 650000, downPct: 20, rate: "", years: c === "CA" ? 25 : 30, freq: "monthly", extra: 0, ontario: true });
}
function payFor(principal, rate, years, freq, country) {
  const perYear = freq === "monthly" ? 12 : 26;
  if (freq === "accel") {
    const rm = country === "CA" ? Math.pow(1 + rate / 200, 1 / 6) - 1 : rate / 1200, nm = years * 12;
    return { pay: (rm ? principal * rm / (1 - Math.pow(1 + rm, -nm)) : principal / nm) / 2, perYear };
  }
  const n = years * perYear, r = country === "CA" ? Math.pow(1 + rate / 200, 2 / perYear) - 1 : rate / 100 / perYear;
  return { pay: r ? principal * r / (1 - Math.pow(1 + r, -n)) : principal / n, perYear };
}
function calcMortgage(m) {
  const price = +m.price || 0, down = price * (+m.downPct || 0) / 100;
  const rateDefault = m.country === "CA" ? data.rates?.series?.ca_5y_posted?.value : data.rates?.series?.us_30y?.value;
  const rate = m.rate === "" || m.rate == null ? rateDefault ?? 5 : +m.rate;
  const years = +m.years || 25;
  let principal = price - down, insurance = 0;
  const warn = [];
  if (m.country === "CA") {
    const cr = cmhcRate(+m.downPct);
    if (price >= 1500000 && +m.downPct < 20) warn.push("Homes $1.5M+ need 20% down in Canada.");
    else if (cr === null || down < caMinDown(price) - 1) warn.push(`Minimum down payment on this price is about $${fmtNum(caMinDown(price), 0)} (${fmtNum(caMinDown(price) / price * 100, 1)}%).`);
    else if (cr > 0) { insurance = principal * cr; principal += insurance; }
  } else if (+m.downPct < 20) warn.push("Under 20% down usually adds private mortgage insurance (PMI).");
  const { pay, perYear } = payFor(principal, rate, years, m.freq, m.country);
  const r = m.country === "CA" ? Math.pow(1 + rate / 200, 2 / perYear) - 1 : rate / 100 / perYear;
  let bal = principal, interest = 0, k = 0;
  while (bal > 0.01 && k < 2400) { const i = bal * r; interest += i; bal = bal + i - pay; k++; }
  const monthly = (p) => p * perYear / 12;
  const shock = [1, 2, -1].map((d) => ({ d, pay: payFor(principal, Math.max(0, rate + d), years, m.freq, m.country).pay }));
  const qualRate = m.country === "CA" ? Math.max(rate + 2, 5.25) : null;
  const qualPay = qualRate ? payFor(principal, qualRate, years, "monthly", "CA").pay : null;
  return { price, down, rate, principal, insurance, pay, monthlyEq: monthly(pay) + (+m.extra || 0), interest, years: k / perYear, ltt: m.country === "CA" && m.ontario ? ontarioLTT(price) : 0, warn, rateDefault, shock, qualRate, qualPay };
}
function mortgageOutHTML(m, c) {
  const money = (v) => `$${fmtNum(v, 0)}`;
  const per = m.freq === "monthly" ? "Monthly" : m.freq === "accel" ? "Accelerated bi-weekly" : "Bi-weekly";
  return `<div class="mort-out">
      <div><small>${per} payment</small><b>${money(c.pay)}</b><small>at ${c.rate.toFixed(2)}%</small></div>
      <div><small>About per month, all-in</small><b>${money(c.monthlyEq)}</b></div>
      <div><small>Mortgage amount</small><b>${money(c.principal)}</b>${c.insurance ? `<small>incl. CMHC ${money(c.insurance)}</small>` : ""}</div>
      <div><small>Total interest</small><b>${money(c.interest)}</b><small>paid off in ${fmtNum(c.years, 1)} yrs</small></div>
      ${m.country === "CA" ? `<div><small><label class="inl"><input type="checkbox" data-mort="ontario" ${m.ontario ? "checked" : ""}> Ontario land transfer tax</label></small><b>${m.ontario ? money(c.ltt) : "—"}</b>${m.ontario ? `<small>Toronto adds a municipal tax</small>` : ""}</div>` : ""}
    </div>
    <div class="mort-shock"><b>If rates change</b>${c.shock.map((s) => `<span>${s.d > 0 ? "+" : ""}${s.d}% → ${money(s.pay)} <i class="${s.pay > c.pay ? "down" : "up"}">${s.pay > c.pay ? "+" : "−"}${money(Math.abs(s.pay - c.pay))}</i></span>`).join("")}
      ${c.qualRate ? `<span class="q">Stress test: qualify at ${c.qualRate.toFixed(2)}% → ${money(c.qualPay)}/mo</span>` : ""}</div>
    ${c.warn.length ? `<div class="mort-warn">${c.warn.map(esc).join(" ")}</div>` : ""}`;
}
function mortgageHTML(forceCountry) {
  const m = mortgageDefaults();
  if (forceCountry && m.country !== forceCountry) { m.country = forceCountry; m.rate = ""; m.years = forceCountry === "CA" ? 25 : 30; if (forceCountry === "US" && m.freq === "accel") m.freq = "monthly"; }
  const c = calcMortgage(m);
  const freqs = m.country === "CA" ? [["monthly", "Monthly"], ["biweekly", "Bi-weekly"], ["accel", "Accelerated bi-weekly"]] : [["monthly", "Monthly"], ["biweekly", "Bi-weekly"]];
  return `<div class="mort" data-mort-box>
    <div class="mort-h">${ic("house")}<b>Mortgage calculator</b>
      <span class="seg" ${forceCountry ? "hidden" : ""}>${["CA", "US"].map((k) => `<button data-mort-country="${k}" class="${m.country === k ? "on" : ""}">${RE_MARKETS[k].flag} ${k === "CA" ? "Canada" : "U.S."}</button>`).join("")}</span></div>
    <div class="mort-grid">
      <label>Home price<input data-mort="price" type="number" inputmode="numeric" value="${m.price}"></label>
      <label>Down payment %<input data-mort="downPct" type="number" inputmode="decimal" step="0.5" value="${m.downPct}"><small data-mort-hint="down">$${fmtNum(c.down, 0)}</small></label>
      <label>Interest rate %<input data-mort="rate" type="number" inputmode="decimal" step="0.01" value="${m.rate}" placeholder="${c.rateDefault != null ? c.rateDefault.toFixed(2) : "5.00"}"><small>${m.rate === "" ? (m.country === "CA" ? "Posted 5-yr rate; most buyers get lower" : "Freddie Mac 30-yr average") : "Your rate"}</small></label>
      <label>Amortization<select data-mort="years">${(m.country === "CA" ? [15, 20, 25, 30] : [10, 15, 20, 25, 30]).map((y) => `<option ${+m.years === y ? "selected" : ""}>${y}</option>`).join("")}</select><small>years</small></label>
      <label>Payments<select data-mort="freq">${freqs.map(([v, l]) => `<option value="${v}" ${m.freq === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
      <label>Taxes, insurance, fees / mo<input data-mort="extra" type="number" inputmode="numeric" value="${m.extra}"></label>
    </div>
    <div data-mort-out>${mortgageOutHTML(m, c)}</div>
    <p class="mort-note">Estimates only${m.country === "CA" ? " · Canadian rates compound semi-annually; CMHC premium is added to the mortgage under 20% down" : ""}. Rates: ${m.country === "CA" ? "Bank of Canada" : "Freddie Mac"}.</p>
  </div>`;
}
function realEstateMarketsHTML() {
  if (!cfg.markets.realestate) return "";
  const order = reDefaults().country === "US" ? ["US", "CA"] : ["CA", "US"];
  const col = cfg.markets.collapsed?.["Real estate & rates"];
  return `<div class="mk-group ${col ? "collapsed" : ""}"><h3><button data-grp-toggle="Real estate &amp; rates">${ic("chevron-down", "chev")}Real estate &amp; rates</button></h3>
    <div class="mk-list re-board">${order.map((c) => `<div class="re-col"><b>${RE_MARKETS[c].flag} ${RE_MARKETS[c].label}</b><div class="re-rates">${RATE_ROWS[c].map(rateChip).join("") || `<span class="hint">Rates loading…</span>`}</div></div>`).join("")}
    ${mortgageHTML()}</div></div>`;
}
async function loadRates() {
  if (!cfg.markets.realestate && !(sectionOn("news") && cfg.news.categories.some((c) => c.id === "realestate" && c.on))) return;
  if (data.rates?.t > Date.now() - 3 * 3600e3) return;
  try { data.rates = { ...(await api("/api/rates")), t: Date.now() }; } catch {}
}

// ============================================================ apps, More page, mobile views
const appIcon = (a) => {
  const host = hostName(a.url);
  const fav = host ? `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128" alt="" loading="lazy" onload="if(this.naturalWidth>16)this.parentNode.classList.add('has-img');else this.remove()" onerror="this.remove()">` : "";
  return `<span class="app-ico" style="--h:${hashStr(a.name) % 360}">${fav}<em>${esc(a.icon || a.name.slice(0, 1).toUpperCase())}</em></span>`;
};
function renderApps() {
  const bar = $("#appsBar");
  const apps = cfg.apps || [];
  bar.hidden = !cfg.showApps || !apps.length;
  bar.innerHTML = apps.map((a) => `<a class="app" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}<span>${esc(a.name)}</span></a>`).join("") +
    `<button class="app app-edit" data-config="apps" title="Edit apps"><span class="app-ico plus">${ic("plus")}</span><span>Edit</span></button>`;
  renderMore();
  if (!$("#appsPop").hidden) renderAppsPop();
}

function renderMore() {
  const seg = (key, opts, cur) => `<span class="seg">${opts.map(([v, l]) => `<button data-quick="${key}" data-v="${v}" class="${cur === v ? "on" : ""}">${l}</button>`).join("")}</span>`;
  const sp = data.quotes?.["^GSPC"];
  $("#more").innerHTML = `
    <h3>Go to</h3>
    <div class="more-secs">
      <button class="more-sec" data-more-view="weather"><span class="ms-ic" style="--c:#0ea5e9">${ic("cloud-sun")}</span><span><b>Weather</b><small>Forecasts, radar and alerts</small></span>${ic("chevron-right", "xs")}</button>
      <button class="more-sec" data-more-view="nearby"><span class="ms-ic" style="--c:#14b8a6">${ic("compass")}</span><span><b>Nearby</b><small>Restaurants and things to do</small></span>${ic("chevron-right", "xs")}</button>
      <a class="more-sec" href="${fwLink("home")}" target="_blank" rel="noopener"><span class="ms-ic" style="--c:#4aa8ff">${ic("clapperboard")}</span><span><b>Family Watch · at home</b><small>Streaming lists, picks, new to stream</small></span>${ic("external-link", "xs")}</a>
      <a class="more-sec" href="${fwLink("theatres")}" target="_blank" rel="noopener"><span class="ms-ic" style="--c:#f5b84b">${ic("ticket")}</span><span><b>Family Watch · in theatres</b><small>Now playing and showtimes</small></span>${ic("external-link", "xs")}</a>
      <button class="more-sec" data-pkg-open><span class="ms-ic" style="--c:#a16207">${ic("package")}</span><span><b>Packages</b><small>${pkgList().length ? `${pkgList().length} on the way` : "Track deliveries"}</small></span>${ic("chevron-right", "xs")}</button>
      <button class="more-sec" data-more-view="calendar"><span class="ms-ic" style="--c:#ec4899">${ic("calendar-days")}</span><span><b>Calendar</b><small>Today and the next two days</small></span>${ic("chevron-right", "xs")}</button>
      ${appsByGroup().map((x) => `<button class="more-sec" data-appgroup="${x.g}"><span class="ms-ic" style="--c:${x.color}">${ic(x.icon)}</span><span><b>${esc(x.name)}</b><small>${esc(x.apps.slice(0, 3).map((a) => a.name).join(", "))}${x.apps.length > 3 ? ` +${x.apps.length - 3}` : ""}</small></span>${ic("chevron-right", "xs")}</button>`).join("")}
      ${cfg.homeStyle !== "full" && (cfg.apps || []).length ? `<button class="more-sec" data-allapps><span class="ms-ic" style="--c:#6366f1">${ic("layout-grid")}</span><span><b>Your apps</b><small>${(cfg.apps || []).length} shortcuts</small></span>${ic("chevron-right", "xs")}</button>` : ""}
      <button class="more-sec" data-more-view="markets"><span class="ms-ic" style="--c:#22c27a">${ic("trending-up")}</span><span><b>Markets</b><small>${sp && !sp.error ? `S&amp;P ${sp.pct >= 0 ? "▲" : "▼"} ${fmtNum(Math.abs(sp.pct), 2)}%` : "Indexes, boards, real estate, mortgage"}</small></span>${ic("chevron-right", "xs")}</button>
    </div>
    ${cfg.homeStyle === "full" ? `<h3>Your apps</h3>
    ${appsByGroup().map((x) => `<div class="aa-grp"><h5 style="--c:${x.color}">${ic(x.icon, "xs")} ${esc(x.name)}</h5><div class="apps-grid">${x.apps.map(appTile).join("")}</div></div>`).join("")}
      <button class="btn wide" data-config="apps">${ic("plus", "xs")} Add & organize apps</button>` : ""}
    <h3>Track a flight</h3>
    <div class="inline flight"><input id="flightNo" placeholder="Flight number, e.g. UA 1234" autocapitalize="characters"><button class="btn" data-quick="flight">${ic("plane")} Track</button></div>
    ${alertLogHTML()}
    <h3>Who's using Daily HQ</h3>
    ${profilesHTML()}
    <h3>Quick settings</h3>
    <div class="quick">
      <div class="row"><span class="grow">Theme</span>${seg("theme", [["dark", "Dark"], ["light", "Light"], ["auto", "Auto"]], cfg.theme)}</div>
      <div class="row"><span class="grow">Temperature</span>${seg("units", [["F", "°F"], ["C", "°C"]], cfg.units)}</div>
      <div class="row"><span class="grow">Text size</span>${seg("textSize", [["standard", "Standard"], ["large", "Larger"]], cfg.textSize)}</div>
      <div class="row"><span class="grow">Markets</span>${seg("mkview", [["tiles", "Tiles"], ["list", "List"]], cfg.markets.view)}</div>
      <div class="row"><span class="grow">Home on phone</span>${seg("homeStyle", [["widgets", "Widgets"], ["full", "Sections"]], cfg.homeStyle === "full" ? "full" : "widgets")}</div>
    </div>
    <button class="btn primary wide" data-config="general">Customize layout, teams, feeds & cities</button>
    <button class="btn wide" data-quick="refresh">${ic("refresh-cw")} Refresh everything</button>
    <p class="more-foot">Scores: ESPN · Weather: Open-Meteo · Alerts: NWS & Environment Canada · Quotes: Yahoo Finance (may be delayed) · News: publisher RSS feeds.</p>`;
  // every group in More collapses / expands (remembered)
  const more = $("#more");
  more.querySelectorAll(":scope > h3").forEach((h) => {
    const name = h.textContent.trim();
    const d = document.createElement("details");
    d.className = "more-grp";
    d.dataset.moreGrp = name;
    d.open = !cfg.moreClosed?.[name];
    const sum = document.createElement("summary");
    sum.innerHTML = `${ic("chevron-down", "chev")}<span>${esc(name)}</span>`;
    d.append(sum);
    let n = h.nextSibling;
    while (n && !(n.nodeType === 1 && n.tagName === "H3")) { const nx = n.nextSibling; d.append(n); n = nx; }
    h.replaceWith(d);
  });
  more.insertAdjacentHTML("afterbegin", `<button class="mini-btn back-home more-back" data-back-home>${ic("chevron-left")} Home</button>`);
}

// Every app in one sheet (the Apps widget shows only as many as fit)
function openAllApps(only = "") {
  const apps = cfg.apps || [], groups = appsByGroup().filter((x) => !only || x.g === only);
  const meta = only ? appGroupMeta(only) : null;
  const flight = only === "travel" ? `<div class="aa-grp"><h5>${ic("plane", "xs")} Track a flight</h5><div class="inline flight"><input id="flightNo" placeholder="Flight number, e.g. UA 1234" autocapitalize="characters"><button class="btn" data-quick="flight">${ic("plane")} Track</button></div></div>` : "";
  const sugg = only ? (APP_CATALOG[only] || []).filter(([n, u]) => !apps.some((a) => a.name === n || a.url === u)).slice(0, 10) : [];
  openModal(only ? `${ic(meta[2])} ${esc(meta[1])}` : `${ic("layout-grid")} Your apps <small class="aa-n">${apps.length}</small>`, `${!only && apps.length > 8 ? `<div class="nb-search aa-search"><span class="nb-s-ic">${ic("search", "xs")}</span><input id="aaFilter" type="search" placeholder="Find an app" autocomplete="off"></div>` : ""}
    ${groups.map((x) => `<div class="aa-grp">${only ? "" : `<h5 style="--c:${x.color}">${ic(x.icon, "xs")} ${esc(x.name)}</h5>`}<div class="apps-grid aa-grid">${x.apps.map(appTile).join("")}</div></div>`).join("") || (only ? `<p class="hint">No ${esc(meta[1].toLowerCase())} apps yet — tap one below to add it.</p>` : "")}
    ${flight}
    ${sugg.length ? `<div class="aa-grp"><h5>Add to ${esc(meta[1])}</h5><div class="chips">${sugg.map(([n, u, em]) => `<span class="chip add" data-app-quickadd="${esc(only)}|${esc(n)}|${esc(u)}|${em}">+ ${esc(n)}</span>`).join("")}</div></div>` : ""}
    <div class="aa-none" hidden>No apps match.</div>
    <button class="btn wide" data-config="apps">${ic("settings", "xs")} Add & organize apps</button>`);
  if (apps.length > 12 && !only) $("#modal").classList.add("sheet-full");
}
function renderAppsPop() {
  $("#appsPop").innerHTML = `<div class="apps-pop-h"><span>Your apps</span><button class="pop-x" data-pop-close aria-label="Close">${ic("x")}</button></div><div class="apps-grid">${(cfg.apps || []).map((a) => `<a class="app-tile" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}<span>${esc(a.name)}</span></a>`).join("")}
    <button class="app-tile" data-config="apps"><span class="app-ico plus">${ic("plus")}</span><span>Add / edit</span></button></div>`;
}
function toggleAppsPop(force) {
  const pop = $("#appsPop");
  const open = force ?? pop.hidden;
  if (open) renderAppsPop();
  pop.hidden = !open;
}

function alertLogHTML() {
  let log = [];
  try { log = JSON.parse(store.get(LOG_KEY)) || []; } catch {}
  if (!log.length) return "";
  return `<h3>Recent alerts</h3><div class="quick alog">${log.slice(0, 6).map((a) => `<div class="row">${ic("bell")}<span class="grow"><b>${esc(a.title)}</b>${a.body ? ` · <span class="host">${esc(a.body)}</span>` : ""}</span><span class="host">${ago(a.t)}</span></div>`).join("")}</div>`;
}
function profilesHTML() {
  const list = listProfiles();
  return `<div class="quick">${list.map((p) => `<div class="row">${ic(p.id === profileId ? "circle-check" : "users")}<span class="grow">${esc(p.name || "Unnamed")}${p.id === profileId ? ` <span class="host">· you're here</span>` : ""}</span>${p.id === profileId ? "" : `<button class="btn sm" data-profile="${p.id}">Switch</button>`}${p.id !== "main" && p.id !== profileId ? `<button class="btn sm" data-profile-del="${p.id}" aria-label="Remove">${ic("x", "xs")}</button>` : ""}</div>`).join("")}
    <div class="inline"><input id="newProfile" placeholder="Add a person, e.g. Sam"><button class="btn sm" data-quick="addprofile">${ic("user-plus")} Add</button></div></div>`;
}

function setView(v) {
  if (v !== "home" && cfg.collapsed?.[v]) {
    delete cfg.collapsed[v]; save();
    const el = $(`#sec-${v}`);
    if (el) { el.classList.remove("collapsed"); el.querySelector("[data-sec-toggle]")?.setAttribute("aria-expanded", "true"); }
  }
  if (v === "home") { hideBackPill(); queueToday(); if (nb.items) setTimeout(renderNearby, 0); }
  document.body.dataset.view = v;
  if (v === "nearby") loadNearby();
  if (v === "myday") { renderMyDay(); loadJobs(); }
  $$("#tabbar button").forEach((b) => b.classList.toggle("on", b.dataset.view === v));
  scrollTo({ top: 0 });
}

function updateBadges() {
  const liveMine = data.sports.reduce((n, r) => n + (r.events || []).filter((e) => e.state === "in" && isMine(r.L, e)).length, 0);
  const b1 = $("#tb-sports"); b1.hidden = !liveMine; b1.textContent = liveMine || "";
  const alerts = data.weather.some((w) => w.alerts?.length);
  if ($("#tb-weather")) $("#tb-weather").hidden = !alerts;
  const md = $("#tb-myday"); if (md) { const n = todoList().filter((t) => !t.done && t.due && new Date(t.due) < sod(plusDays(new Date(), 1))).length; md.hidden = !n; md.textContent = n || ""; }
  const fresh = Object.values(data.news).reduce((n, d) => n + d.items.filter((i) => i.ts > prevVisit).length, 0);
  const b3 = $("#tb-news"); b3.hidden = !fresh; b3.textContent = fresh > 99 ? "99+" : fresh || "";
  const now = new Date(), left = (data.calendar?.events || []).filter((e) => !e.allDay && e.end > now && sameDay(e.start, now)).length;
  const b4 = $("#tb-calendar"); if (b4) { b4.hidden = !left; b4.textContent = left || ""; }
}



// ---------- One-line summary under each section name, so Home reads at a glance even when collapsed
let sumT;
function queueSummaries() { clearTimeout(sumT); sumT = setTimeout(renderSummaries, 150); }
function teamLines(max = 2) {
  const rows = [];
  for (const r of data.sports || []) {
    const L = r.L, meta = LEAGUES[L.key];
    if (!meta || meta.kind) continue;
    for (const ab of L.teams || []) {
      const evs = (r.events || []).filter((e) => e.teams?.some((t) => t.abbr === ab));
      const live = evs.find((e) => e.state === "in");
      const next = evs.filter((e) => e.state === "pre").sort((a, b) => new Date(a.date) - new Date(b.date))[0];
      const last = evs.filter((e) => e.state === "post").sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      const e = live || (last && (!next || Date.now() - new Date(last.date) < 18 * 3600e3) ? last : next);
      if (!e) continue;
      const me = e.teams.find((t) => t.abbr === ab), op = e.teams.find((t) => t.abbr !== ab);
      const nm = (teamCache[L.key] || []).find((t) => t.abbr === ab)?.short || me?.name || ab;
      const vs = `${me?.homeAway === "home" ? "vs" : "@"} ${op?.abbr || ""}`;
      const txt = e.state === "in" ? `${nm} ${me?.score ?? ""}–${op?.score ?? ""} ${vs} · LIVE`
        : e.state === "post" ? `${nm} ${me?.winner ? "W" : op?.winner ? "L" : "T"} ${me?.score ?? ""}–${op?.score ?? ""} ${vs}`
        : `${nm} ${sameDay(new Date(e.date), new Date()) ? schedTime(e.date) : schedDay(e.date).replace(/,.*/, "")} ${vs}`;
      rows.push({ live: e.state === "in", t: new Date(e.date), txt });
    }
  }
  rows.sort((a, b) => b.live - a.live || a.t - b.t);
  return rows.slice(0, max).map((x) => x.txt);
}
function renderSummaries() {
  const set = (id, txt, cls = "") => { const el = $(`#${id}-sum`); if (el) { el.textContent = txt || ""; el.className = `sec-sum ${cls}`; } };
  // weather
  const w = (data.weather || []).find((x) => !x.error);
  if (w) {
    const cur = w.d.current, dl = w.d.daily;
    const al = (data.weather || []).flatMap((x) => x.alerts || [])[0];
    set("weather", `${Math.round(cur.temperature_2m)}° ${wmo(cur.weather_code, cur.is_day)[1].toLowerCase()} · H ${Math.round(dl.temperature_2m_max[0])}° L ${Math.round(dl.temperature_2m_min[0])}°${al ? ` · ⚠ ${al.event}` : cur._next ? ` · ${cur._next}` : ""}`, al ? "warn" : "");
  }
  // sports
  if ((data.sports || []).length) {
    const lines = teamLines(2);
    const liveN = data.sports.reduce((n, r) => n + (r.events || []).filter((e) => e.state === "in").length, 0);
    set("sports", lines.length ? lines.join(" · ") : liveN ? `${liveN} game${liveN > 1 ? "s" : ""} live now` : "No games for your teams today", lines.some((x) => x.endsWith("LIVE")) ? "live" : "");
  }
  // calendar
  if (data.calendar) {
    const now = new Date();
    const evs = (data.calendar.events || []).filter((e) => e.end > now && !e.allDay).sort((a, b) => a.start - b.start);
    const nx = evs[0];
    const todayN = evs.filter((e) => sameDay(e.start, now)).length;
    set("calendar", nx ? `${sameDay(nx.start, now) ? "" : `${nx.start.toLocaleDateString([], { weekday: "short" })} `}${hm(nx.start)} ${nx.title}${todayN > 1 ? ` · ${todayN} today` : ""}` : "Nothing else today");
  }
  // markets
  const q = ["^GSPC", "^DJI", "^IXIC"].map((k) => data.quotes?.[k]).filter((x) => x && !x.error);
  if (q.length) set("markets", (marketOpen() ? "Open · " : "Closed · ") + q.map((x) => `${{ "^GSPC": "S&P", "^DJI": "Dow", "^IXIC": "Nasdaq" }[x.symbol]} ${x.pct >= 0 ? "▲" : "▼"}${fmtNum(Math.abs(x.pct), 1)}%`).join(" · "), q[0].pct >= 0 ? "up" : "dn");
  // news
  const fresh = Object.values(data.news || {}).reduce((n, d) => n + (d.items || []).filter((i) => i.ts > prevVisit).length, 0);
  const top = cfg.news.categories.filter((c) => c.on).map((c) => data.news[c.id]?.items?.[0]).filter(Boolean).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
  if (top) set("news", `${fresh ? `${fresh} new · ` : ""}${top.title}`);
  // nearby
  if (nb.items && !nb.err) {
    const lbl = (NEARBY_CATS.find(([k]) => k === cfg.nearby?.cat) || [, "places"])[1].toLowerCase();
    const open = nb.items.filter((it) => isOpen(it) === true).length;
    set("nearby", `${nb.items.length} ${lbl} within ${cfg.nearby.radius} ${cfg.units === "F" ? "mi" : "km"}${open ? ` · ${open} open now` : ""}`);
  }
  // brief
  set("brief", new Date().toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }));
}

// ============================================================ Today (phone Home): one glanceable card per section, tap to open it
// ---------- Widget Home (iPhone style): pick widgets, pick a size (small / medium / large), reorder
const W_TYPES = {
  weather: { name: "Weather", icon: "cloud-sun", sizes: ["s", "m", "l"], desc: "Now, the next hours, the week" },
  teams: { name: "My Teams", icon: "trophy", sizes: ["s", "m", "l"], desc: "Live, last and next games for your favorites" },
  team: { name: "One team", icon: "star", sizes: ["s", "m", "l"], desc: "One favorite team: next game, results, news" },
  calendar: { name: "Calendar", icon: "calendar-days", sizes: ["s", "m", "l"], desc: "Today and what's next" },
  news: { name: "Top stories", icon: "newspaper", sizes: ["s", "m", "l"], desc: "Latest headlines, or one topic" },
  markets: { name: "Markets", icon: "trending-up", sizes: ["s", "m", "l"], desc: "Indexes and your watchlist" },
  nearby: { name: "Nearby", icon: "compass", sizes: ["s", "m", "l"], desc: "Restaurants and things to do around you" },
  commute: { name: "Commute", icon: "map-pin", sizes: ["s", "m"], desc: "When to leave, drive time" },
  apps: { name: "Your apps", icon: "layout-grid", sizes: ["s", "m", "l"], desc: "Shortcuts to the apps you use" },
  brief: { name: "Brief", icon: "sparkles", sizes: ["m", "l"], desc: "Your daily brief" },
  upnext: { name: "Up next", icon: "list-checks", sizes: ["m", "l"], desc: "Meetings, games, to-dos and weather in time order" },
  todos: { name: "To-dos", icon: "square-check", sizes: ["s", "m", "l"], desc: "Your to-do list and reminders" },
  jobs: { name: "Job search", icon: "briefcase", sizes: ["m", "l"], desc: "Interviews and follow-ups from Executive Search", owner: true },
  watch: { name: "Family Watch", icon: "clapperboard", sizes: ["m"], desc: "Jump to streaming at home or movies in theatres" },
};
const W_STARTER = [["upnext", "l"], ["weather", "m"], ["teams", "l"], ["calendar", "s"], ["markets", "s"], ["news", "l"], ["nearby", "m"], ["apps", "s"]];
const wid = () => Math.random().toString(36).slice(2, 8);
// ---------- To-dos & reminders
const todoList = () => (cfg.todos ||= []);
const TD_WHEN = /\b(today|tonight|tomorrow|mon|tue|wed|thu|fri|sat|sun)[a-z]*\b|\b\d{1,2}(:\d\d)?\s?(am|pm|a|p)\b|\b(at|@)\s?\d{1,2}(:\d\d)?\b|\bnoon\b|\b\d{1,2}\/\d{1,2}\b/i;
function parseTodo(text) {
  const raw = text.trim().replace(/^(please )?(remind me( to| about)?|add|todo:?|to-?do:?)\s+/i, "").replace(/\s+(to|on) my (to-?do|todo)( list)?$/i, "").trim();
  if (!TD_WHEN.test(raw)) return { text: raw.charAt(0).toUpperCase() + raw.slice(1), due: null, allDay: false };
  const p = parseQuick(raw.replace(/\btonight\b/i, "today 7pm"), sod(new Date()));
  let due = p.start;
  if (!p.allDay && due < new Date() && !/\b(today|tomorrow|mon|tue|wed|thu|fri|sat|sun)/i.test(raw)) due = plusDays(due, 1);
  return { text: (p.title || raw).charAt(0).toUpperCase() + (p.title || raw).slice(1), due: due.toISOString(), allDay: p.allDay };
}
function addTodo(text) {
  const t = parseTodo(text);
  if (!t.text) return null;
  const item = { id: wid(), text: t.text, due: t.due, allDay: t.allDay, done: false, at: Date.now() };
  todoList().unshift(item); save();
  return item;
}
const todoDue = (t) => (t.due ? (t.allDay ? calDayLabel(new Date(t.due)) : `${calDayLabel(new Date(t.due))} ${hm(new Date(t.due))}`) : "");
const todoLate = (t) => t.due && !t.done && new Date(t.due) < (t.allDay ? sod(new Date()) : new Date());
function todoRow(t) {
  return `<div class="td-row ${t.done ? "done" : ""} ${todoLate(t) ? "late" : ""}"><button class="td-chk" data-todo-done="${t.id}" aria-label="${t.done ? "Mark not done" : "Mark done"}">${t.done ? ic("check", "xs") : ""}</button><span class="td-t">${esc(t.text)}${t.due ? `<small>${ic(t.allDay ? "calendar-days" : "bell", "xs")} ${esc(todoDue(t))}</small>` : ""}</span><button class="td-x" data-todo-del="${t.id}" aria-label="Delete">${ic("x", "xs")}</button></div>`;
}
function openTodos() {
  const all = todoList(), open = all.filter((t) => !t.done), done = all.filter((t) => t.done);
  openModal(`${ic("square-check")} To-dos`, `<form class="td-add big" data-todo-add><input name="t" placeholder="Add a to-do… e.g. Pay Amex Friday" autocomplete="off" enterkeyhint="done"><button class="btn primary">Add</button></form>
    <p class="hint">Add a time or day ("at 4pm", "tomorrow", "Fri 9am") and Daily HQ will remind you. You can also tell HQ Assistant "Remind me to call Jen at 4".</p>
    <div class="td-full">${open.map(todoRow).join("") || `<div class="w-muted">Nothing to do 🎉</div>`}</div>
    ${done.length ? `<details class="td-donegrp"><summary>Done (${done.length})</summary>${done.slice(0, 30).map(todoRow).join("")}<button class="btn sm" data-todo-clear>Clear done</button></details>` : ""}`);
}
function rerenderTodos() { queueToday(); if (document.body.dataset.view === "myday") renderMyDay(); if (!$("#modal").hidden && $("#modal .td-full")) openTodos(); clearTimeout(rerenderTodos.t); rerenderTodos.t = setTimeout(() => briefSync(true), 4000); }
function checkTodos() {
  const now = Date.now();
  let changed = false;
  for (const t of todoList()) {
    if (t.done || !t.due || t.allDay || t.notified) continue;
    const d = new Date(t.due).getTime();
    if (d <= now && now - d < 6 * 3600e3) { t.notified = 1; changed = true; notify({ id: `todo-${t.id}`, title: `⏰ ${t.text}`, body: "To-do reminder", vis: { t: "todo" } }); }
    else if (now - d >= 6 * 3600e3) { t.notified = 1; changed = true; }
  }
  if (changed) { save(); queueToday(); }
}
setInterval(checkTodos, 30e3);
setTimeout(checkTodos, 4000);


// ---------- Family Watch (separate app): straight to streaming or theatres
const FW_URL = "https://dean-family-watch.netlify.app";
const fwLink = (mode) => { const m = mode === "theatres" ? "theatres" : "streaming", f = cfg.fw; return f?.k ? `${FW_URL}/#k=${encodeURIComponent(f.k)}${f.p ? `&p=${encodeURIComponent(f.p)}` : ""}&mode=${m}` : `${FW_URL}/#${m}`; };
// Connect once: paste the Family Watch invite link (or the passcode) so every Family Watch button opens already signed in
function parseFwConnect(v) {
  v = v.trim(); if (!v) return null;
  const hash = v.includes("#") ? v.slice(v.indexOf("#") + 1) : "";
  if (/(^|&)k=/.test(hash)) { const q = new URLSearchParams(hash); return { k: q.get("k") || "", p: q.get("join") || q.get("p") || "" }; }
  if (/^https?:/i.test(v)) return null;
  return { k: v, p: "" };
}
function openFwConnect(after) {
  openFwConnect.after = after || "";
  openModal(`🍿 Connect Family Watch`, `<p>Do this once and the Family Watch buttons in Daily HQ will open it already signed in — no passcode.</p>
    <ol class="fw-steps"><li>Open <b>Family Watch</b> where you're already signed in (your Home Screen app).</li><li>Tap your <b>name</b> at the top → <b>My profile &amp; connections</b> → under <b>Invite</b>, tap <b>Copy link</b>.</li><li>Paste it below. (Or type your family passcode instead.)</li></ol>
    <form class="fw-conn" data-fw-connect><input name="v" placeholder="Paste invite link or passcode" autocomplete="off" autocapitalize="off"><button class="btn primary">Connect</button></form>
    ${cfg.fw?.k ? `<button class="btn wide" data-fw-disconnect>Disconnect Family Watch</button>` : ""}`);
}

// ---------- Job search (read-only summary from Executive Search; owner only)
const EXEC_URL = "https://dean-executive-search.netlify.app";
const jobs = { d: null, err: "", at: 0, loading: false };
const jobsOn = () => !!(BETA && BETA.owner);
async function loadJobs(force = false) {
  if (!jobsOn() || jobs.loading || (!force && Date.now() - jobs.at < 5 * 60e3)) return;
  jobs.loading = true;
  try {
    const r = await fetch("/api/jobsearch", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: BETA.code, refresh: force }) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error === "not_connected" ? "Not connected yet" : d.error || "Couldn't load");
    jobs.d = d; jobs.err = ""; jobs.at = Date.now();
  } catch (e) { jobs.err = e.message || "Couldn't load"; jobs.at = Date.now(); }
  jobs.loading = false;
  queueToday(); if (document.body.dataset.view === "myday") renderMyDay();
}
const jobDay = (iso) => { const d = new Date(`${iso}T12:00`); return sameDay(d, new Date()) ? "Today" : sameDay(d, plusDays(new Date(), 1)) ? "Tomorrow" : d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }); };
function jobCardHTML(compact = false) {
  if (!jobsOn()) return "";
  loadJobs();
  const d = jobs.d;
  const head = `<div class="jb-h"><span class="jb-ic">${ic("briefcase", "xs")}</span><b>Job search</b>${d ? `<small>${d.active} active${d.interviewing ? ` · ${d.interviewing} interviewing` : ""}</small>` : ""}<a class="jb-open" href="${EXEC_URL}" target="_blank" rel="noopener">Open ${ic("external-link", "xs")}</a></div>`;
  if (!d) return `<div class="jb">${head}<div class="w-muted">${jobs.err ? esc(jobs.err) : "Loading…"}</div></div>`;
  const iv = (d.interviews || []).slice(0, compact ? 2 : 4).map((m) => `<a class="jb-row iv" href="${esc(m.meetingUrl || EXEC_URL)}" target="_blank" rel="noopener"><span class="jb-when">${esc(jobDay(m.date))}${m.time ? `<em>${esc(m.time)}</em>` : ""}</span><span class="jb-t"><b>${esc(m.company)}</b><small>${esc([m.round || "Interview", m.title].filter(Boolean).join(" · "))}</small></span></a>`).join("");
  const fu = (d.followUps || []).slice(0, compact ? 3 : 6).map((t) => `<a class="jb-row ${t.overdue ? "late" : ""}" href="${EXEC_URL}" target="_blank" rel="noopener"><span class="jb-when">${t.overdue ? "Overdue" : esc(jobDay(t.due))}</span><span class="jb-t"><b>${esc(t.label)}</b>${t.detail ? `<small>${esc(t.detail)}</small>` : ""}</span></a>`).join("");
  return `<div class="jb">${head}${iv ? `<div class="jb-sub">${(d.interviews || []).length === 1 ? "Next interview" : "Upcoming interviews"}</div>${iv}` : ""}${fu ? `<div class="jb-sub">Follow-ups${d.followUpCount > (compact ? 3 : 6) ? ` <small>(${d.followUpCount})</small>` : ""}</div>${fu}` : ""}${!iv && !fu ? `<div class="w-muted">No interviews or follow-ups this week.</div>` : ""}</div>`;
}

// ---------- Packages: paste a tracking number, tap to track with the carrier
const pkgList = () => (cfg.packages ||= []);
function carrierOf(n) {
  const x = n.replace(/\s+/g, "").toUpperCase();
  if (/^1Z[0-9A-Z]{16}$/.test(x)) return "UPS";
  if (/^TBA\d{9,}$/.test(x)) return "Amazon";
  if (/^[A-Z]{2}\d{9}CA$/.test(x) || /^\d{16}$/.test(x)) return "Canada Post";
  if (/^(94|93|92|95|82)\d{18,24}$/.test(x) || /^[A-Z]{2}\d{9}US$/.test(x)) return "USPS";
  if (/^(\d{12}|\d{15}|\d{20})$/.test(x)) return "FedEx";
  if (/^\d{10,11}$/.test(x)) return "DHL";
  if (/^\d{22}$/.test(x)) return "USPS";
  return "";
}
function trackUrl(pk) {
  const n = encodeURIComponent(pk.num.replace(/\s+/g, ""));
  return ({ UPS: `https://www.ups.com/track?tracknum=${n}`, USPS: `https://tools.usps.com/go/TrackConfirmAction?tLabels=${n}`, FedEx: `https://www.fedex.com/fedextrack/?trknbr=${n}`, DHL: `https://www.dhl.com/us-en/home/tracking.html?tracking-id=${n}`, "Canada Post": `https://www.canadapost-postescanada.ca/track-reperage/en#/search?searchFor=${n}`, Amazon: "https://www.amazon.com/gp/your-account/order-history" })[pk.carrier] || `https://www.google.com/search?q=${encodeURIComponent(`track package ${pk.num}`)}`;
}
const pkgRow = (pk) => `<div class="pk-row"><a class="pk-main" href="${esc(trackUrl(pk))}" target="_blank" rel="noopener"><span class="pk-ic">📦</span><span class="pk-t"><b>${esc(pk.label || pk.carrier || "Package")}</b><small>${esc([pk.carrier || "Carrier unknown", pk.num].join(" · "))}</small></span><span class="pk-go">Track ${ic("external-link", "xs")}</span></a><button class="td-x" data-pkg-del="${pk.id}" aria-label="Delivered — remove">${ic("check", "xs")}</button></div>`;
function packagesHTML() {
  return `<form class="pk-add" data-pkg-add><input name="num" placeholder="Tracking number" autocomplete="off" autocapitalize="characters"><input name="label" placeholder="What is it? (optional)" autocomplete="off"><button class="btn primary">Add</button></form>
    ${pkgList().map(pkgRow).join("") || `<p class="hint">Paste a UPS, FedEx, USPS, DHL, Canada Post or Amazon tracking number. Tap a package to see where it is; tap ✓ when it arrives.</p>`}`;
}
function openPackages() { openModal(`📦 Packages`, packagesHTML()); }

// ---------- Home launcher: one tap to every section, old and new
function launchItems() {
  const view = (v) => ({ act: `data-launch-view="${v}"` }), sum = (n) => (n ? `<i class="ln-n">${n}</i>` : "");
  const openT = todoList().filter((t) => !t.done).length, live = (data.sports || []).reduce((n, r) => n + (r.events || []).filter((e) => e.state === "in" && isMine(r.L, e)).length, 0);
  const items = [
    ["myday", "My Day", "list-checks", "#f59e0b", view("myday")],
    ["sports", "Sports", "trophy", "#22c27a", view("sports"), live ? `<i class="ln-n live">${live}</i>` : ""],
    ...(jobsOn() ? [["exec", "Exec Search", "briefcase", "#6366f1", { href: EXEC_URL }, jobs.d?.followUpCount ? sum(jobs.d.followUpCount) : ""]] : [["news", "News", "newspaper", "#3b82f6", view("news")]]),
    ["weather", "Weather", "cloud-sun", "#0ea5e9", view("weather"), (data.weather || []).some((w) => w.alerts?.length) ? `<i class="ln-n warn">!</i>` : ""],
    ["todos", "To-dos", "square-check", "#eab308", { act: "data-todo-open" }, sum(openT)],
    ["calendar", "Calendar", "calendar-days", "#ec4899", view("calendar")],
    ["streaming", "Watch at home", "clapperboard", "#4aa8ff", { href: fwLink("home") }],
    ["theatres", "In theatres", "ticket", "#f5b84b", { href: fwLink("theatres") }],
    ...(jobsOn() ? [["news", "News", "newspaper", "#3b82f6", view("news")]] : []),
    ["markets", "Markets", "trending-up", "#22c27a", view("markets")],
    ["nearby", "Nearby", "compass", "#14b8a6", view("nearby")],
    ["brief", "Brief", "sparkles", "#f97316", view("brief")],
    ["packages", "Packages", "package", "#a16207", { act: "data-pkg-open" }, sum(pkgList().length)],
    ...appsByGroup().map((x) => [`ag-${x.g}`, x.name.replace(" & delivery", "").replace(" & fitness", ""), x.icon, x.color, { act: `data-appgroup="${x.g}"` }]),
    ["apps", "All apps", "layout-grid", "#64748b", { act: "data-allapps" }],
  ];
  return items;
}
function launcherHTML() {
  const items = launchItems(), all = !!cfg.launchAll, n = 8;
  const tile = ([id, label, icon, color, a, badge = ""]) => a.href
    ? `<a class="ln" href="${esc(a.href)}" target="_blank" rel="noopener"><span class="ln-ic" style="--c:${color}">${ic(icon)}${badge}</span><span>${esc(label)}</span></a>`
    : `<button class="ln" ${a.act}><span class="ln-ic" style="--c:${color}">${ic(icon)}${badge}</span><span>${esc(label)}</span></button>`;
  return `<div class="launch">${items.slice(0, all ? items.length : n - 1).map(tile).join("")}${items.length > n || all ? `<button class="ln" data-launch-more><span class="ln-ic more">${ic(all ? "chevron-up" : "layout-grid")}</span><span>${all ? "Less" : "All sections"}</span></button>` : ""}</div>`;
}

// ---------- My Day tab: timeline, to-dos, job search, packages
function renderMyDay() {
  const box = $("#myday");
  if (!box) return;
  const items = upNextItems();
  const now = new Date();
  box.innerHTML = `<div class="md-h"><div><small>${esc(now.toLocaleDateString([], { weekday: "long" }))}</small><b>${esc(now.toLocaleDateString([], { month: "long", day: "numeric" }))}</b></div><button class="btn sm" data-launch-view="calendar">${ic("calendar-days", "xs")} Full calendar</button></div>
    <section class="md-card wun"><div class="md-t">${ic("list-checks", "xs")} Up next</div>${items.length ? `<div class="un-list">${items.map(upNextRow).join("")}</div>` : `<div class="w-muted">Nothing coming up.</div>`}</section>
    <section class="md-card wtd"><div class="md-t">${ic("square-check", "xs")} To-dos <button class="mini-btn" data-todo-open>All</button></div><form class="td-add" data-todo-add><input name="t" placeholder="Add a to-do… e.g. Call Jen at 4pm" autocomplete="off" enterkeyhint="done"><button aria-label="Add">${ic("plus", "xs")}</button></form>${todoList().filter((t) => !t.done).slice(0, 8).map(todoRow).join("") || `<div class="w-muted">All done ✓</div>`}</section>
    ${jobsOn() ? `<section class="md-card">${jobCardHTML(false)}</section>` : ""}
    <section class="md-card"><div class="md-t">📦 Packages</div>${packagesHTML()}</section>
    <section class="md-card md-watch"><div class="md-t">🍿 Family Watch</div><div class="md-fw"><a href="${fwLink("home")}" target="_blank" rel="noopener" class="fw-home"><span>🛋️</span><b>Streaming at home</b><small>Lists, picks, new to stream</small></a><a href="${fwLink("theatres")}" target="_blank" rel="noopener" class="fw-th"><span>🎬</span><b>In theatres</b><small>Now playing & showtimes</small></a></div></section>`;
}

// ---------- Morning brief notification (server push at a time you pick)
const briefCfg = () => (cfg.alerts.brief ||= { on: false, time: "07:00" });
async function briefSub(create) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) throw new Error("This device can't get notifications. On iPhone, add Daily HQ to your Home Screen and open it from there.");
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub && create) {
    const { publicKey } = await (await fetch("/api/brief-push")).json();
    const raw = atob(publicKey.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (publicKey.length % 4)) % 4));
    sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(raw, (c) => c.charCodeAt(0)) });
  }
  return sub;
}
function briefPrefs() {
  const c = (cfg.weather.cities || [])[0];
  return {
    time: briefCfg().time, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, name: cfg.name || "", units: cfg.units,
    city: c ? { name: c.name, lat: c.lat, lon: c.lon } : null,
    teams: cfg.sports.leagues.filter((L) => LEAGUES[L.key] && !LEAGUES[L.key].kind).flatMap((L) => (L.teams || []).map((abbr) => ({ path: LEAGUES[L.key].path, abbr }))),
    todos: todoList().filter((t) => !t.done && t.due).slice(0, 20).map((t) => ({ text: t.text, due: t.allDay ? dkey(new Date(t.due)) : t.due, allDay: t.allDay })),
  };
}
async function briefSave(create = false) {
  const sub = await briefSub(create);
  if (!sub) throw new Error("Notifications aren't set up on this device yet.");
  const r = await fetch("/api/brief-push", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "save", code: BETA?.code || "", sub: sub.toJSON(), prefs: briefPrefs() }) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || "Couldn't save");
  store.set(pkey("dhq-brief-sync"), dkey(new Date()));
}
async function briefTurnOn() {
  if ("Notification" in window && Notification.permission !== "granted") { const p = await Notification.requestPermission(); if (p !== "granted") throw new Error("Notifications are blocked for Daily HQ — allow them in your phone's Settings."); }
  await briefSave(true);
}
async function briefTurnOff() { try { const sub = await briefSub(false); if (sub) await fetch("/api/brief-push", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "off", endpoint: sub.endpoint }) }); } catch {} }
// keep the server's copy (teams, city, to-dos) fresh: once a day when the app opens, and after to-do changes
function briefSync(force = false) { if (!briefCfg().on || !BETA) return; if (!force && store.get(pkey("dhq-brief-sync")) === dkey(new Date())) return; briefSave(false).catch(() => {}); }
setTimeout(() => briefSync(), 6000);

// ---------- Up next: one timeline of what's coming (calendar, your games, to-dos, weather)
function upNextItems() {
  const now = new Date(), until = new Date(sod(plusDays(now, 1)).getTime() + 864e5); // through end of tomorrow
  const out = [];
  for (const e of data.calendar?.events || []) {
    if (e.game || e.end <= now || e.start >= until) continue;
    out.push({ t: e.allDay ? sod(e.start) : e.start, kind: "cal", allDay: e.allDay, now: !e.allDay && e.start <= now, title: e.title || "Busy", sub: placeOf(e) || "", color: e.color, ev: e });
  }
  for (const { L, events } of data.sports || []) {
    if (!LEAGUES[L.key]) continue;
    for (const e of events || []) {
      if (!e.teams || !isMine(L, e)) continue;
      const st = new Date(e.date);
      if (e.state === "in") out.push({ t: st, kind: "game", now: true, e, L });
      else if (e.state === "pre" && st < until && st > new Date(now - 3600e3)) out.push({ t: st, kind: "game", e, L });
      else if (e.state === "post" && now - st < 5 * 3600e3) out.push({ t: st, kind: "game", e, L, final: true });
    }
  }
  if (jobsOn()) for (const m of jobs.d?.interviews || []) {
    const when = new Date(`${m.date}T12:00`), tm = String(m.time || "").match(/(\d{1,2}):(\d\d)\s*([AP]M)/i);
    if (tm) when.setHours((+tm[1] % 12) + (/p/i.test(tm[3]) ? 12 : 0), +tm[2], 0, 0);
    if (when < until && when > new Date(now - 3600e3)) out.push({ t: when, kind: "iv", allDay: !tm, m });
  }
  for (const t of todoList()) {
    if (t.done || !t.due) continue;
    const d = new Date(t.due);
    if (d < until) out.push({ t: d < now ? now : d, kind: "todo", late: todoLate(t), allDay: t.allDay, td: t });
  }
  const w = (data.weather || []).find((x) => x.d?.hourly);
  if (w) {
    const hr = w.d.hourly, i0 = Math.max(0, hr.time.findIndex((x) => x >= w.d.current.time.slice(0, 13)));
    for (let k = i0; k < Math.min(hr.time.length, i0 + 14); k++) {
      const pp = hr.precipitation_probability?.[k] ?? 0;
      if (pp >= 50) { const snow = /snow/i.test(wmo(hr.weather_code[k])[1]); out.push({ t: new Date(hr.time[k]), kind: "wx", title: `${snow ? "Snow" : "Rain"} likely${k === i0 ? " now" : ""}`, sub: `${pp}% chance in ${w.c.name.split(",")[0]}`, icon: snow ? "snowflake" : "cloud-rain", now: k === i0 }); break; }
    }
  }
  const rank = (x) => (x.now || x.late ? 0 : x.allDay ? 1 : 2);
  return out.sort((a, b) => (sameDay(a.t, b.t) ? 0 : a.t - b.t) || rank(a) - rank(b) || a.t - b.t);
}
function upNextRow(x) {
  const when = x.now ? `<b class="un-now">${x.kind === "game" ? "LIVE" : "Now"}</b>` : x.late ? `<b class="un-late">Overdue</b>` : x.allDay ? `<span>${sameDay(x.t, new Date()) ? "Today" : esc(x.t.toLocaleDateString([], { weekday: "short" }))}</span>` : `<span>${sameDay(x.t, new Date()) ? "" : `<em>${esc(x.t.toLocaleDateString([], { weekday: "short" }))}</em>`}${esc(hm(x.t))}</span>`;
  if (x.kind === "game") {
    const e = x.e, a = e.teams.find((t) => t.homeAway === "away") || e.teams[0], h = e.teams.find((t) => t.homeAway === "home") || e.teams[1];
    const sc = e.state !== "pre" ? ` <b>${esc(a.score)}–${esc(h.score)}</b>` : "";
    const sub = e.state === "in" ? esc(e.detail) : x.final ? "Final" : (e.broadcasts || []).slice(0, 2).join(", ");
    const path = LEAGUES[x.L.key]?.path || "";
    return `<div class="un-row" ${e.list ? `data-evgame="${esc(e.id)}" role="button" tabindex="0"` : e.cricket || e.golf ? "" : `data-game="${esc(e.id)}" data-path="${esc(path)}" role="button" tabindex="0"`}><span class="un-when">${x.final ? "<span>Final</span>" : when}</span><span class="un-ic">${a.logo ? `<img src="${esc(a.logo)}" alt="">` : ic("trophy", "xs")}</span><span class="un-t"><b>${esc(a.abbr || a.name)} @ ${esc(h.abbr || h.name)}${sc}</b><small>${esc(sub)}</small></span></div>`;
  }
  if (x.kind === "todo") return `<div class="un-row"><span class="un-when">${when}</span><button class="un-ic td-chk" data-todo-done="${x.td.id}" aria-label="Mark done"></button><span class="un-t"><b>${esc(x.td.text)}</b><small>To-do</small></span></div>`;
  if (x.kind === "iv") return `<a class="un-row" href="${esc(x.m.meetingUrl || EXEC_URL)}" target="_blank" rel="noopener"><span class="un-when">${when}</span><span class="un-ic">${ic("briefcase", "xs")}</span><span class="un-t"><b>Interview · ${esc(x.m.company || x.m.title)}</b><small>${esc([x.m.round, x.m.title].filter(Boolean).join(" · "))}</small></span></a>`;
  if (x.kind === "wx") return `<div class="un-row" data-wgo="weather"><span class="un-when">${when}</span><span class="un-ic wx">${ic(x.icon, "xs")}</span><span class="un-t"><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span></div>`;
  return `<div class="un-row" data-un-ev="${esc(String(data.calendar.events.indexOf(x.ev)))}" role="button" tabindex="0"><span class="un-when">${when}</span><span class="un-ic dot" style="--c:${esc(x.color || "#ef4444")}"></span><span class="un-t"><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span></div>`;
}

function widgetList() {
  if (!Array.isArray(cfg.widgets)) { cfg.widgets = W_STARTER.map(([type, size]) => ({ id: wid(), type, size })); save(); }
  if (!cfg.todayV2) { // one-time: put Up next at the top and To-dos after it
    cfg.todayV2 = 1;
    if (!cfg.widgets.some((w) => w.type === "upnext")) cfg.widgets.unshift({ id: wid(), type: "upnext", size: "l" });
    if (!cfg.widgets.some((w) => w.type === "todos")) cfg.widgets.splice(Math.min(3, cfg.widgets.length), 0, { id: wid(), type: "todos", size: "m" });
    save();
  }
  if (!cfg.wjcCan && LEAGUES.wjc2027) { // World Juniors with Canada as a favourite
    cfg.wjcCan = 1;
    let L = cfg.sports.leagues.find((x) => x.key === "wjc2027");
    if (!L && jobsOn()) { L = { key: "wjc2027", teams: [], showAll: true }; cfg.sports.leagues.unshift(L); }
    if (L && !(L.teams || []).includes("CAN")) L.teams = [...(L.teams || []), "CAN"];
    save(); setTimeout(() => loadSports?.(), 50);
  }
  if (!cfg.todayV3) { cfg.todayV3 = 1; if (jobsOn() && !cfg.widgets.some((w) => w.type === "jobs")) cfg.widgets.splice(Math.min(2, cfg.widgets.length), 0, { id: wid(), type: "jobs", size: "m" }); if (!cfg.widgets.some((w) => w.type === "watch")) cfg.widgets.push({ id: wid(), type: "watch", size: "m" }); save(); }
  return cfg.widgets.filter((w) => W_TYPES[w.type] && (!W_TYPES[w.type].owner || jobsOn()));
}
let wEdit = false;
const useWidgets = () => cfg.homeStyle !== "full";
function teamGameRows(only) {
  const rows = [];
  for (const r of data.sports || []) {
    const L = r.L, meta = LEAGUES[L.key];
    if (!meta || (meta.kind && meta.kind !== "event")) continue;
    for (const ab of L.teams || []) {
      if (only && `${L.key}|${ab}` !== only) continue;
      const evs = (r.events || []).filter((e) => e.teams?.some((t) => t.abbr === ab)).sort((a, b) => new Date(a.date) - new Date(b.date));
      const live = evs.find((e) => e.state === "in");
      const nexts = evs.filter((e) => e.state === "pre").slice(0, 3);
      const last = evs.filter((e) => e.state === "post").at(-1);
      for (const e of [live, last, ...nexts].filter(Boolean)) {
        if (rows.some((x) => x.e === e)) continue;
        rows.push({ e, key: L.key, ab, live: e.state === "in", t: new Date(e.date) });
      }
    }
  }
  // live first, then recent results (last 24h), then upcoming soonest
  const rank = (x) => (x.live ? 0 : x.e.state === "post" && Date.now() - x.t < 24 * 3600e3 ? 1 : x.e.state === "pre" ? 2 : 3);
  rows.sort((a, b) => rank(a) - rank(b) || (a.e.state === "post" ? b.t - a.t : a.t - b.t));
  return rows;
}
function wGameRow(x, big) {
  const e = x.e, a = e.teams.find((t) => t.homeAway === "away") || e.teams[0], h = e.teams.find((t) => t.homeAway === "home") || e.teams[1];
  const lgOf = (t) => (teamCache[x.key] || []).find((y) => y.abbr === t?.abbr)?.logo || t?.logo;
  const logo = (t) => { const lg = lgOf(t); return lg ? `<img src="${esc(lg)}" alt="">` : big ? "" : `<span class="wg-ab">${esc(t?.abbr || "")}</span>`; };
  const fav = (t) => (cfg.sports.leagues.find((l) => l.key === x.key)?.teams || []).includes(t?.abbr) ? `<i class="wg-star">★</i>` : "";
  const evt = !!e.list, tm = (d) => (evt ? etTime(d).replace(" ET", "") : schedTime(d));
  const mid = e.state === "in" ? `<span class="wg-live">${esc(evt ? e.clock || "LIVE" : e.detail || "LIVE")}</span>` : e.state === "post" ? `<span class="wg-fin">${evt ? esc(e.teams[0].score !== "" ? e.detail : "Final") : "Final"}<small>${esc(new Date(e.date).toLocaleDateString([], { month: "numeric", day: "numeric" }))}</small></span>` : `<span class="wg-time">${esc(sameDay(new Date(e.date), new Date()) ? tm(e.date) : `${schedDay(e.date).replace(/,.*/, "")}`)}${sameDay(new Date(e.date), new Date()) ? "" : `<small>${esc(tm(e.date))}</small>`}</span>`;
  const sc = (t) => (e.state === "pre" ? "" : `<b class="wg-sc ${e.state === "post" && t?.winner ? "win" : ""}">${esc(t?.score ?? "")}</b>`);
  return `<div class="wg-row ${evt ? "wg-ev" : ""}" ${evt ? `data-evgame="${esc(e.id)}"` : `data-game="${esc(e.id)}" data-path="${esc(LEAGUES[x.key].path)}"`}>${fav(a)}${logo(a)}${big ? `<span class="wg-tn">${esc(a?.abbr || "")}</span>` : ""}${sc(a)}${mid}${sc(h)}${big ? `<span class="wg-tn r">${esc(h?.abbr || "")}</span>` : ""}${logo(h)}${fav(h)}</div>`;
}
function wInner(w) {
  const S = w.size, big = S !== "s";
  const head = (icon, title, extra = "") => `<div class="w-h">${ic(icon, "xs")}<span>${esc(title)}</span>${extra}</div>`;
  switch (w.type) {
    case "weather": {
      const list = (data.weather || []).filter((x) => !x.error);
      const wx = list.find((x) => x.c.name === w.opt) || list[0];
      if (!wx) return `<div class="w-pad">${head("cloud-sun", "Weather")}<div class="w-muted">Loading…</div></div>`;
      const cur = wx.d.current, dl = wx.d.daily, hr = wx.d.hourly;
      const [icn, desc] = wmo(cur.weather_code, cur.is_day);
      const al = wx.alerts?.[0];
      const top = `<div class="ww-top"><div><div class="ww-city">${esc(wx.c.name.split(",")[0])} ${ic("navigation", "xs")}</div><div class="ww-t">${Math.round(cur.temperature_2m)}°</div></div>${S !== "s" ? `<div class="ww-r">${icn}<b>${esc(al ? `⚠ ${al.event}` : desc)}</b><small>${al ? `${esc(desc)} · ` : ""}H:${Math.round(dl.temperature_2m_max[0])}° L:${Math.round(dl.temperature_2m_min[0])}°</small></div>` : ""}</div>`;
      const small = S === "s" ? `<div class="ww-s">${icn}<b>${esc(al ? al.event : desc)}</b>${al ? "" : `<small>H:${Math.round(dl.temperature_2m_max[0])}° L:${Math.round(dl.temperature_2m_min[0])}°</small>`}</div>` : "";
      let hours = "";
      if (S !== "s" && hr) {
        const i0 = Math.max(0, hr.time.findIndex((t) => t >= cur.time.slice(0, 13)));
        hours = `<div class="ww-hours">${[0, 1, 2, 3, 4, 5].map((k) => { const j = i0 + k; if (j >= hr.time.length) return ""; return `<span><small>${k ? fmtHour(hr.time[j]) : "Now"}</small>${wmo(k ? hr.weather_code[j] : cur.weather_code, hr.is_day?.[j] ?? 1)[0]}<b>${Math.round(k ? hr.temperature_2m[j] : cur.temperature_2m)}°</b>${(hr.precipitation_probability?.[j] ?? 0) >= 20 ? `<i>${hr.precipitation_probability[j]}%</i>` : ""}</span>`; }).join("")}</div>`;
      }
      let days = "";
      if (S === "l") {
        const lo = Math.min(...dl.temperature_2m_min.slice(0, 6)), hi = Math.max(...dl.temperature_2m_max.slice(0, 6));
        days = `<div class="ww-days">${dl.time.slice(0, 6).map((t, i) => { const a = ((dl.temperature_2m_min[i] - lo) / (hi - lo || 1)) * 100, b = ((dl.temperature_2m_max[i] - lo) / (hi - lo || 1)) * 100; return `<div><span class="n">${i ? new Date(t + "T12:00").toLocaleDateString([], { weekday: "short" }) : "Today"}</span>${wmo(dl.weather_code[i])[0]}<span class="p">${(dl.precipitation_probability_max?.[i] ?? 0) >= 20 ? `${dl.precipitation_probability_max[i]}%` : ""}</span><span class="lo">${Math.round(dl.temperature_2m_min[i])}°</span><span class="bar"><i style="left:${a}%;right:${100 - b}%"></i></span><span class="hi">${Math.round(dl.temperature_2m_max[i])}°</span></div>`; }).join("")}</div>`;
      }
      const alert = al && S === "l" && false ? `<div class="ww-alert">${ic("triangle-alert", "xs")} ${esc(al.event)}${(wx.alerts.length > 1) ? ` & ${wx.alerts.length - 1} more` : ""}</div>` : "";
      return `<div class="w-pad ww" data-wgo="weather">${top}${small}${alert}${hours}${days}</div>`;
    }
    case "teams": case "team": {
      const only = w.type === "team" ? (w.opt || hubTeams(false)[0] && `${hubTeams(false)[0].key}|${hubTeams(false)[0].ab}`) : "";
      const rows = teamGameRows(only);
      const n = S === "s" ? 2 : S === "m" ? 3 : 6;
      if (w.type === "team" && only) {
        const [k, ab] = only.split("|");
        const t = (teamCache[k] || []).find((x) => x.abbr === ab);
        const hdr = `<div class="wt-h">${t?.logo ? `<img src="${esc(t.logo)}" alt="">` : ""}<div><b>${esc(t?.name || ab)}</b><small>${esc(LEAGUES[k]?.name || "")}</small></div></div>`;
        const news = S === "l" ? `<div class="wt-news" data-wteam-news="${esc(only)}">${skeleton(2)}</div>` : "";
        return `<div class="w-pad wsport" data-wgo="team:${esc(only)}">${hdr}${rows.slice(0, S === "s" ? 1 : 2).map((x) => wGameRow(x, S !== "s")).join("") || `<div class="w-muted">No games this week</div>`}${news}</div>`;
      }
      return `<div class="w-pad wsport" data-wgo="sports"><div class="w-h light">${ic("star", "xs")}<span>My Teams</span>${ic("trophy", "xs")}</div>${rows.length ? rows.slice(0, n).map((x) => wGameRow(x, S !== "s")).join("") : `<div class="w-muted">${(data.sports || []).length ? "No games for your teams this week" : "Loading…"}</div>`}</div>`;
    }
    case "calendar": {
      const now = new Date();
      const evs = (data.calendar?.events || []).filter((e) => e.end > now).sort((a, b) => a.start - b.start);
      const chip = (e) => `<div class="wc-ev" style="--c:${esc(e.color || "#ef4444")}"><span>${esc(e.title)}</span>${S !== "s" && !e.allDay ? `<small>${esc(hm(e.start))}</small>` : ""}</div>`;
      const date = `<div class="wc-date"><b>${now.toLocaleDateString([], { weekday: "long" }).toUpperCase()}</b><span>${now.getDate()}</span></div>`;
      if (S === "s") return `<div class="w-pad wcal" data-wgo="calendar">${date}${evs.slice(0, 2).map(chip).join("") || `<div class="w-muted">No more events today</div>`}</div>`;
      if (S === "m") return `<div class="w-pad wcal wcal-m" data-wgo="calendar">${date}<div class="wc-list">${evs.filter((e) => sameDay(e.start, now) || e.start < now).slice(0, 4).map(chip).join("") || `<div class="w-muted">Nothing else today</div>`}</div></div>`;
      const days = [0, 1, 2].map((d) => { const day = addDays(d); const list = evs.filter((e) => sameDay(e.start, day) || (e.allDay && e.start <= day && e.end > day)); return `<div class="wc-day"><small>${d === 0 ? "Today" : d === 1 ? "Tomorrow" : day.toLocaleDateString([], { weekday: "long" })}</small>${list.slice(0, 4).map(chip).join("") || `<div class="w-muted">Nothing scheduled</div>`}</div>`; }).join("");
      return `<div class="w-pad wcal" data-wgo="calendar">${date}${days}</div>`;
    }
    case "news": {
      const cats = cfg.news.categories.filter((c) => c.on && (!w.opt || c.id === w.opt));
      const seen = new Set(), items = [];
      for (const c of cats) for (const i of (data.news[c.id]?.items || []).slice(0, 6)) if (!seen.has(i.link)) { seen.add(i.link); items.push(i); }
      items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      const title = w.opt ? cfg.news.categories.find((c) => c.id === w.opt)?.name || "News" : "Top stories";
      if (!items.length) return `<div class="w-pad">${head("newspaper", title)}<div class="w-muted">Loading…</div></div>`;
      if (S === "s") { const i = items[0], im = imgFor(i); return `<a class="w-pad wn-s ${im ? "has-img" : ""}" href="${esc(i.link)}" target="_blank" rel="noopener" ${im ? `style="--img:url('${esc(im)}')"` : ""}><small>${esc(i.source || title)}</small><b>${esc(i.title)}</b></a>`; }
      const n = S === "m" ? 3 : 6;
      return `<div class="w-pad wn">${`<div class="w-h" data-wgo="news">${ic("newspaper", "xs")}<span>${esc(title)}</span>${ic("chevron-right", "xs")}</div>`}${items.slice(0, n).map((i, k) => { const im = imgFor(i); return `<a class="wn-i" href="${esc(i.link)}" target="_blank" rel="noopener"><span><b>${esc(i.title)}</b><small>${favi(pubHost(i))}${esc(i.source || "")}${i.ts ? ` · ${esc(ago(i.ts))}` : ""}</small></span>${S === "l" && im ? `<img src="${esc(im)}" alt="" loading="lazy">` : ""}</a>`; }).join("")}</div>`;
    }
    case "markets": {
      const idx = ["^GSPC", "^DJI", "^IXIC"].map((k) => data.quotes?.[k]).filter((q) => q && !q.error);
      const watch = (cfg.markets.groups.find((g) => /watch/i.test(g.name))?.symbols || []).map((k) => data.quotes?.[k]).filter((q) => q && !q.error);
      const row = (q, sp) => `<div class="wm-r"><span><b>${tickerLogo(q.symbol)}${esc(FRIENDLY[q.symbol] || q.symbol)}</b>${sp ? `<small>${esc(fmtNum(q.price, q.price > 1000 ? 0 : 2))}</small>` : ""}</span>${sp && q.spark ? `<span class="wm-sp">${spark(q.spark, q.prev, q.pct >= 0)}</span>` : ""}<b class="${q.pct >= 0 ? "up" : "dn"}">${q.pct >= 0 ? "+" : "−"}${fmtNum(Math.abs(q.pct), 2)}%</b></div>`;
      if (!idx.length) return `<div class="w-pad">${head("trending-up", "Markets")}<div class="w-muted">Loading…</div></div>`;
      const st = `<span class="wm-st ${marketOpen() ? "open" : ""}">${marketOpen() ? "Open" : "Closed"}</span>`;
      if (S === "s") { const q = idx[0]; return `<div class="w-pad wm" data-wgo="markets">${head("trending-up", "Markets", st)}<div class="wm-big"><small>S&amp;P 500</small><b>${esc(fmtNum(q.price, 0))}</b><span class="${q.pct >= 0 ? "up" : "dn"}">${q.pct >= 0 ? "▲" : "▼"} ${fmtNum(Math.abs(q.pct), 2)}%</span></div>${q.spark ? `<div class="wm-spark">${spark(q.spark, q.prev, q.pct >= 0)}</div>` : ""}</div>`; }
      return `<div class="w-pad wm" data-wgo="markets">${head("trending-up", "Markets", st)}${idx.map((q) => row(q, true)).join("")}${S === "l" ? `<div class="wm-sub">Watchlist</div>${watch.slice(0, 6).map((q) => row(q, true)).join("")}` : ""}</div>`;
    }
    case "nearby": {
      const lbl = (NEARBY_CATS.find(([k]) => k === cfg.nearby?.cat) || [, "Places"])[1];
      const items = (nb.items || []).slice().sort((a, b) => (isOpen(b) === true) - (isOpen(a) === true) || a.dist - b.dist);
      const openN = (nb.items || []).filter((x) => isOpen(x) === true).length;
      const pl = (it) => `<a class="wnb-i" href="https://maps.apple.com/?daddr=${it.lat},${it.lon}&q=${encodeURIComponent(it.name)}" target="_blank" rel="noopener">${it.website ? `<span class="wnb-logo">${favi(hostName(/^https?:/.test(it.website) ? it.website : `https://${it.website}`), "", 64)}</span>` : ""}<span><b>${esc(it.name)}</b><small>${it.rating ? `★ ${it.rating.toFixed(1)} · ` : ""}${esc([it.price, it.cuisine ? it.cuisine.split(",")[0] : KIND_LABEL[it.kind] || "", fmtDist(it.dist)].filter(Boolean).join(" · "))}</small></span>${isOpen(it) === true ? `<i class="nb-open">Open</i>` : ""}</a>`;
      if (!nb.items) return `<div class="w-pad wnb">${head("compass", "Nearby")}<div class="w-muted">Finding places…</div></div>`;
      if (S === "s") return `<div class="w-pad wnb" data-wgo="nearby">${head("compass", "Nearby")}<div class="wnb-big"><b>${openN || items.length}</b><span>${esc(lbl.toLowerCase())} ${openN ? "open now" : "nearby"}</span></div>${items[0] ? `<div class="wnb-top">${esc(items[0].name)} · ${esc(fmtDist(items[0].dist))}</div>` : ""}</div>`;
      const cats = S === "l" ? `<div class="wnb-cats">${NEARBY_CATS.slice(0, 4).map(([k, l, i]) => `<span data-nbgo="${k}" data-goto="nearby" class="${cfg.nearby?.cat === k ? "on" : ""}">${ic(i, "xs")} ${l}</span>`).join("")}</div>` : "";
      return `<div class="w-pad wnb">${`<div class="w-h" data-wgo="nearby">${ic("compass", "xs")}<span>Nearby <small>${esc(lbl)} · ${esc(nbWhere()?.name || "you")}</small></span>${ic("chevron-right", "xs")}</div>`}${cats}${items.slice(0, S === "m" ? 3 : 6).map(pl).join("") || `<div class="w-muted">Nothing found nearby</div>`}</div>`;
    }
    case "commute": {
      if (!cfg.commute?.on) return `<div class="w-pad">${head("map-pin", "Commute")}<div class="w-muted">Set up your commute in Customize → General.</div></div>`;
      const row = commuteRow();
      return `<div class="w-pad wcm" data-wgo="brief">${head("map-pin", "Commute")}${row || `<div class="w-muted">No commute right now</div>`}</div>`;
    }
    case "apps": {
      const apps = w.opt ? (cfg.apps || []).filter((a) => appGroup(a) === w.opt) : cfg.apps || [];
      if (w.opt && S !== "s") { const m = appGroupMeta(w.opt); return `<div class="w-pad wapps wapps-${S}"><div class="w-h" data-appgroup="${w.opt}">${ic(m[2], "xs")}<span>${esc(m[1])}</span>${ic("chevron-right", "xs")}</div><div class="wapps-in">${apps.slice(0, S === "m" ? 4 : 8).map((a) => `<a class="wa" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}<span>${esc(a.name)}</span></a>`).join("") || `<div class="w-muted">No apps yet</div>`}</div></div>`; }
      const n = S === "s" ? 4 : S === "m" ? 8 : 12;
      if (apps.length > n) return `<div class="w-pad wapps wapps-${S}">${apps.slice(0, n - 1).map((a) => `<a class="wa" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}${S !== "s" ? `<span>${esc(a.name)}</span>` : ""}</a>`).join("")}<button class="wa wa-more" data-allapps aria-label="All ${apps.length} apps"><span class="app-ico wa-more-ico">${apps.slice(n - 1, n + 3).map((a) => `<i>${appIcon(a)}</i>`).join("")}</span>${S !== "s" ? `<span>All ${apps.length}</span>` : ""}</button></div>`;
      return `<div class="w-pad wapps wapps-${S}">${apps.slice(0, n).map((a) => `<a class="wa" href="${esc(a.url)}" target="_blank" rel="noopener">${appIcon(a)}${S !== "s" ? `<span>${esc(a.name)}</span>` : ""}</a>`).join("")}${apps.length < n ? `<button class="wa add" data-config="apps"><span class="app-ico plus">${ic("plus")}</span>${S !== "s" ? `<span>Add</span>` : ""}</button>` : ""}</div>`;
    }
    case "upnext": {
      const items = upNextItems().slice(0, S === "m" ? 4 : 8);
      return `<div class="w-pad wun">${`<div class="w-h">${ic("list-checks", "xs")}<span>Up next</span><small>${esc(new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }))}</small></div>`}${items.length ? `<div class="un-list">${items.map(upNextRow).join("")}</div>` : `<div class="w-muted">Nothing coming up — enjoy the free time.</div>`}</div>`;
    }
    case "jobs": return `<div class="w-pad wjb">${jobCardHTML(S === "m")}</div>`;
    case "watch": return `<div class="w-pad wfw"><div class="w-h">${ic("clapperboard", "xs")}<span>Family Watch</span></div><div class="md-fw"><a href="${fwLink("home")}" target="_blank" rel="noopener" class="fw-home"><span>🛋️</span><b>Streaming at home</b></a><a href="${fwLink("theatres")}" target="_blank" rel="noopener" class="fw-th"><span>🎬</span><b>In theatres</b></a></div></div>`;
    case "todos": {
      const open = todoList().filter((t) => !t.done), n = S === "s" ? 3 : S === "m" ? 5 : 10;
      const add = S !== "s" ? `<form class="td-add" data-todo-add><input name="t" placeholder="Add a to-do… e.g. Call Jen at 4pm" autocomplete="off" enterkeyhint="done"><button aria-label="Add">${ic("plus", "xs")}</button></form>` : "";
      return `<div class="w-pad wtd">${`<div class="w-h" data-todo-open>${ic("square-check", "xs")}<span>To-dos</span><small>${open.length ? `${open.length} open` : ""}</small>${ic("chevron-right", "xs")}</div>`}${add}${open.length ? open.slice(0, n).map(todoRow).join("") : `<div class="w-muted">All done ✓</div>`}${open.length > n ? `<button class="td-more" data-todo-open>+${open.length - n} more</button>` : ""}</div>`;
    }
    case "brief": {
      const src = $("#brief-body");
      return `<div class="w-pad wbrief" data-wgo="brief">${head("sparkles", "Your brief", `<small>${esc(new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }))}</small>`)}<div class="wb-body">${src ? src.innerHTML : ""}</div></div>`;
    }
  }
  return "";
}
let todayT;
function queueToday() { clearTimeout(todayT); todayT = setTimeout(renderToday, 120); }
document.body.classList.toggle("home-full", !useWidgets());
function renderToday() {
  const box = $("#today");
  if (!box) return;
  document.body.classList.toggle("home-full", !useWidgets());
  if (!useWidgets()) return;
  const ws = widgetList();
  if (ws.some((w) => w.type === "nearby") && !nb.items && !nb.loading) loadNearby();
  const ctl = (w, i) => wEdit ? `<div class="w-ctl"><button data-wdel="${w.id}" class="w-x" aria-label="Remove">${ic("x", "xs")}</button>
      <div class="w-ctl-b">${W_TYPES[w.type].sizes.map((z) => `<button data-wsize="${w.id}|${z}" class="${w.size === z ? "on" : ""}">${{ s: "S", m: "M", l: "L" }[z]}</button>`).join("")}
      <button data-wmove="${w.id}|-1" ${i ? "" : "disabled"} aria-label="Move up">${ic("chevron-up", "xs")}</button><button data-wmove="${w.id}|1" ${i < ws.length - 1 ? "" : "disabled"} aria-label="Move down">${ic("chevron-down", "xs")}</button>
      ${["weather", "team", "news", "apps"].includes(w.type) ? `<button data-wopt="${w.id}" aria-label="Choose">${ic("settings", "xs")}</button>` : ""}</div></div>` : "";
  const goOf = (w) => ({ weather: "weather", teams: "sports", calendar: "calendar", news: "news", markets: "markets", nearby: "nearby", commute: "brief", brief: "brief", apps: "apps" })[w.type] || (w.type === "team" && w.opt ? `team:${w.opt}` : w.type === "team" ? "sports" : "");
  box.innerHTML = `${wEdit ? "" : `<form class="askbar" data-askhq-form><span class="askbar-ic">${ic("sparkles", "xs")}</span><input name="q" placeholder="Ask HQ… “Where can I watch the Devils?”" autocomplete="off" enterkeyhint="send"><button type="button" class="askbar-mic" data-askhq aria-label="Open HQ Assistant">${ic("mic", "xs")}</button></form>${launcherHTML()}`}<div class="wgrid ${wEdit ? "editing" : ""}">${ws.map((w, i) => `<div class="wdg wdg-${w.size} wt-${w.type}" data-wid="${w.id}" ${goOf(w) ? `data-wgo="${esc(goOf(w))}"` : ""}>${wInner(w)}${ctl(w, i)}</div>`).join("")}</div>
    <div class="w-foot">${wEdit ? `<button class="btn" data-wadd>${ic("plus", "xs")} Add widget</button><button class="btn primary" data-wedit>Done</button>` : `<button class="btn" data-wedit>${ic("settings", "xs")} Edit Home</button><button class="btn" data-quick="refresh">${ic("refresh-cw", "xs")} Refresh</button>`}</div>`;
  // team widget headlines
  for (const el of box.querySelectorAll("[data-wteam-news]")) {
    const [k, ab] = el.dataset.wteamNews.split("|");
    loadSportsNews(k, ab).then((items) => { el.innerHTML = items.slice(0, 3).map((a) => `<a class="wn-i" href="${esc(a.link)}" target="_blank" rel="noopener"><span><b>${esc(a.title)}</b><small>${esc(ago(Date.parse(a.date)))}</small></span></a>`).join(""); }).catch(() => { el.innerHTML = ""; });
  }
}
// Widgets need their data even when the matching Home section is switched off
function widgetWants(id) {
  if (!useWidgets() || !Array.isArray(cfg.widgets)) return false;
  const map = { weather: ["weather"], sports: ["teams", "team"], calendar: ["calendar"], news: ["news"], markets: ["markets"], nearby: ["nearby"] };
  return cfg.widgets.some((w) => (map[id] || []).includes(w.type));
}
// A widget opens exactly what its menu tab opens
function openFromWidget(g) {
  if (g === "apps") return openAllApps();
  if (g.startsWith("team:")) { cfg.sports.sel = `tm:${g.slice(5)}`; cfg.sports.hubTab = "home"; save(); g = "sports"; }
  else if (g === "sports") { cfg.sports.sel = "all"; save(); }
  // a widget can live on Home even when its section is switched off — switch it on so the screen has something to show
  if (!sectionOn(g) && SECTION_META[g]) {
    const sec = cfg.sections.find((x) => x.id === g);
    if (sec) sec.on = true; else cfg.sections.push({ id: g, on: true, w: 12 });
    save(); buildShell(); refresh([g === "brief" ? "brief" : g]);
  }
  setView(g);
  if (g === "sports") renderSports();
}
function openWidgetGallery() {
  openModal(`${ic("plus")} Add a widget`, `<div class="wgal">${Object.entries(W_TYPES).map(([k, t]) => `<div class="wgal-i"><span class="wgal-ic">${ic(t.icon)}</span><span class="wgal-t"><b>${t.name}</b><small>${t.desc}</small></span><span class="wgal-s">${t.sizes.map((z) => `<button class="btn" data-wnew="${k}|${z}">${{ s: "Small", m: "Medium", l: "Large" }[z]}</button>`).join("")}</span></div>`).join("")}</div>`);
}
function openWidgetOptions(id) {
  const w = cfg.widgets.find((x) => x.id === id);
  if (!w) return;
  let opts = [];
  if (w.type === "weather") opts = (cfg.weather.cities || []).map((c) => [c.name, c.name]);
  if (w.type === "team") opts = hubTeams(false).map((t) => [`${t.key}|${t.ab}`, `${teamName(t.key, t.ab)} · ${LEAGUES[t.key].name}`]);
  if (w.type === "apps") opts = [["", "All my apps"], ...APP_GROUPS.map(([g, n]) => [g, n])];
  if (w.type === "news") opts = [["", "Top stories (all topics)"], ...cfg.news.categories.filter((c) => c.on).map((c) => [c.id, c.name])];
  openModal(`${ic(W_TYPES[w.type].icon)} ${W_TYPES[w.type].name}`, `<div class="wopt">${opts.map(([v, l]) => `<button class="btn wide ${(w.opt || "") === v ? "primary" : ""}" data-wsetopt="${id}|${esc(v)}">${esc(l)}</button>`).join("") || `<div class="empty">Nothing to choose yet.</div>`}</div>`);
}
// ============================================================ Nearby: restaurants and things to do (OpenStreetMap)
const NEARBY_CATS = [["food", "Restaurants", "utensils"], ["coffee", "Coffee & treats", "coffee"], ["bars", "Bars", "wine"], ["fun", "Entertainment", "ticket"], ["todo", "Things to do", "compass"], ["parks", "Parks & outdoors", "trees"], ["family", "Kids & family", "baby"]];
const nb = { items: null, err: "", loading: false, key: "", where: null, cuisine: "", openOnly: false, q: "", search: null, seg: "" };
const fmtDist = (m) => (cfg.units === "F" ? (m < 160 ? `${Math.round(m * 3.281)} ft` : `${(m / 1609).toFixed(m < 16090 ? 1 : 0)} mi`) : m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1)} km`);
const KIND_LABEL = { music_venue: "Music venue", events_venue: "Event venue", stadium: "Stadium", nightclub: "Club", planetarium: "Planetarium", restaurant: "Restaurant", fast_food: "Quick bite", food_court: "Food court", cafe: "Café", bakery: "Bakery", pastry: "Pastry", coffee: "Coffee", ice_cream: "Ice cream", bar: "Bar", pub: "Pub", biergarten: "Beer garden", nightclub: "Club", brewery: "Brewery", winery: "Winery", distillery: "Distillery", attraction: "Attraction", museum: "Museum", gallery: "Gallery", zoo: "Zoo", theme_park: "Theme park", aquarium: "Aquarium", viewpoint: "Viewpoint", cinema: "Movies", theatre: "Theatre", arts_centre: "Arts centre", casino: "Casino", bowling_alley: "Bowling", escape_game: "Escape room", miniature_golf: "Mini golf", ice_rink: "Ice rink", amusement_arcade: "Arcade", golf_course: "Golf", water_park: "Water park", trampoline_park: "Trampoline park", park: "Park", nature_reserve: "Nature reserve", garden: "Garden", beach: "Beach", beach_resort: "Beach", hiking: "Trail", playground: "Playground", library: "Library" };
// "Mo-Fr 11:00-22:00; Sa,Su 12:00-23:00" → open now? (null when the format isn't understood)
function openNow(spec, d = new Date()) {
  if (!spec) return null;
  if (/^24\/7$/.test(spec.trim())) return true;
  const D = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const today = d.getDay(), mins = d.getHours() * 60 + d.getMinutes();
  let result = null;
  for (const rule of spec.split(";").map((x) => x.trim()).filter(Boolean)) {
    const m = rule.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(.*)$/);
    if (!m) return null;
    const daysPart = m[1], timesPart = m[2].trim();
    let applies = true, prevDayApplies = false;
    if (daysPart) {
      const set = new Set();
      for (const seg of daysPart.split(",").filter(Boolean)) {
        const [a, b] = seg.split("-"); const ia = D.indexOf(a), ib = b ? D.indexOf(b) : ia;
        if (ia < 0 || ib < 0) return null;
        for (let i = ia; ; i = (i + 1) % 7) { set.add(i); if (i === ib) break; }
      }
      applies = set.has(today); prevDayApplies = set.has((today + 6) % 7);
    }
    if (/^off|closed$/i.test(timesPart)) { if (applies) result = false; continue; }
    const ranges = timesPart.split(",").map((x) => x.trim().match(/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})\+?$/));
    if (!ranges.length || ranges.some((x) => !x)) return null;
    for (const r of ranges) {
      const s0 = +r[1] * 60 + +r[2], e0 = +r[3] * 60 + +r[4];
      if (applies) { if (e0 > s0 ? mins >= s0 && mins < e0 : mins >= s0) { result = true; break; } else if (result !== true) result = false; }
      if (prevDayApplies && e0 <= s0 && mins < e0) { result = true; break; }
    }
  }
  return result;
}
if (cfg.nearby?.useGps && navigator.geolocation) navigator.geolocation.getCurrentPosition((p) => { nb.gps = { lat: p.coords.latitude, lon: p.coords.longitude }; if (document.body.dataset.view === "nearby") loadNearby(); }, () => {}, { timeout: 10000, maximumAge: 300000 });
const isOpen = (it) => (it.open === true || it.open === false ? it.open : openNow(it.hours));
const stars = (r) => `<span class="nb-stars" style="--r:${(r / 5) * 100}%">★★★★★</span>`;
function nbWhere() {
  if (cfg.nearby?.useGps && nb.gps) return { name: "Current location", lat: nb.gps.lat, lon: nb.gps.lon };
  const cities = cfg.weather.cities || [];
  const pick = cities.find((c) => c.name === cfg.nearby?.city) || cities[0];
  return pick ? { name: pick.name.split(",")[0], lat: pick.lat, lon: pick.lon } : null;
}
// Ask OpenStreetMap's Overpass servers straight from the phone (no shared server limits), racing several at once.
const OVP_CATS = {
  food: ['nw[amenity=restaurant][name]', 'nw[amenity=fast_food][name]'],
  coffee: ['nw[amenity=cafe][name]', 'nw[shop=bakery][name]', 'nw[amenity=ice_cream][name]'],
  bars: ['nw[amenity=bar][name]', 'nw[amenity=pub][name]', 'nw[craft=brewery][name]', 'nw[craft=winery][name]'],
  fun: ['nw[amenity=theatre][name]', 'nw[amenity=arts_centre][name]', 'nw[amenity=music_venue][name]', 'nw[amenity=nightclub][name]', 'nw[amenity=events_venue][name]', 'nw[leisure=stadium][name]'],
  todo: ['nw[tourism=attraction][name]', 'nw[tourism=museum][name]', 'nw[amenity=cinema][name]', 'nw[amenity=theatre][name]', 'nw[leisure=bowling_alley][name]', 'nw[leisure=miniature_golf][name]', 'nw[leisure=amusement_arcade][name]', 'nw[leisure=escape_game][name]'],
  parks: ['nw[leisure=park][name]', 'nw[leisure=nature_reserve][name]', 'nw[natural=beach][name]'],
  family: ['nw[leisure=playground][name]', 'nw[amenity=library][name]', 'nw[tourism=zoo][name]', 'nw[tourism=aquarium][name]', 'nw[leisure=trampoline_park][name]'],
};
const OVP_EP = ["https://overpass.private.coffee/api/interpreter", "https://overpass-api.de/api/interpreter"];
function distM(a, b, c, d) { const R = 6371000, r = (x) => (x * Math.PI) / 180, x = r(c - a), y = r(d - b); const h = Math.sin(x / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
function ovpItems(els, lat, lon) {
  const seen = new Set();
  return (els || []).map((e) => {
    const t = e.tags || {}, plat = e.lat ?? e.center?.lat, plon = e.lon ?? e.center?.lon;
    if (plat == null || !t.name) return null;
    const k = `${t.name.toLowerCase()}|${Math.round(plat * 1000)}|${Math.round(plon * 1000)}`;
    if (seen.has(k)) return null; seen.add(k);
    const street = [t["addr:housenumber"], t["addr:street"]].filter(Boolean).join(" ");
    return { id: `${e.type}/${e.id}`, name: t.name, kind: t.amenity || t.tourism || t.leisure || t.shop || t.craft || t.natural || "", cuisine: (t.cuisine || "").replace(/_/g, " ").split(";").slice(0, 3).join(", "),
      lat: plat, lon: plon, dist: Math.round(distM(lat, lon, plat, plon)), addr: [street, t["addr:city"]].filter(Boolean).join(", "), phone: t.phone || t["contact:phone"] || "", website: t.website || t["contact:website"] || "",
      hours: t.opening_hours || "", diet: Object.keys(t).filter((x) => x.startsWith("diet:") && /yes|only/.test(t[x])).map((x) => x.slice(5)), takeaway: t.takeaway === "yes", delivery: t.delivery === "yes", outdoor: t.outdoor_seating === "yes" };
  }).filter(Boolean).sort((a, b) => a.dist - b.dist).slice(0, 150);
}
// Which place provider is switched on (a key on the server)? Asked once per visit.
let nbGoogle = null, nbGeo = false;
async function nbProbe() {
  if (nbGoogle !== null) return nbGoogle;
  try { const p = await (await fetch("/api/nearby?probe=1")).json(); nbGoogle = !!p.google; nbGeo = !!p.geo; } catch { nbGoogle = false; }
  return nbGoogle;
}
async function nearbyFetch(where, cat, rM) {
  if ((await nbProbe()) || nbGeo) {
    try {
      const r = await fetch(`/api/nearby?lat=${where.lat.toFixed(4)}&lon=${where.lon.toFixed(4)}&cat=${cat}&r=${rM}`, { signal: AbortSignal.timeout(15000) });
      if (r.ok) { const d = await r.json(); if (d.provider === "google") return Object.assign(d.items || [], { google: true }); if (d.items) return Object.assign(d.items, { geo: d.provider === "geoapify" }); }
    } catch {}
  }
  const ctl = new AbortController();
  const stop = setTimeout(() => ctl.abort(), 25000);
  const q = `[out:json][timeout:10];(${OVP_CATS[cat].map((x) => `${x}(around:${rM},${where.lat.toFixed(4)},${where.lon.toFixed(4)});`).join("")});out center tags qt 300;`;
  const direct = OVP_EP.map((ep) => fetch(ep, { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "content-type": "application/x-www-form-urlencoded" }, signal: ctl.signal })
    .then(async (r) => { if (!r.ok) throw new Error(r.status); const j = await r.json(); if (!Array.isArray(j.elements)) throw new Error("bad"); return ovpItems(j.elements, where.lat, where.lon); }));
  const server = fetch(`/api/nearby?lat=${where.lat}&lon=${where.lon}&cat=${cat}&r=${rM}`, { signal: ctl.signal }).then(async (r) => { if (!r.ok) throw new Error(r.status); return (await r.json()).items || []; });
  try { return await Promise.any([...direct, server]); }
  finally { clearTimeout(stop); ctl.abort(); }
}
// Results are kept on the phone, so Nearby opens instantly and refreshes quietly in the background
const NB_STORE = "dailyhq.nearby.cache2";
const nbCache = (() => { try { return JSON.parse(localStorage.getItem(NB_STORE) || "{}"); } catch { return {}; } })();
function nbRemember(key, items) {
  nbCache[key] = { at: Date.now(), items };
  const keys = Object.keys(nbCache).sort((x, y) => nbCache[y].at - nbCache[x].at);
  for (const k of keys.slice(24)) delete nbCache[k];
  try { localStorage.setItem(NB_STORE, JSON.stringify(nbCache)); } catch {}
}
const nbInflight = {};
function nbKeyFor(cat, where) {
  const rM = Math.round((cfg.nearby.radius || 5) * (cfg.units === "F" ? 1609 : 1000));
  return { rM, key: `${cat}|${where.lat.toFixed(3)}|${where.lon.toFixed(3)}|${rM}` };
}
function nbFetchCached(cat, where, rM, key) {
  if (!nbInflight[key]) nbInflight[key] = nearbyFetch(where, cat, rM).then((items) => { if (!items.google) nbRemember(key, items); return items; }).finally(() => delete nbInflight[key]);
  return nbInflight[key];
}
async function loadNearby(force) {
  const where = nbWhere();
  cfg.nearby = { cat: "food", radius: 5, ...(cfg.nearby || {}) };
  if (!where) { nb.items = []; nb.err = "Add a city in Weather (or use your location) to see what's nearby."; return renderNearby(); }
  const cat = cfg.nearby.cat;
  const { rM, key } = nbKeyFor(cat, where);
  const g = await nbProbe();
  // Google results: reuse what's on screen for 10 minutes, never stored
  if (g && !force && nb.key === key && nb.items && !nb.err && Date.now() - (nb.at || 0) < 10 * 60e3) return renderNearby();
  const cached = g ? null : nbCache[key];
  const fresh = cached && Date.now() - cached.at < 6 * 3600e3;
  if (!force && nb.key === key && nb.items && !nb.err && (fresh || nb.refreshing)) return renderNearby();
  nb.key = key; nb.where = where; nb.err = ""; nb.cuisine = nb.key === key ? nb.cuisine : "";
  if (cached && !force) {
    // show what we had straight away
    nb.items = cached.items; nb.loading = false;
    renderNearby(); queueToday();
    if (fresh) { prefetchNearby(where); return; }
    nb.refreshing = true;
  } else { nb.items = null; nb.loading = true; renderNearby(); }
  try {
    const items = await nbFetchCached(cat, where, rM, key);
    if (nb.key !== key) return;
    nb.items = items; nb.google = !!items.google; nb.geo = !!items.geo; nb.at = Date.now();
  } catch { if (nb.key === key && !cached) { nb.items = []; nb.err = "The map service is busy right now."; } }
  nb.loading = false; nb.refreshing = false;
  renderNearby();
  queueToday();
  prefetchNearby(where);
}
// Quietly fetch the other categories one at a time, so switching tabs is instant too
let nbPrefetching = false;
async function prefetchNearby(where) {
  if (nbPrefetching || nbGoogle) return; // Google's terms don't allow fetching ahead
  if (nbPrefetching) return;
  nbPrefetching = true;
  try {
    for (const [cat] of NEARBY_CATS.filter(([k]) => nbGeo || k === "food" || k === "coffee")) {
      const { rM, key } = nbKeyFor(cat, where);
      if (nbCache[key] && Date.now() - nbCache[key].at < 6 * 3600e3) continue;
      try { await nbFetchCached(cat, where, rM, key); } catch {}
      await new Promise((r) => setTimeout(r, 1500));
    }
  } finally { nbPrefetching = false; }
}
// United MileagePlus Dining: earn miles at participating restaurants (no data feed, so it's a link)
const mpDiningURL = () => { const w = nb.where || nbWhere(); const loc = cfg.nearby?.useGps || !w?.name ? "Current Location" : w.name; return `https://dining.mileageplus.com/search?campaignCode=UAT3&location=${encodeURIComponent(loc).replace(/%20/g, "+")}`; };
const mpDiningRow = () => `<a class="mp-row" href="${esc(mpDiningURL())}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=united.com&sz=64" alt="" onerror="this.style.visibility='hidden'"><span><b>Earn United miles</b><small>MileagePlus Dining restaurants near ${esc((nb.where || nbWhere())?.name?.split(",")[0] || "you")}</small></span>${ic("external-link", "xs")}</a>`;
// Restaurants and bars get a Reserve button; venues get Tickets
const NB_BOOKABLE = new Set(["restaurant", "bar", "pub", "biergarten", "winery", "brewery", "food_court"]);
const nbCanBook = (it, cat) => cat === "food" || cat === "bars" || NB_BOOKABLE.has(it.kind);
function renderNearby() {
  const box = $("#nearby-body");
  if (!box) return;
  cfg.nearby = { cat: "food", radius: 5, ...(cfg.nearby || {}) };
  if (cfg.nearby.cat === "events") cfg.nearby.cat = "fun";
  const S = nb.search;
  const cat = S ? "" : cfg.nearby.cat;
  const where = nb.where || nbWhere();
  const cities = cfg.weather.cities || [];
  const unit = cfg.units === "F" ? "mi" : "km";
  // the search box is built once and kept, so typing never loses focus
  if (!box.querySelector("#nbSearch")) box.innerHTML = `<form class="nb-search" data-nbsearch role="search"><span class="nb-s-ic">${ic("search", "xs")}</span><input id="nbSearch" type="search" enterkeyhint="search" autocomplete="off" placeholder="Search sushi, Starbucks, bowling…" aria-label="Search nearby"><button type="button" class="nb-s-x" data-nbclear aria-label="Clear" hidden>${ic("x", "xs")}</button></form><div id="nbInner"></div>`;
  const inp = box.querySelector("#nbSearch");
  if (document.activeElement !== inp && inp.value !== (S?.q ?? nb.q)) inp.value = S?.q ?? nb.q;
  box.querySelector("[data-nbclear]").hidden = !inp.value;
  const cats = `<div class="nb-cats">${NEARBY_CATS.map(([k, l, i]) => `<button data-nbcat="${k}" class="${cat === k ? "on" : ""}">${ic(i)}<span>${l}</span></button>`).join("")}</div>`;
  const whereSel = `<div class="nb-where"><label class="sch-sel">${ic("map-pin", "xs")}<select data-nbwhere aria-label="Location"><option value="__gps" ${cfg.nearby.useGps ? "selected" : ""}>📍 My current location</option>${cities.map((c) => `<option value="${esc(c.name)}" ${!cfg.nearby.useGps && where?.name && c.name.startsWith(where.name) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label>
    <label class="sch-sel nb-rad"><select data-nbrad aria-label="Distance">${[1, 2, 5, 10, 15, 25].map((r) => `<option value="${r}" ${cfg.nearby.radius == r ? "selected" : ""}>${r} ${unit}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label></div>`;
  const gmaps = (q) => `https://www.google.com/maps/search/${encodeURIComponent(q)}/@${where?.lat},${where?.lon},13z`;
  const loadingNow = S ? S.loading : nb.loading || !nb.items;
  const errNow = S ? S.err : nb.err;
  const label = S ? `“${S.q}”` : (NEARBY_CATS.find(([k]) => k === cat) || [, "places"])[1].toLowerCase();
  let list = "";
  if (loadingNow) list = `<div class="nb-wait">${ic("compass")} ${S ? "Searching for" : "Finding"} ${esc(label)} near ${esc(where?.name || "you")}…</div>${skeleton(4)}`;
  else if (errNow) list = `<div class="nb-fail"><b>${esc(errNow)}</b><span>${S ? "Search isn't available right now." : "Couldn't reach the place listings just now."}</span><button class="btn primary" data-nbretry>${ic("refresh-cw", "xs")} Try again</button><a class="btn" href="${gmaps(S ? S.q : label)}" target="_blank" rel="noopener">${ic("map", "xs")} Open in Google Maps</a></div>`;
  else {
    let items = S ? S.items : nb.items;
    const cuisines = {};
    if (cat === "food" || cat === "coffee" || S) for (const it of items) for (const c of (it.cuisine || "").split(", ").filter(Boolean)) cuisines[c] = (cuisines[c] || 0) + 1;
    const topC = Object.entries(cuisines).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([c]) => c);
    if (nb.cuisine) items = items.filter((it) => (it.cuisine || "").split(", ").includes(nb.cuisine));
    if (nb.openOnly) items = items.filter((it) => isOpen(it) === true);
    const sortBy = cfg.nearby.sort || "near";
    const openRank = (it) => { const o = isOpen(it); return o === true ? 0 : o == null ? 1 : 2; };
    items = [...items].sort(sortBy === "az" ? (a, b) => a.name.localeCompare(b.name) : sortBy === "open" ? (a, b) => openRank(a) - openRank(b) || a.dist - b.dist : sortBy === "rating" ? (a, b) => (b.rating || 0) - (a.rating || 0) || a.dist - b.dist : (a, b) => a.dist - b.dist);
    const sortSel = `<label class="nb-sort">${ic("list-ordered", "xs")}<select data-nbsort aria-label="Sort">${[["near", "Nearest"], ["open", "Open now first"], ["az", "A–Z"], ...(items.some((it) => it.rating) ? [["rating", "Top rated"]] : [])].map(([k, l]) => `<option value="${k}" ${sortBy === k ? "selected" : ""}>${l}</option>`).join("")}</select>${ic("chevron-down", "xs")}</label>`;
    const filters = `<div class="nb-filters"><button data-nbopen class="${nb.openOnly ? "on" : ""}">${ic("clock", "xs")} Open now</button>${topC.map((c) => `<button data-nbcuisine="${esc(c)}" class="${nb.cuisine === c ? "on" : ""}">${esc(c.replace(/^./, (x) => x.toUpperCase()))}</button>`).join("")}</div>`;
    const mapsQ = (it) => encodeURIComponent(`${it.name} ${it.addr || where?.name || ""}`);
    nb.shown = items;
    const card = (it, i) => {
      const o = isOpen(it);
      const kind = KIND_LABEL[it.kind] || "";
      const meta = [it.price, it.cuisine ? it.cuisine.replace(/^./, (x) => x.toUpperCase()) : kind, fmtDist(it.dist)].filter(Boolean).join(" · ");
      const rate = it.rating ? `<span class="nb-rate"><b>${it.rating.toFixed(1)}</b>${stars(it.rating)}<small>(${it.reviews >= 1000 ? `${(it.reviews / 1000).toFixed(1)}k` : it.reviews})</small></span>` : "";
      const photo = it.photo ? `<img class="nb-photo" src="/api/nearby?photo=${encodeURIComponent(it.photo)}" alt="" loading="lazy" onerror="this.remove()">` : "";
      const tags = [o === true ? `<span class="nb-open">Open now</span>` : o === false ? `<span class="nb-closed">Closed</span>` : "", it.takeaway ? "Takeout" : "", it.delivery ? "Delivery" : "", it.outdoor ? "Outdoor seating" : "", ...(it.diet || []).slice(0, 2).map((d) => d.replace(/_/g, " ").replace(/^./, (x) => x.toUpperCase()))].filter(Boolean);
      const brand = it.website ? favi(hostName(/^https?:/.test(it.website) ? it.website : `https://${it.website}`), "nb-logo", 128) : "";
      const catIc = (NEARBY_CATS.find(([k]) => k === cat) || [, , NB_BOOKABLE.has(it.kind) ? "utensils" : "compass"])[2];
      const book = nbCanBook(it, cat) ? `<button class="nb-book" data-nbres="${i}">${ic("calendar-plus", "xs")} Reserve</button>` : "";
      const tix = !book && (cat === "fun") || ["theatre", "arts_centre", "music_venue", "events_venue", "stadium"].includes(it.kind) ? `<a class="nb-book" href="https://www.ticketmaster.com/search?q=${encodeURIComponent(it.name)}" target="_blank" rel="noopener">${ic("ticket", "xs")} Events & tickets</a>` : "";
      const sKey = esc(`${it.name} ${it.cuisine || ""} ${kind}`.toLowerCase());
      return `<div class="nb-card" data-s="${sKey}"><div class="nb-top">${photo}<span class="nb-badge"><span class="nb-cat">${ic(catIc)}</span>${brand}</span><b>${esc(it.name)}</b>${rate}<small>${esc(meta)}</small>${it.addr ? `<small class="nb-addr">${esc(it.addr)}</small>` : ""}${tags.length ? `<div class="nb-tags">${tags.map((t) => t.startsWith("<") ? t : `<span>${esc(t)}</span>`).join("")}</div>` : ""}</div>
        <div class="nb-acts">${book}${tix}<a href="https://maps.apple.com/?daddr=${it.lat},${it.lon}&q=${encodeURIComponent(it.name)}" target="_blank" rel="noopener">${ic("navigation", "xs")} Directions</a>${it.phone ? `<a href="tel:${esc(it.phone.replace(/[^\d+]/g, ""))}">${ic("phone", "xs")} Call</a>` : ""}${it.website ? `<a href="${esc(/^https?:/.test(it.website) ? it.website : `https://${it.website}`)}" target="_blank" rel="noopener">${ic("globe", "xs")} Website</a>` : ""}<a href="${esc(it.maps || `https://www.google.com/maps/search/?api=1&query=${mapsQ(it)}`)}" target="_blank" rel="noopener">${ic("star", "xs")} ${it.maps ? "Google Maps" : "Reviews"}</a></div></div>`;
    };
    const full = document.body.dataset.view === "nearby" || nb.all || S;
    const lim = full ? 60 : 5;
    const headTxt = S ? `<div class="nb-count nb-sres">${items.length} result${items.length === 1 ? "" : "s"} for <b>“${esc(S.q)}”</b> within ${cfg.nearby.radius} ${unit} <button class="link" data-nbclear>Clear</button></div>` : `<div class="nb-count">${items.length} place${items.length > 1 ? "s" : ""} within ${cfg.nearby.radius} ${unit}${nb.cuisine ? ` · ${esc(nb.cuisine)}` : ""}${nb.refreshing ? ` · <span class="nb-upd">${ic("refresh-cw", "xs")} updating</span>` : ""}</div>`;
    const head = items.length > 1 ? `<div class="nb-counthead">${headTxt}${sortSel}</div>` : headTxt;
    const none = S ? `<div class="empty">No matches for “${esc(S.q)}” within ${cfg.nearby.radius} ${unit}.</div>${nbElsewhere(S.q, where)}` : `<div class="empty">Nothing found${nb.openOnly ? " open right now" : ""}. Try a bigger distance${nb.cuisine || nb.openOnly ? " or clear the filters" : ""}.</div>`;
    list = (items.length || nb.cuisine || nb.openOnly ? filters : "") + head + (items.length ? `<div class="nb-list">${items.slice(0, lim).map(card).join("")}</div><div class="nb-nomatch" hidden>No places on this list match. Tap <b>Search</b> on the keyboard to look everywhere nearby.</div>${items.length > lim ? `<button class="btn nb-all" data-nball>See all ${Math.min(items.length, 60)} places ${ic("chevron-right", "xs")}</button>` : ""}${S ? nbElsewhere(S.q, where) : ""}` : none);
  }
  const mpRow = cat === "food" || cat === "bars" ? mpDiningRow() : "";
  const events = cat === "fun" ? `<div class="nb-evwrap"><div class="nb-h">${ic("ticket", "xs")} Upcoming events</div><div id="nbEvents">${skeleton(3)}</div></div><div class="nb-h">${ic("map-pin", "xs")} Venues near you</div>` : "";
  queueSummaries();
  queueToday();
  const sub = $("#nearby-sub"); if (sub) sub.textContent = where ? `Around ${where.name}${cfg.nearby.useGps ? " (you)" : ""}` : "";
  box.querySelector("#nbInner").innerHTML = `${whereSel}${cats}${mpRow}${events}${list}
    <p class="more-foot">${nb.google ? `<span class="g-attr">Google Maps</span> Ratings, hours and photos from Google.` : `${nbGeo ? `<a href="https://www.geoapify.com/" target="_blank" rel="noopener">Powered by Geoapify</a> · ` : ""}Places © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors. Hours may be out of date — check before you go. Reviews open in Google Maps.`}${cat === "fun" && tmKey() ? " Events from Ticketmaster." : ""}</p>`;
  nbFilterTyped();
  if (cat === "fun") fillNearbyEvents();
}
// Free map data misses some places, so every search offers the big directories too
function nbElsewhere(q, where) {
  const near = (where?.name || "").split(",")[0];
  return `<div class="nb-else"><span>Not seeing it? Some places are missing from the free map data. Try:</span><div class="ev-links">
    <a href="https://www.google.com/maps/search/${encodeURIComponent(`${q} ${near}`)}/@${where?.lat},${where?.lon},13z" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=maps.google.com&sz=64" alt="" onerror="this.style.visibility='hidden'">Google Maps</a>
    <a href="https://maps.apple.com/?q=${encodeURIComponent(q)}&sll=${where?.lat},${where?.lon}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=apple.com&sz=64" alt="" onerror="this.style.visibility='hidden'">Apple Maps</a>
    <a href="https://www.opentable.com/s?term=${encodeURIComponent(q)}&latitude=${where?.lat}&longitude=${where?.lon}&shouldUseLatLongSearch=true" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=opentable.com&sz=64" alt="" onerror="this.style.visibility='hidden'">OpenTable</a>
    <a href="https://www.yelp.com/search?find_desc=${encodeURIComponent(q)}&find_loc=${encodeURIComponent(where?.name || "")}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=yelp.com&sz=64" alt="" onerror="this.style.visibility='hidden'">Yelp</a>
  </div></div>`;
}
// While typing, narrow the list on screen straight away; pressing Search looks further
function nbFilterTyped() {
  const box = $("#nearby-body");
  const v = (box?.querySelector("#nbSearch")?.value || "").trim().toLowerCase();
  if (!box || nb.search) return;
  let shown = 0;
  for (const c of box.querySelectorAll(".nb-card")) { const ok = !v || c.dataset.s.includes(v); c.hidden = !ok; if (ok) shown++; }
  const nm = box.querySelector(".nb-nomatch"); if (nm) nm.hidden = !(v && !shown);
}
async function nbRunSearch(q) {
  q = q.trim();
  if (!q) return nbClearSearch();
  const where = nbWhere();
  if (!where) return toast("Add a city in Weather first");
  const { rM } = nbKeyFor("food", where);
  nb.search = { q, items: [], loading: true, err: "" }; nb.cuisine = ""; nb.openOnly = false;
  renderNearby();
  const mine = nb.search;
  try {
    const r = await fetch(`/api/nearby?q=${encodeURIComponent(q)}&lat=${where.lat.toFixed(4)}&lon=${where.lon.toFixed(4)}&r=${rM}`, { signal: AbortSignal.timeout(15000) });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || r.status);
    mine.items = d.items || [];
  } catch {
    // no search service: fall back to matching what's already loaded
    const v = q.toLowerCase();
    const local = (nb.items || []).filter((it) => `${it.name} ${it.cuisine || ""} ${KIND_LABEL[it.kind] || ""}`.toLowerCase().includes(v));
    if (local.length) mine.items = local; else mine.err = "Couldn't search right now.";
  }
  mine.loading = false;
  if (nb.search === mine) renderNearby();
}
function nbClearSearch() {
  nb.search = null; nb.q = "";
  const i = $("#nbSearch"); if (i) i.value = "";
  if (!nb.items) loadNearby(); else renderNearby();
}
// Reservations: OpenTable and Resy don't offer booking APIs, so open their pages for this restaurant
function openReserve(it) {
  const t = new Date(); const ds = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  const times = []; for (let h = 11; h <= 22; h++) for (const m of [0, 30]) times.push(`${String(h).padStart(2, "0")}:${m ? "30" : "00"}`);
  const r0 = cfg.nearby.res || { covers: 2, time: "19:00" };
  const site = it.website ? (/^https?:/.test(it.website) ? it.website : `https://${it.website}`) : "";
  const via = /resy\.com/.test(site) ? "Resy" : /opentable\./.test(site) ? "OpenTable" : /exploretock|tock\.com/.test(site) ? "Tock" : /sevenrooms/.test(site) ? "SevenRooms" : "";
  openModal(`${ic("calendar-plus")} Reserve · ${esc(it.name)}`, `<form class="res-form" data-resform>
    <div class="res-row"><label>Party<select name="covers">${[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => `<option ${n == r0.covers ? "selected" : ""}>${n}</option>`).join("")}</select></label>
    <label>Date<input type="date" name="date" value="${ds}" min="${ds}"></label>
    <label>Time<select name="time">${times.map((x) => `<option value="${x}" ${x === r0.time ? "selected" : ""}>${hm(`2000-01-01T${x}:00`)}</option>`).join("")}</select></label></div>
    <div class="res-opts">
      ${via ? `<a class="res-opt primary" href="${esc(site)}" target="_blank" rel="noopener"><b>Book on ${via}</b><small>This restaurant's own booking page</small></a>` : ""}
      <a class="res-opt" data-resot target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=opentable.com&sz=64" alt="" onerror="this.style.visibility='hidden'"><span><b>OpenTable</b><small>See open tables for your party and time</small></span></a>
      <a class="res-opt" data-resresy target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=resy.com&sz=64" alt="" onerror="this.style.visibility='hidden'"><span><b>Resy</b><small>Find this restaurant on Resy</small></span></a>
      <a class="res-opt" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${it.name} ${it.addr || ""}`)}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=maps.google.com&sz=64" alt="" onerror="this.style.visibility='hidden'"><span><b>Google Maps</b><small>Many places take bookings with “Reserve a table”</small></span></a>
      <a class="res-opt" href="${esc(mpDiningURL())}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=united.com&sz=64" alt="" onerror="this.style.visibility='hidden'"><span><b>MileagePlus Dining</b><small>See if it earns United miles (link your card first)</small></span></a>
      ${it.phone ? `<a class="res-opt" href="tel:${esc(it.phone.replace(/[^\d+]/g, ""))}">${ic("phone")}<span><b>Call ${esc(it.phone)}</b><small>Book by phone</small></span></a>` : ""}
      ${site && !via ? `<a class="res-opt" href="${esc(site)}" target="_blank" rel="noopener">${ic("globe")}<span><b>Website</b><small>${esc(hostName(site))}</small></span></a>` : ""}
    </div>
    <p class="more-foot">Not every restaurant is on OpenTable or Resy. If it isn't listed, call or try Google Maps.</p></form>`);
  nbResLinks(it);
  openReserve.it = it;
}
function nbResLinks(it = openReserve.it) {
  const f = $("[data-resform]"); if (!f || !it) return;
  const covers = f.covers.value, date = f.date.value, time = f.time.value;
  cfg.nearby.res = { covers: +covers, time }; save();
  const where = nb.where || nbWhere();
  f.querySelector("[data-resot]").href = `https://www.opentable.com/s?term=${encodeURIComponent(it.name)}&covers=${covers}&dateTime=${encodeURIComponent(`${date}T${time}:00`)}&latitude=${it.lat}&longitude=${it.lon}&shouldUseLatLongSearch=true`;
  f.querySelector("[data-resresy]").href = `https://www.google.com/search?q=${encodeURIComponent(`site:resy.com ${it.name} ${(where?.name || "").split(",")[0]}`)}`;
}
const tmKey = () => !!data.extras?.events && !data.extras.events.needsKey;
const EV_SEGS = [["", "All"], ["Music", "Concerts"], ["Sports", "Sports"], ["Arts & Theatre", "Theatre & comedy"], ["Family", "Family"]];
let evCache = null;
async function fillNearbyEvents() {
  const el = $("#nbEvents");
  const where = nbWhere();
  if (!el || !where) return;
  const city = (where.name || "").split(",")[0];
  const links = `<div class="ev-links">${[["Ticketmaster", `https://www.ticketmaster.com/search?q=${encodeURIComponent(city)}`, "ticketmaster.com"], ["SeatGeek", `https://seatgeek.com/search?search=${encodeURIComponent(city)}`, "seatgeek.com"], ["StubHub", `https://www.stubhub.com/find/s/?q=${encodeURIComponent(city)}`, "stubhub.com"], ["Live Nation", `https://www.livenation.com/`, "livenation.com"]].map(([n, u, d]) => `<a href="${u}" target="_blank" rel="noopener"><img src="https://www.google.com/s2/favicons?domain=${d}&sz=64" alt="">${n}</a>`).join("")}</div>`;
  try {
    const radius = Math.max(10, Math.round(cfg.nearby.radius * (cfg.units === "F" ? 1 : 0.62)) * 2);
    const ck = `${where.lat.toFixed(2)}|${where.lon.toFixed(2)}|${radius}`;
    const d = evCache?.ck === ck && Date.now() - evCache.at < 30 * 60e3 ? evCache.d : await api(`/api/extras?kind=events&lat=${where.lat}&lon=${where.lon}&radius=${radius}&days=30`);
    evCache = { ck, at: Date.now(), d };
    if (!$("#nbEvents")) return;
    if (d.needsKey) { el.innerHTML = `<div class="ev-nokey">Find concerts, games and shows near ${esc(city)}:${links}<small>Add a free Ticketmaster key and the events will list right here.</small></div>`; return; }
    const all = d.items || [];
    const items = all.filter((e) => !nb.seg || e.segment === nb.seg);
    const segs = `<div class="nb-filters">${EV_SEGS.filter(([k]) => !k || all.some((e) => e.segment === k)).map(([k, l]) => `<button data-evseg="${esc(k)}" class="${nb.seg === k ? "on" : ""}">${esc(l)}</button>`).join("")}</div>`;
    el.innerHTML = segs + (items.length ? `<div class="ev-list">${items.slice(0, 40).map((e) => `<div class="ev">${e.img ? `<img src="${esc(e.img)}" alt="" loading="lazy">` : `<span class="ev-noimg">${ic("ticket")}</span>`}<span><b>${esc(e.name)}</b><small>${esc(new Date(`${e.date}T${e.time || "12:00:00"}`).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }))}${e.time && !e.tba ? ` · ${esc(hm(`${e.date}T${e.time}`))}` : ""} · ${esc(e.venue || "")}</small>${e.genre && e.genre !== "Undefined" ? `<small class="ev-g">${esc(e.genre)}${e.price ? ` · from $${Math.round(e.price)}` : ""}</small>` : e.price ? `<small class="ev-g">from $${Math.round(e.price)}</small>` : ""}</span><a class="ev-buy" href="${esc(e.url)}" target="_blank" rel="noopener">Tickets</a></div>`).join("")}</div>` : `<div class="empty">No ${nb.seg ? esc((EV_SEGS.find(([k]) => k === nb.seg) || [, "events"])[1].toLowerCase()) : "events"} found in the next 30 days.</div>`) + `<details class="ev-more"><summary>More ticket sites</summary>${links}</details>`;
  } catch { el.innerHTML = `<div class="ev-nokey">Couldn't load events right now. Look for tickets on:${links}</div>`; }
}

// ============================================================ refresh orchestration
const loaders = { nearby: () => loadNearby(), sports: loadSports, news: loadNews, weather: loadWeather, markets: loadMarkets, calendar: loadCalendar, brief: async () => renderBrief() };

async function refresh(ids) {
  const btn = $("#refreshAll");
  btn.classList.add("spin");
  let list = ids || ["sports", "news", "weather", "markets", "calendar", "nearby"];
  if (list.includes("brief")) list = ["sports", "news", "weather", "markets", "calendar"];
  await Promise.all(
    list.map((id) => {
      if (id === "markets") return (sectionOn("markets") || cfg.ticker.on || widgetWants("markets")) ? loadMarkets() : null;
      return sectionOn(id) || widgetWants(id) || id === "nearby" ? loaders[id]() : null;
    })
  );
  btn.classList.remove("spin");
}

function schedule() {
  const due = (id, ms) => Date.now() - (data.updated[id] || 0) > ms;
  setInterval(() => {
    if (document.hidden) return;
    const todo = [];
    if (due("sports", anyLive ? 30e3 : 5 * 60e3)) todo.push("sports");
    if (due("markets", marketOpen() ? 60e3 : 10 * 60e3)) todo.push("markets");
    if (due("news", 10 * 60e3)) todo.push("news");
    if (due("weather", 10 * 60e3)) todo.push("weather");
    if ((cfg.calendars || []).length && due("calendar", 15 * 60e3)) todo.push("calendar");
    if ($("#calendar-body")) { refreshCalData(); renderCalendar(); }
    if (+cfg.alerts?.eventMins || cfg.alerts?.pregame) checkAlerts();
    if (todo.length) refresh(todo);
    tickClock();
  }, 15e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - Math.min(...Object.values(data.updated), Date.now()) > 5 * 60e3) refresh();
  });
}

function toggleFlag(obj, key, id, box, btn) {
  const next = !obj[key]?.[id];
  obj[key] = { ...(obj[key] || {}) };
  if (next) obj[key][id] = true; else delete obj[key][id];
  save();
  box.classList.toggle("collapsed", next);
  btn.setAttribute("aria-expanded", String(!next));
}

// ============================================================ main page events
document.addEventListener("click", async (e) => {
  const t = e.target;
  const evg = t.closest("[data-evgame]");
  if (evg && !wEdit && !t.closest("a")) { e.preventDefault(); openEventGame(evg.dataset.evgame); return; }
  const tdd = t.closest("[data-todo-done]");
  if (tdd) { e.preventDefault(); e.stopPropagation(); const it = todoList().find((x) => x.id === tdd.dataset.todoDone); if (it) { it.done = !it.done; it.doneAt = Date.now(); save(); rerenderTodos(); if (it.done) toast("Done ✓"); } return; }
  const tdx = t.closest("[data-todo-del]");
  if (tdx) { e.stopPropagation(); cfg.todos = todoList().filter((x) => x.id !== tdx.dataset.todoDel); save(); rerenderTodos(); return; }
  if (t.closest("[data-todo-clear]")) { cfg.todos = todoList().filter((x) => !x.done); save(); rerenderTodos(); return; }
  if (t.closest(".td-add")) return;
  if (!wEdit && t.closest("[data-todo-open]")) { openTodos(); return; }
  const uev = t.closest("[data-un-ev]");
  if (uev && !wEdit) { const ev = data.calendar?.events?.[+uev.dataset.unEv]; if (ev) showEvent(ev); return; }
  const apg = t.closest("[data-appgroup]");
  if (apg && !wEdit) { e.stopPropagation(); openAllApps(apg.dataset.appgroup); return; }
  const aqa = t.closest("[data-app-quickadd]");
  if (aqa) { const [g, name, url, icon] = aqa.dataset.appQuickadd.split("|"); cfg.apps.push({ name, url, icon, group: g }); save(); renderApps(); queueToday(); openAllApps(g); toast(`${name} added to ${appGroupMeta(g)[1]}`); return; }
  const lv = t.closest("[data-launch-view]");
  if (lv && !wEdit) { closeModal(); setView(lv.dataset.launchView); return; }
  if (t.closest("[data-launch-more]")) { cfg.launchAll = !cfg.launchAll; save(); renderToday(); return; }
  if (t.closest("[data-pkg-open]")) { openPackages(); return; }
  const pkd = t.closest("[data-pkg-del]");
  if (pkd) { cfg.packages = pkgList().filter((x) => x.id !== pkd.dataset.pkgDel); save(); if (!$("#modal").hidden && $("#modal [data-pkg-add]")) openPackages(); if (document.body.dataset.view === "myday") renderMyDay(); queueToday(); toast("Marked delivered"); return; }
  const fwa = t.closest(`a[href^="${FW_URL}"]`);
  if (fwa && !cfg.fw?.k) { e.preventDefault(); openFwConnect(fwa.href.includes("theatres") ? "theatres" : "streaming"); return; }
  if (t.closest("[data-fw-disconnect]")) { delete cfg.fw; save(); closeModal(); queueToday(); renderApps(); toast("Family Watch disconnected"); return; }
  if (t.closest("[data-fw-setup]")) { openFwConnect(); return; }
  const askb = t.closest("[data-askhq]");
  if (askb) { asToggle(true); asMic(); return; }
  if (t.closest("[data-voiceoff]")) { cfg.voiceGames = {}; save(); try { speechSynthesis.cancel(); } catch {} voiceWake(false); toast("Voice alerts off"); renderSports(); renderSettings?.(); return; }
  const gdt = t.closest("[data-gdtab], [data-gdteam], [data-gdper]");
  if (gdt && showGame.d) {
    if (gdt.dataset.gdtab) gdState.tab = gdt.dataset.gdtab;
    if (gdt.dataset.gdteam) gdState.team = +gdt.dataset.gdteam;
    if (gdt.dataset.gdper) gdState.period = gdt.dataset.gdper;
    const fg = findGame(showGame.id);
    $("#modalBody").innerHTML = (fg && fg.e.state !== "post" ? `<div class="gv-bar">${voiceBtn(fg.e, true)}<small>Calls out the start, every score and the final while Daily HQ is open</small><button class="btn gv-test" data-vtest>Test</button></div>` : "") + gameDetailHTML(showGame.d, showGame.path, showGame.id);
    return;
  }
  if (t.closest("[data-vtest]")) { say("Voice alerts are working. You'll hear every score."); return; }
  const gv = t.closest("[data-gvoice]");
  if (gv) { e.preventDefault(); e.stopPropagation(); toggleVoice(gv.dataset.gvoice); return; }
  if (t.closest("#bellPop [data-game], #bellPop [data-goto], #bellPop [data-open-url]")) $("#bellPop").hidden = true;
  const ou = t.closest("[data-open-url]");
  if (ou) { window.open(ou.dataset.openUrl, "_blank", "noopener"); return; }
  if (t.closest("[data-modal-close]") || t.id === "modal") { closeModal(); return; }
  const bev = t.closest("[data-brief-ev]");
  if (bev) { const ev = briefEvents[+bev.dataset.briefEv]; if (ev) { calUI.sel = sod(new Date()); calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1); renderCalendar(); showEvent(ev); } return; }
  if (t.closest("[data-wedit]")) { wEdit = !wEdit; renderToday(); return; }
  if (!wEdit && t.closest("[data-allapps]")) { openAllApps(); return; }
  if (t.closest(".aa-grid [data-config]")) closeModal();
  if (t.closest("[data-wadd]")) { openWidgetGallery(); return; }
  const wnew = t.closest("[data-wnew]");
  if (wnew) { const [type, size] = wnew.dataset.wnew.split("|"); widgetList(); cfg.widgets.push({ id: wid(), type, size }); save(); closeModal(); renderToday(); return; }
  const wdel = t.closest("[data-wdel]");
  if (wdel) { cfg.widgets = cfg.widgets.filter((x) => x.id !== wdel.dataset.wdel); save(); renderToday(); return; }
  const wsz = t.closest("[data-wsize]");
  if (wsz) { const [id, z] = wsz.dataset.wsize.split("|"); const w = cfg.widgets.find((x) => x.id === id); if (w) w.size = z; save(); renderToday(); return; }
  const wmv = t.closest("[data-wmove]");
  if (wmv) { const [id, d] = wmv.dataset.wmove.split("|"); const i = cfg.widgets.findIndex((x) => x.id === id), j = i + +d; if (i >= 0 && j >= 0 && j < cfg.widgets.length) { [cfg.widgets[i], cfg.widgets[j]] = [cfg.widgets[j], cfg.widgets[i]]; save(); renderToday(); } return; }
  const wop = t.closest("[data-wopt]");
  if (wop) { openWidgetOptions(wop.dataset.wopt); return; }
  const wso = t.closest("[data-wsetopt]");
  if (wso) { const [id, ...v] = wso.dataset.wsetopt.split("|"); const w = cfg.widgets.find((x) => x.id === id); if (w) w.opt = v.join("|"); save(); closeModal(); renderToday(); return; }
  const wgo = !wEdit && !t.closest("a, [data-game], [data-config], [data-nbgo]") && t.closest("[data-wgo]");
  if (wgo) {
    const g = wgo.dataset.wgo;
    openFromWidget(g); return;
  }
  if (wEdit && t.closest("#today .wdg")) return;
  const nbg = t.closest("[data-nbgo]");
  if (nbg) { cfg.nearby = { ...(cfg.nearby || {}), cat: nbg.dataset.nbgo }; save(); }
  const gto = t.closest("[data-goto]");
  if (gto) { if (gto.dataset.goto === "nearby") { setView("nearby"); return; } goToSection(gto.dataset.goto, t.closest(".tcard") ? "Home" : undefined); return; }
  if (t.closest("[data-brief-cal]")) { calUI.sel = sod(new Date()); calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1); renderCalendar(); goToSection("calendar"); return; }
  const gf = t.closest("[data-golf-full]");
  if (gf) { cfg.sports.golfFull = { [gf.dataset.golfFull]: !cfg.sports.golfFull?.[gf.dataset.golfFull] }; save(); renderSports(); return; }
  if (t.closest("[data-back-pill]")) { goBack(); return; }
  if (t.closest("[data-back-home]")) { setView("home"); return; }
  if (t.closest("[data-cal-scores]")) { closeModal(); if (matchMedia("(max-width: 680px)").matches) setView("sports"); else $("#sec-sports")?.scrollIntoView({ behavior: "smooth" }); return; }
  const cd = t.closest("[data-cal-day]");
  if (cd) {
    const [y, m, d] = cd.dataset.calDay.split("-").map(Number);
    calUI.sel = new Date(y, m - 1, d);
    if (calUI.month && calUI.sel.getMonth() !== calUI.month.getMonth()) calUI.month = new Date(y, m - 1, 1);
    renderCalendar(); return;
  }
  const cn = t.closest("[data-cal-nav]");
  if (cn) {
    const k = +cn.dataset.calNav;
    if (calMonthView()) { calUI.month = new Date(calUI.month.getFullYear(), calUI.month.getMonth() + k, 1); const td = sod(new Date()); calUI.sel = calUI.month.getMonth() === td.getMonth() && calUI.month.getFullYear() === td.getFullYear() ? td : calUI.month; }
    else { calUI.sel = plusDays(calUI.sel, 7 * k); calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1); }
    renderCalendar(); return;
  }
  if (t.closest("[data-cal-today]")) { calUI.sel = sod(new Date()); calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1); renderCalendar(); return; }
  if (t.closest("[data-cal-view]")) { store.set(pkey("dhq-cal-view"), calMonthView() ? "week" : "month"); calUI.month = new Date(calUI.sel.getFullYear(), calUI.sel.getMonth(), 1); renderCalendar(); return; }
  const cf = t.closest("[data-cal-filter]");
  if (cf) { const n = cf.dataset.calFilter, h = new Set(cfg.calHidden || []); h.has(n) ? h.delete(n) : h.add(n); cfg.calHidden = [...h]; save(); refreshCalData(); renderCalendar(); renderBrief(); return; }
  const cadd = t.closest("[data-cal-add]");
  if (cadd) { const v = cadd.dataset.calAdd; if (v) { const [y, m, d] = v.split("-").map(Number); calUI.sel = new Date(y, m - 1, d); } eventForm(); return; }
  const ce = t.closest("[data-cal-ev]");
  if (ce) { const ev = calUI.list[+ce.dataset.calEv]; if (ev) showEvent(ev); return; }
  const ee = t.closest("[data-ev-edit]");
  if (ee) { const ev = (cfg.events || []).find((x) => x.id === ee.dataset.evEdit); if (ev) eventForm(ev); return; }
  const ed = t.closest("[data-ev-del]");
  if (ed) {
    const ev = (cfg.events || []).find((x) => x.id === ed.dataset.evDel);
    askConfirm({ title: `Delete "${ev?.title || "this event"}"?`, body: "It will be removed from Daily HQ on all your synced devices. Copies you added to Outlook, Google or iPhone aren't affected." }).then((ok) => {
      if (!ok) return;
      cfg.events = (cfg.events || []).filter((x) => x.id !== ed.dataset.evDel);
      save(); closeModal(); refreshCalData(); renderCalendar(); renderBrief();
      undoToast("Event deleted", () => { cfg.events = [...(cfg.events || []), ev]; save(); refreshCalData(); renderCalendar(); renderBrief(); });
    });
    return;
  }
  const wa = t.closest("[data-w]");
  if (wa) { welcomeAction(wa); return; }
  const sv = t.closest("[data-save]");
  if (sv) {
    const link = sv.dataset.save;
    const i = (cfg.saved || []).findIndex((x) => x.link === link);
    if (i >= 0) {
      const [gone] = cfg.saved.splice(i, 1);
      undoToast("Removed from Saved", () => { cfg.saved.splice(Math.min(i, cfg.saved.length), 0, gone); save(); renderNews(); });
    } else {
      const item = [...Object.values(data.news).filter(Boolean).flatMap((d) => d.items), ...Object.values(data.reSub).flatMap((d) => d.items || [])].find((x) => x.link === link);
      if (item) cfg.saved.unshift({ title: item.title, link: item.link, source: item.source, site: item.site, ts: item.ts, img: imgFor(item), desc: (item.desc || "").slice(0, 160), feed: item.feed });
      cfg.saved = cfg.saved.slice(0, 100);
      toast("Saved for later");
    }
    save(); renderNews(); return;
  }
  const eva = t.closest("[data-ev-add]");
  if (eva) { const k = eva.dataset.evAdd; if (!cfg.sports.leagues.some((x) => x.key === k)) cfg.sports.leagues.unshift({ key: k, teams: [...(TOURNAMENTS[k]?.favs || [])], showAll: true }); save(); toast(`${LEAGUES[k].name} added — pick countries in Customize → Sports`); loadSports(); return; }
  const evh = t.closest("[data-ev-hide]");
  if (evh) { cfg.sports.hideEvents = [...(cfg.sports.hideEvents || []), evh.dataset.evHide]; save(); renderSports(); return; }
  const stb = t.closest("[data-standings]");
  if (stb) { showStandings(stb.dataset.standings); return; }
  const gm = t.closest("[data-game]");
  if (gm && !t.closest("a")) { showGame(gm.dataset.path, gm.dataset.game); return; }
  const pf = t.closest("[data-profile]");
  if (pf) { switchProfile(pf.dataset.profile); return; }
  const pd = t.closest("[data-profile-del]");
  if (pd) {
    const name = listProfiles().find((p) => p.id === pd.dataset.profileDel)?.name || "this person";
    askConfirm({ title: `Remove ${name} from Daily HQ?`, body: `All of ${esc(name)}'s teams, cities, news, calendars and saved items on this device will be erased. <b>This can't be undone</b> unless they have a sync code.`, ok: "Remove" })
      .then((ok) => { if (ok) { removeProfile(pd.dataset.profileDel); renderMore(); toast("Removed"); } });
    return;
  }
  if (t.closest("[data-pop-close]")) { $("#bellPop").hidden = true; $("#appsPop").hidden = true; return; }
  if (t.closest("#bellBtn")) { toggleBell(); return; }
  if (!t.closest("#bellPop")) $("#bellPop").hidden = true;
  if (t.closest("#appsBtn")) { toggleAppsPop(); return; }
  if (!t.closest("#appsPop")) $("#appsPop").hidden = true;
  const vl = t.closest("[data-view-link]");
  if (vl && matchMedia("(max-width: 680px)").matches) { e.preventDefault(); setView(vl.dataset.viewLink); return; }
  const mv2 = t.closest("[data-more-view]");
  if (mv2) { hideBackPill(); setView(mv2.dataset.moreView); $$("#tabbar button").forEach((b) => b.classList.toggle("on", b.dataset.view === "more")); return; }
  const tabBtn = t.closest("#tabbar [data-view]");
  if (tabBtn) { hideBackPill(); setView(tabBtn.dataset.view); return; }
  const stg = t.closest("[data-sec-toggle]");
  if (stg) { toggleFlag(cfg, "collapsed", stg.dataset.secToggle, stg.closest(".card"), stg); return; }
  const ut = t.closest("[data-up-toggle]");
  if (ut) { cfg.sports.upCollapsed = !cfg.sports.upCollapsed; save(); ut.closest(".upnext").classList.toggle("collapsed", cfg.sports.upCollapsed); ut.setAttribute("aria-expanded", String(!cfg.sports.upCollapsed)); return; }
  const gt = t.closest("[data-grp-toggle]");
  if (gt) { toggleFlag(cfg.markets, "collapsed", gt.dataset.grpToggle, gt.closest(".mk-group"), gt); return; }
  const ca = t.closest("[data-collapse-all]");
  if (ca) {
    const close = ca.dataset.collapseAll === "1";
    cfg.collapsed = close ? Object.fromEntries(cfg.sections.map((x) => [x.id, true])) : {};
    save();
    $$(".grid > .card").forEach((c) => { c.classList.toggle("collapsed", close); c.querySelector("[data-sec-toggle]")?.setAttribute("aria-expanded", String(!close)); });
    return;
  }
  const lt = t.closest("[data-league-toggle]");
  if (lt) {
    const k = lt.dataset.leagueToggle;
    cfg.sports.collapsed = { ...(cfg.sports.collapsed || {}), [k]: !cfg.sports.collapsed?.[k] };
    if (!cfg.sports.collapsed[k]) delete cfg.sports.collapsed[k];
    save();
    const box = lt.closest(".league");
    box.classList.toggle("collapsed", !!cfg.sports.collapsed[k]);
    lt.setAttribute("aria-expanded", String(!cfg.sports.collapsed[k]));
    return;
  }
  const rc = t.closest("[data-re-country]");
  if (rc) { const v = reCur(); v.country = rc.dataset.reCountry; rePicker = false; delete data.news.realestate; renderNews(); loadRE().then(renderNews); return; }
  const ra = t.closest("[data-re-area]");
  if (ra) { const v = reCur(); v.area[v.country] = ra.dataset.reArea; renderNews(); loadRESub(); return; }
  if (t.closest("[data-re-add]")) { rePicker = !rePicker; renderNews(); if (rePicker) setTimeout(() => $("#reNewArea")?.focus(), 0); return; }
  const rpick = t.closest("[data-re-pick]") || (t.closest("[data-re-addtyped]") && { dataset: { rePick: ($("#reNewArea")?.value || "").trim() } });
  if (rpick) {
    const a = rpick.dataset.rePick; if (!a) { toast("Type an area first"); return; }
    const v = reCur(), d = reDefaults();
    if (!d.areas[v.country].includes(a)) d.areas[v.country].push(a);
    v.area[v.country] = a; rePicker = false; save(); renderNews(); loadRESub(); return;
  }
  const rrm = t.closest("[data-re-remove]");
  if (rrm) {
    const a = rrm.dataset.reRemove, v = reCur(), d = reDefaults();
    const before = JSON.stringify(cfg.realestate || {}), c0 = v.country;
    undoToast(`Removed ${a}`, () => { cfg.realestate = JSON.parse(before); save(); renderNews(); renderMarkets(true); });
    d.areas[c0] = d.areas[c0].filter((x) => x !== a);
    if (v.area[v.country] === a) v.area[v.country] = "";
    if (d.area[v.country] === a) d.area[v.country] = "";
    save(); renderNews(); return;
  }
  if (t.closest("[data-re-default]")) { const v = reCur(), d = reDefaults(); d.country = v.country; d.area = { ...d.area, [v.country]: v.area[v.country] || "" }; save(); renderNews(); toast(`Real Estate will open on ${v.area[v.country] || RE_MARKETS[v.country].label + " overview"}`); return; }
  if (t.closest("[data-goto-calc]")) { reOpen.add("planner"); renderNews(); return; }
  const mc = t.closest("[data-mort-country]");
  if (mc) {
    const m = mortgageDefaults(), k = mc.dataset.mortCountry;
    if (m.country !== k) { m.country = k; m.rate = ""; m.years = k === "CA" ? 25 : 30; if (k === "US" && m.freq === "accel") m.freq = "monthly"; save(); }
    const inRE = !!mc.closest(".re");
    if (inRE) { const v = reCur(); if (v.country !== k) { v.country = k; delete data.news.realestate; renderNews(); loadRE().then(renderNews); } else renderNews(); }
    renderMarkets(true); if (!inRE) renderNews();
    return;
  }
  const srm = t.closest("[data-sched-rm]");
  if (srm) { const [k, ab] = srm.dataset.schedRm.split("|"); const L = cfg.sports.leagues.find((x) => x.key === k); setSchedTeams(k, schedTeams(L).filter((x) => x !== ab)); renderSports(); return; }
  const spk = t.closest("[data-sched-pick]");
  if (spk) { openSchedPicker(spk.dataset.schedPick); return; }
  if (t.closest("[data-sched-done]")) { closeModal(); return; }
  const srs = t.closest("[data-sched-reset]");
  if (srs) { const k = srs.dataset.schedReset; cfg.sports.schedTeams = { ...(cfg.sports.schedTeams || {}) }; delete cfg.sports.schedTeams[k]; save(); closeModal(); renderSports(); return; }
  const lbv = t.closest("[data-lbview]");
  if (lbv) { const [k, v] = lbv.dataset.lbview.split("|"); cfg.sports.lbView = { ...(cfg.sports.lbView || {}), [k]: v }; save(); renderSports(); return; }
  const lbc = t.closest("[data-lbcat]");
  if (lbc) { const [k, v] = lbc.dataset.lbcat.split("|"); cfg.sports.lbCat = { ...(cfg.sports.lbCat || {}), [k]: v }; save(); renderSports(); return; }
  const spv = t.closest("[data-spview]");
  if (spv) { cfg.sports.view = spv.dataset.spview; save(); renderSports(); return; }
  const opt = t.closest("[data-open-team]");
  if (opt) { setSportsSel(`tm:${opt.dataset.openTeam}`, { hubTab: "home" }); return; }
  const ops = t.closest("[data-open-settings]");
  if (ops) { openSettings(ops.dataset.openSettings); return; }
  const lgp = t.closest("[data-lgpage]");
  if (lgp) { const [k, tb] = lgp.dataset.lgpage.split("|"); setSportsSel(`lg:${k}`, { lgTab: tb }); return; }
  if (t.closest("[data-lgback]")) { setSportsSel("all"); return; }
  const spr = t.closest("[data-sprail]");
  if (spr) { setSportsSel(spr.dataset.sprail); return; }
  const lgt = t.closest("[data-lgtab]");
  if (lgt) { cfg.sports.lgTab = lgt.dataset.lgtab; save(); renderSports(); return; }
  const nv = t.closest("[data-newsview]");
  if (nv) { cfg.sports.view = nv.dataset.newsview; save(); renderSports(); return; }
  const flg = t.closest("[data-favlg]");
  if (flg) { cfg.sports.newsLeague = flg.dataset.favlg; save(); renderSports(); return; }
  const nbc = t.closest("[data-nbcat]");
  if (nbc) { cfg.nearby = { ...(cfg.nearby || {}), cat: nbc.dataset.nbcat }; save(); nb.search = null; nb.q = ""; const si = $("#nbSearch"); if (si) si.value = ""; loadNearby(); return; }
  if (t.closest("[data-nbclear]")) { nbClearSearch(); return; }
  const nbr = t.closest("[data-nbres]");
  if (nbr) { const it = nb.shown?.[+nbr.dataset.nbres]; if (it) openReserve(it); return; }
  const evs = t.closest("[data-evseg]");
  if (evs) { nb.seg = evs.dataset.evseg; fillNearbyEvents(); return; }
  const nbcu = t.closest("[data-nbcuisine]");
  if (nbcu) { nb.cuisine = nb.cuisine === nbcu.dataset.nbcuisine ? "" : nbcu.dataset.nbcuisine; renderNearby(); return; }
  if (t.closest("[data-nbretry]")) { if (nb.search) nbRunSearch(nb.search.q); else loadNearby(true); return; }
  if (t.closest("[data-nball]")) { if (matchMedia("(max-width: 680px)").matches) goToSection("nearby", "Home"); else { nb.all = true; renderNearby(); } return; }
  if (t.closest("[data-nbopen]")) { nb.openOnly = !nb.openOnly; renderNearby(); return; }
  const nmode = t.closest("[data-newsmode]");
  if (nmode) { cfg.sports.newsMode = nmode.dataset.newsmode; save(); renderSports(); return; }
  const lgd = t.closest("[data-lgday]");
  if (lgd) { cfg.sports.lgDay = lgd.dataset.lgday; save(); renderSports(); return; }
  const smain = t.closest("[data-spmain]");
  if (smain) { if (smain.dataset.spmain === "leagues" && cfg.sports.main === "leagues") cfg.sports.lgPage = ""; cfg.sports.main = smain.dataset.spmain; save(); renderSports(); $("#sec-sports")?.scrollIntoView({ block: "start" }); return; }
  const hlg = t.closest("[data-hub-league]");
  if (hlg) {
    setSportsSel(`lg:${hlg.dataset.hubLeague}`, { lgTab: "scores" });
    return;
  }
  const hstep = t.closest("[data-hub-step]");
  if (hstep) {
    const list = hubTeams(); if (!list.length) return;
    const cur = hubCurrent(); const i = cur ? list.findIndex((x) => x.key === cur.key && x.ab === cur.ab) : -1;
    const n = list[(i + +hstep.dataset.hubStep + list.length) % list.length];
    cfg.sports.hub = `${n.key}|${n.ab}`; save(); renderSports(); return;
  }
  const htab = t.closest("[data-hub-tab]");
  if (htab) { cfg.sports.hubTab = htab.dataset.hubTab; save(); renderSports(); return; }
  const nmore = t.closest("[data-news-more]");
  if (nmore) { const k = nmore.dataset.newsMore; cfg.sports.newsFull = { ...(cfg.sports.newsFull || {}), [k]: !cfg.sports.newsFull?.[k] }; save(); renderSports(); return; }
  const spast = t.closest("[data-sched-past]");
  if (spast) { const k = spast.dataset.schedPast; cfg.sports.schedPast = { ...(cfg.sports.schedPast || {}), [k]: !cfg.sports.schedPast?.[k] }; save(); renderSports(); return; }
  const smore = t.closest("[data-sched-more]");
  if (smore) { const k = smore.dataset.schedMore; cfg.sports.schedFull = { ...(cfg.sports.schedFull || {}), [k]: !cfg.sports.schedFull?.[k] }; save(); renderSports(); return; }
  const sp = t.closest("[data-spmode]");
  if (sp) { cfg.sports.mode = sp.dataset.spmode; save(); renderSports(); return; }
  const nlb = t.closest("[data-nl]");
  if (nlb) { cfg.news.sportsLeague = nlb.dataset.nl; cfg.news.sportsTeam = ""; newsLimit.sports = 0; save(); renderNews(); return; }
  const nlt = t.closest("[data-nlteam]");
  if (nlt) { cfg.news.sportsTeam = nlt.dataset.nlteam; newsLimit.sports = 0; save(); renderNews(); return; }
  const src = t.closest("[data-src]");
  if (src) { newsSource[activeNews] = src.dataset.src; newsLimit[activeNews] = 0; renderNews(); return; }
  const mv = t.closest("[data-mkview]");
  if (mv) { cfg.markets.view = mv.dataset.mkview; save(); renderMarkets(); renderMore(); return; }
  const mt = t.closest("[data-mktab]");
  if (mt) { cfg.markets.tab = mt.dataset.mktab; save(); if (mt.dataset.mktab.startsWith("re:")) loadRates().then(() => renderMarkets(true)); renderMarkets(true); mt.parentNode && $(`[data-mktab="${CSS.escape(cfg.markets.tab)}"]`)?.scrollIntoView({ block: "nearest", inline: "center" }); return; }
  const mra = t.closest("[data-mk-rearea]");
  if (mra) { const [c, a] = mra.dataset.mkRearea.split("|"); marketREArea[c] = a; renderMarkets(true); return; }
  const mrn = t.closest("[data-mk-renews]");
  if (mrn) {
    const c = mrn.dataset.mkRenews, rc = cfg.news.categories.find((x) => x.id === "realestate");
    if (rc) { rc.on = true; reCur().country = c; activeNews = "realestate"; save(); loadCategory(rc).then(renderNews); renderNews(); if (matchMedia("(max-width: 680px)").matches) setView("news"); else $("#sec-news")?.scrollIntoView({ behavior: "smooth" }); }
    return;
  }
  const qk = t.closest("[data-quick]");
  if (qk) {
    const k = qk.dataset.quick, v = qk.dataset.v;
    if (k === "refresh") { refresh(); toast("Refreshing…"); return; }
    if (k === "feedback") { closeSettings?.(); openFeedback(); return; }
    if (k === "installtip") { closeSettings?.(); maybeInstallTip(true); return; }
    if (k === "notif") {
      try { const r = await Notification.requestPermission(); toast(r === "granted" ? "Alerts will also show on this device" : "Notifications weren't allowed"); setUnread(unreadCount()); } catch { toast("Notifications aren't available here"); }
      renderBellPop(); return;
    }
    if (k === "flight") {
      const f = ($("#flightNo").value || "").toUpperCase().replace(/\s+/g, "");
      if (!/^[A-Z0-9]{2,3}\d{1,4}$/.test(f)) { toast("Enter a flight like UA1234"); return; }
      window.open(`https://www.flightaware.com/live/flight/${f}`, "_blank", "noopener");
      return;
    }
    if (k === "addprofile") { const n = $("#newProfile").value.trim(); if (!n) { toast("Type a name first"); return; } addProfile(n); return; }
    if (k === "mkview") { cfg.markets.view = v; save(); renderMarkets(); }
    else { cfg[k] = v; save(); applyTheme(); if (k === "units") { data.weather = []; refresh(["weather"]); } }
    renderMore();
    return;
  }
  if (t.closest("a")) return;
  const cfgBtn = t.closest("[data-config]");
  if (cfgBtn) { openSettings(cfgBtn.dataset.config === "general" ? "general" : cfgBtn.dataset.config); return; }
  const rl = t.closest("[data-reload]");
  if (rl) { refresh([rl.dataset.reload]); return; }
  const nt = t.closest("[data-news]");
  if (nt) { activeNews = nt.dataset.news; renderNews(); return; }
  if (t.closest("[data-more]")) { newsLimit[activeNews] = (newsLimit[activeNews] || cfg.news.perCategory) + 24; renderNews(); return; }
  const wxd = t.closest("[data-wxday]");
  if (wxd) { const i = +wxd.dataset.wxday; wxDetail.day = wxDetail.day === i ? -1 : i; drawWxDetail(); return; }
  if (t.closest("[data-wxradar]")) { const b = $("#wxRadar"); if (b) b.innerHTML = radarHTML(wxDetail.c); return; }
  const wx = t.closest("[data-wx]");
  if (wx && !t.closest("a")) { openWxDetail(+wx.dataset.wx); return; }
});
function updateMortgageOut() {
  const m = mortgageDefaults(), c = calcMortgage(m);
  $$("[data-mort-box]").forEach((box) => {
    box.querySelector("[data-mort-out]").innerHTML = mortgageOutHTML(m, c);
    const h = box.querySelector('[data-mort-hint="down"]'); if (h) h.textContent = `$${fmtNum(c.down, 0)}`;
    box.querySelectorAll("[data-mort]").forEach((inp) => { if (inp !== document.activeElement && inp.type !== "checkbox" && inp.value !== String(m[inp.dataset.mort])) inp.value = m[inp.dataset.mort]; });
  });
}
document.addEventListener("toggle", (e) => {
  const k = e.target.dataset?.reDet; if (!k) return;
  if (e.target.open) reOpen.add(k); else reOpen.delete(k);
}, true);
document.addEventListener("focusout", (e) => {
  if (e.target.closest?.("[data-mort-box]") && renderMarkets.pending) setTimeout(() => { if (!document.activeElement?.closest?.("[data-mort-box]")) { renderMarkets.pending = false; renderMarkets(); } }, 50);
});
document.addEventListener("toggle", (e) => {
  const d = e.target;
  if (d.dataset?.alCat) { cfg.alertsOpen = { ...(cfg.alertsOpen || {}), [d.dataset.alCat]: d.open }; save(); return; }
  if (!d.dataset?.moreGrp) return;
  cfg.moreClosed = { ...(cfg.moreClosed || {}) };
  if (d.open) delete cfg.moreClosed[d.dataset.moreGrp]; else cfg.moreClosed[d.dataset.moreGrp] = true;
  save();
}, true);
document.addEventListener("submit", (e) => {
  const fwc = e.target.closest("[data-fw-connect]");
  if (fwc) { e.preventDefault(); const r = parseFwConnect(fwc.v.value); if (!r?.k) { toast("That doesn't look like a Family Watch link — use Copy link on your profile"); return; } cfg.fw = r; save(); closeModal(); queueToday(); renderApps(); if (document.body.dataset.view === "myday") renderMyDay(); toast("Family Watch connected ✓"); if (openFwConnect.after) window.open(fwLink(openFwConnect.after), "_blank", "noopener"); return; }
  const pka = e.target.closest("[data-pkg-add]");
  if (pka) { e.preventDefault(); const num = pka.num.value.trim(); if (!num) return; pkgList().unshift({ id: wid(), num, label: pka.label.value.trim(), carrier: carrierOf(num), at: Date.now() }); save(); if (!$("#modal").hidden && $("#modal [data-pkg-add]")) openPackages(); if (document.body.dataset.view === "myday") renderMyDay(); queueToday(); toast("Package added"); return; }
  const tda = e.target.closest("[data-todo-add]");
  if (tda) { e.preventDefault(); const v = tda.t.value.trim(); if (!v) return; const it = addTodo(v); tda.t.value = ""; if (it) { rerenderTodos(); toast(it.due ? `Added — I'll remind you ${todoDue(it)}` : "Added to your to-dos"); } return; }
  const ask = e.target.closest("[data-askhq-form]");
  if (ask) { e.preventDefault(); const v = ask.q.value.trim(); ask.q.value = ""; ask.q.blur(); asToggle(true); if (v) asAsk(v); return; }
  const ns = e.target.closest("[data-nbsearch]");
  if (ns) { e.preventDefault(); const i = ns.querySelector("input"); i.blur(); nbRunSearch(i.value); return; }
  const q = e.target.closest("[data-cal-quick]");
  if (q) {
    e.preventDefault();
    const text = q.q.value.trim();
    if (!text) return eventForm();
    const p = parseQuick(text, calUI.sel);
    const ev = { id: `l${Date.now().toString(36)}`, title: p.title, start: p.start.toISOString(), end: p.end.toISOString(), allDay: p.allDay, location: "", notes: "" };
    addLocalEvent(ev);
    showEvent(ev, true);
    return;
  }
  const f = e.target.closest("[data-ev-form]");
  if (f) { e.preventDefault(); saveEventForm(f); }
});
document.addEventListener("change", (e) => {
  if (e.target.name === "allDay" && e.target.closest("[data-ev-form]")) {
    const form = e.target.closest("form"), ad = e.target.checked;
    for (const n of ["start", "end"]) {
      const inp = form[n], v = inp.value;
      inp.type = ad ? "date" : "datetime-local";
      inp.value = ad ? v.slice(0, 10) : v ? `${v.slice(0, 10)}T${n === "start" ? "09:00" : "10:00"}` : "";
    }
    return;
  }
  const f = e.target.dataset?.mort; if (!f) return;
  const m = mortgageDefaults();
  m[f] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  save();
  if (f === "freq" || f === "years" || f === "ontario") updateMortgageOut();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "aaFilter") { const v = e.target.value.trim().toLowerCase(); let n = 0; for (const a of document.querySelectorAll(".aa-grid [data-aa]")) { a.hidden = !!v && !a.dataset.aa.includes(v); if (!a.hidden) n++; } $(".aa-none").hidden = !v || n > 0; }
  if (e.target.id === "nbSearch") { nb.q = e.target.value; const x = e.target.form?.querySelector("[data-nbclear]"); if (x) x.hidden = !e.target.value; if (!e.target.value && nb.search) nbClearSearch(); else nbFilterTyped(); }
  if (e.target.closest?.("[data-resform]")) nbResLinks();
  if (e.target.dataset?.mort && e.target.tagName === "INPUT" && e.target.type !== "checkbox") { mortgageDefaults()[e.target.dataset.mort] = e.target.value; save(); updateMortgageOut(); }
  if (e.target.id === "newsFilter") { newsFilter = e.target.value; renderNews(); }
  if (e.target.id === "convUsd" || e.target.id === "convCad") {
    const q = data.quotes["CAD=X"]; if (!q || q.error) return;
    if (e.target.id === "convUsd") { converterHTML.usd = +e.target.value || 0; $("#convCad").value = (converterHTML.usd * q.price).toFixed(2); }
    else { converterHTML.usd = +((+e.target.value || 0) / q.price).toFixed(2); $("#convUsd").value = converterHTML.usd; }
  }
});
$("#refreshAll").onclick = () => refresh();
$("#openSettings").onclick = () => openSettings();
$("#footSettings").onclick = (e) => { e.preventDefault(); openSettings("general"); };

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "reNewArea") { $("[data-re-addtyped]")?.click(); return; }
  if (e.key === "Escape" && !$("#modal").hidden) { closeModal(); return; }
  if (e.key === "Escape" && (!$("#bellPop").hidden || !$("#appsPop").hidden)) { $("#bellPop").hidden = true; $("#appsPop").hidden = true; return; }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-game]")) { e.preventDefault(); e.target.click(); return; }
  if (e.target.matches("input, textarea, select")) { if (e.key === "Escape") e.target.blur(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "Escape") closeSettings();
  else if (e.key === "r") refresh();
  else if (e.key === "s" || e.key === ",") openSettings();
  else if (e.key === "/") { const f = $("#newsFilter"); if (f) { e.preventDefault(); f.scrollIntoView({ block: "center" }); f.focus(); } }
  else if (/^[1-4]$/.test(e.key)) { const s = cfg.sections.filter((x) => x.on)[+e.key - 1]; if (s) $(`#sec-${s.id}`)?.scrollIntoView({ behavior: "smooth" }); }
});

// ============================================================ settings drawer
let tab = "general";
const dirty = new Set();
let teamCache = {};
let openPicker = null;
let suggest = { target: null, results: [] };
let citySearch = [];

function openSettings(which) {
  $("#appsPop").hidden = true;
  $("#bellPop").hidden = true;
  if (which) tab = which;
  $$("#drawerTabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  renderSettings();
  $("#drawer").classList.add("open");
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#scrim").hidden = false;
}
function closeSettings() {
  if (!$("#drawer").classList.contains("open")) return;
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#scrim").hidden = true;
  renderApps();
  if (dirty.has("layout")) { buildShell(); dirty.clear(); refreshFromCache(); refresh(); return; }
  if (dirty.size) { const ids = [...dirty]; dirty.clear(); refresh(ids); }
}
function refreshFromCache() {
  renderSports(); renderWeather(); renderMarkets(); renderTicker(); renderNews();
}
$("#closeSettings").onclick = closeSettings;
$("#scrim").onclick = closeSettings;
$("#drawerTabs").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  tab = b.dataset.tab;
  $$("#drawerTabs button").forEach((x) => x.classList.toggle("on", x === b));
  renderSettings();
};

const sw = (act, on, extra = "") =>
  `<label class="switch"><input type="checkbox" data-act="${act}" ${extra} ${on ? "checked" : ""}><span></span></label>`;
const ord = (act, i, n) =>
  `<span class="ord"><button data-act="${act}" data-i="${i}" data-d="-1" ${i === 0 ? "disabled" : ""}>↑</button><button data-act="${act}" data-i="${i}" data-d="1" ${i === n - 1 ? "disabled" : ""}>↓</button></span>`;
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };

function renderSettings() {
  const b = $("#drawerBody");
  const scroll = b.scrollTop;
  const reg = { general: setGeneral, sports: setSports, news: setNews, weather: setWeather, markets: setMarkets, calendar: setCalendar, alerts: setAlerts, apps: setApps };
  if (!reg[tab]) tab = "general";
  $$("#drawerTabs button").forEach((x) => x.classList.toggle("on", x.dataset.tab === tab));
  b.innerHTML = reg[tab]();
  b.scrollTop = scroll;
}

function setGeneral() {
  const n = cfg.sections.length;
  return `
  ${BETA ? `<div class="set beta-set"><h4>${ic("sparkles")} Daily HQ beta</h4><p class="hint">${esc(BETA.version)}${BETA.name ? ` · invite for ${esc(BETA.name)}` : ""}${BETA.expires ? ` · access until ${new Date(BETA.expires).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" })}` : ""}</p><div class="inline"><button class="btn primary" data-quick="feedback">${ic("send")} Send feedback</button><button class="btn" data-quick="installtip">${ic("smartphone")} Add to home screen</button></div></div>` : ""}
  <div class="set"><h4>Your name</h4><p class="hint">Used in the greeting.</p><input data-bind="name" value="${esc(cfg.name)}"></div>
  ${setExtrasHTML()}
  ${setCommuteHTML()}
  <div class="set"><h4>Appearance</h4>
    <div class="row"><span class="grow">Theme</span><span class="seg">${["dark", "light", "auto"].map((t) => `<button data-act="theme" data-v="${t}" class="${cfg.theme === t ? "on" : ""}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</span></div>
    <div class="row"><span class="grow">Temperature</span><span class="seg">${["F", "C"].map((u) => `<button data-act="units" data-v="${u}" class="${cfg.units === u ? "on" : ""}">°${u}</button>`).join("")}</span></div>
    <div class="row"><span class="grow">Text size</span><span class="seg">${[["standard", "Standard"], ["large", "Larger"]].map(([v, l]) => `<button data-act="textSize" data-v="${v}" class="${cfg.textSize === v ? "on" : ""}">${l}</button>`).join("")}</span></div>
    <div class="row"><span class="grow">Markets view</span><span class="seg">${[["tiles", "Tiles"], ["list", "List"]].map(([v, l]) => `<button data-act="mkview" data-v="${v}" class="${cfg.markets.view === v ? "on" : ""}">${l}</button>`).join("")}</span></div>
    <div class="row"><span class="grow">Scrolling market ticker</span>${sw("ticker-on", cfg.ticker.on)}</div>
    <div class="row"><span class="grow">Also show apps bar on Home</span>${sw("apps-on", cfg.showApps)}</div>
  </div>
  <div class="set"><h4>Sections & layout</h4><p class="hint">Turn sections on/off, reorder them, and pick how wide each one is on a big screen.</p>
    ${cfg.sections
      .map(
        (s, i) => `<div class="row">${ord("sec-move", i, n)}<span class="grow">${ic(SECTION_META[s.id].icon)} ${SECTION_META[s.id].title}</span>
        <select data-act="sec-w" data-i="${i}" style="width:auto">${[[12, "Full"], [8, "Wide"], [6, "Half"], [4, "Narrow"]].map(([v, l]) => `<option value="${v}" ${s.w == v ? "selected" : ""}>${l}</option>`).join("")}</select>
        ${sw("sec-on", s.on, `data-i="${i}"`)}</div>`
      )
      .join("")}
  </div>
  <div class="set"><h4>${ic("refresh-cw")} Sync across your devices</h4>
    ${cfg.sync?.code
      ? `<p class="hint">Sync is on. Open the restore link on a new phone or computer — or enter this code in Customize → General — to bring over all your settings. Changes on any device update the others. Keep the code private.</p>
         <div class="sync-code">${fmtCode(cfg.sync.code)}</div>
         <div class="inline"><button class="btn" data-act="sync-copy">${ic("copy")} Copy code</button><button class="btn" data-act="sync-link">${ic("link")} Copy restore link</button><button class="btn danger" data-act="sync-off">Turn off on this device</button></div>`
      : `<p class="hint">Keep your phone and computers in step. Your settings are stored privately under a random code that only you know.</p>
         <div class="inline"><button class="btn primary" data-act="sync-on">Turn on sync</button></div>
         <div class="inline"><input id="syncCode" placeholder="Have a code? XXXX-XXXX-XXXX"><button class="btn" data-act="sync-join">Use code</button></div>`}
  </div>
  <div class="set"><h4>${ic("users")} People on this device</h4><p class="hint">Each person gets their own teams, feeds, cities and apps. Switching doesn't change anyone else's setup.</p>${profilesHTML()}</div>
  <div class="set"><h4>Backup & move to another device</h4><p class="hint">Settings live in this browser. Copy them here, then paste on your phone or another computer.</p>
    <div class="inline"><button class="btn" data-act="export">Copy settings</button><button class="btn danger" data-act="reset">Reset to defaults</button></div>
    <textarea id="importBox" placeholder="Paste copied settings here…" style="margin-top:10px"></textarea>
    <div class="inline"><button class="btn primary" data-act="import">Import settings</button></div>
  </div>
  <div class="set"><h4>Keyboard shortcuts</h4><p class="hint"><b>R</b> refresh · <b>S</b> customize · <b>/</b> filter news · <b>1–4</b> jump to section · <b>Esc</b> close</p></div>`;
}

function setSports() {
  const used = new Set(cfg.sports.leagues.map((l) => l.key));
  const avail = Object.entries(LEAGUES).filter(([k]) => !used.has(k));
  return `
  <div class="set"><h4>Game details</h4><div class="row"><span class="grow">Show betting lines (spread and over/under) on upcoming games</span>${sw("odds-on", cfg.sports.odds !== false)}</div><p class="hint">Injury reports show in each game's details. Team news for every team you follow is added to your Sports news tab automatically.</p></div>
  <div class="set"><h4>Leagues & teams</h4><p class="hint">For each league, pick the teams you follow. You'll see their live game, last result and next game with TV/streaming info. Turn on "All of today's games" to see the whole slate.</p>
  ${cfg.sports.leagues
    .map((L, i) => {
      const m = LEAGUES[L.key];
      if (!m) return "";
      const teams = teamCache[L.key];
      const byAbbr = Object.fromEntries((teams || []).map((t) => [t.abbr, t]));
      const picker =
        openPicker === L.key
          ? `<input data-act="team-filter" data-i="${i}" placeholder="Filter teams…" style="margin-top:8px" value="">
             <div class="team-pick chips" id="pick-${L.key}">${teams ? teamChips(L, teams, "") : skeleton(3)}</div>`
          : "";
      return `<div class="box"><div class="box-h">${ord("league-move", i, cfg.sports.leagues.length)}<b class="grow lg-set" style="flex:1">${leagueBadge(L.key)} ${m.name}</b>
          <button class="btn sm danger" data-act="league-del" data-i="${i}">Remove</button></div>
        ${m.kind === "golf" ? `<p class="hint">Shows this week's tournament leaderboard — no teams to pick.</p>` : `${m.kind === "event" ? `<p class="hint">${esc(TOURNAMENTS[m.tour].blurb)}. Add countries to follow their games first.</p>` : m.kind === "cricket" ? `<p class="hint">Shows internationals and major leagues (IPL, Big Bash, The Hundred…). Add teams to always see their matches.</p>` : `<div class="row"><span class="grow">All of today's games</span>${sw("league-all", L.showAll, `data-i="${i}"`)}</div>`}
        <div class="chips">${(L.teams || [])
          .map((ab) => `<span class="chip">${byAbbr[ab]?.logo ? `<img src="${esc(byAbbr[ab].logo)}" alt="">` : ""}${esc(byAbbr[ab]?.short || ab)}<button data-act="team-del" data-i="${i}" data-v="${esc(ab)}" aria-label="Remove">${ic("x", "xs")}</button></span>`)
          .join("")}<span class="chip add" data-act="team-pick" data-i="${i}">${openPicker === L.key ? "Done" : "+ Teams"}</span></div>
        ${picker}`}</div>`;
    })
    .join("")}
  </div>
  ${avail.length ? `<div class="set"><h4>Add a league</h4><div class="inline"><select id="leagueAdd">${[...avail.filter(([, m]) => m.kind === "event"), ...avail.filter(([, m]) => m.kind !== "event")].map(([k, m]) => `<option value="${k}">${m.kind === "event" ? "★ " : ""}${m.name}</option>`).join("")}</select><button class="btn primary" data-act="league-add">Add</button></div></div>` : ""}`;
}

function teamChips(L, teams, q) {
  q = q.toLowerCase();
  return teams
    .filter((t) => !q || t.name.toLowerCase().includes(q) || (t.abbr || "").toLowerCase().includes(q))
    .map((t) => `<span class="chip add ${L.teams.includes(t.abbr) ? "sel" : ""}" data-act="team-toggle" data-key="${L.key}" data-v="${esc(t.abbr)}">${t.logo ? `<img src="${esc(t.logo)}" alt="">` : ""}${esc(t.name)}</span>`)
    .join("");
}

function setNews() {
  const cats = cfg.news.categories;
  return `
  <div class="set"><h4>News categories</h4><p class="hint">Each category is a tab. Mix any RSS feeds into a tab — or add a <b>topic</b> (e.g. "NWN", "AI regulation") to track it via Google News.</p>
  ${cats
    .map((c, i) => {
      const base = c.id === "local" ? cfg.weather.cities.map((x) => { const nm = x.name.split(",")[0].trim(); return [nm, gnewsCC(`"${nm}"`, cfg.homeCC)]; }) : SUGGESTED_FEEDS[c.id] || [];
      const sugg = base.filter(([n, url]) => !c.feeds.some((f) => f.url === url || f.name === n));
      return `<div class="box">
        <div class="box-h">${ord("cat-move", i, cats.length)}<input data-act="cat-name" data-i="${i}" value="${esc(c.name)}">${sw("cat-on", c.on, `data-i="${i}"`)}</div>
        ${c.feeds
          .map(
            (f, j) => `<div class="row">${sw("feed-on", f.on, `data-i="${i}" data-j="${j}"`)}<span class="grow">${esc(f.name)} <span class="host">${f.auto === "team" ? "your team" : f.auto === "league" ? "your league" : esc(hostOf(f.url))}</span></span>
            <button class="btn sm" data-act="feed-del" data-i="${i}" data-j="${j}" aria-label="Remove">${ic("x", "xs")}</button></div>`
          )
          .join("") || `<div class="hint" style="color:var(--muted);font-size:12.5px;padding:6px 0">No feeds yet.</div>`}
        ${sugg.length ? `<div class="chips">${sugg.map(([n, u]) => `<span class="chip add" data-act="feed-sugg" data-i="${i}" data-name="${esc(n)}" data-url="${esc(u)}">+ ${esc(n)}</span>`).join("")}</div>` : ""}
        <div class="inline"><input id="topic-${i}" placeholder="Track a topic, e.g. Fed rate decision"><button class="btn sm" data-act="topic-add" data-i="${i}">+ Topic</button></div>
        <div class="inline"><input id="fname-${i}" placeholder="Feed name" style="flex:.6"><input id="furl-${i}" placeholder="RSS URL https://…"><button class="btn sm" data-act="feed-add" data-i="${i}">+ Feed</button></div>
        <div style="text-align:right;margin-top:8px"><button class="btn sm danger" data-act="cat-del" data-i="${i}">Delete category</button></div>
      </div>`;
    })
    .join("")}
  </div>
  <div class="set"><h4>Add a category</h4><div class="inline"><input id="catName" placeholder="e.g. Hockey, Toronto, Real Estate"><button class="btn primary" data-act="cat-add">Add</button></div></div>
  <div class="set"><h4>Headlines per tab</h4><select data-act="per-cat" style="width:auto">${[12, 24, 36, 50].map((n) => `<option ${cfg.news.perCategory == n ? "selected" : ""}>${n}</option>`).join("")}</select></div>`;
}

function setCalendar() {
  const C = cfg.calendars || [];
  return `
  <div class="set"><h4>Your calendars</h4><p class="hint">Shows today's and tomorrow's events, and your next meeting in the brief. Uses a private, read-only calendar link — Daily HQ can't change your calendar.</p>
  ${C.map((c, i) => `<div class="row"><span class="ev-dot" style="background:${esc(c.color || CAL_COLORS[i % CAL_COLORS.length])}"></span><span class="grow">${esc(c.name)} <span class="host">${esc(hostOf(c.url.replace(/^webcal/, "https")))}</span></span><button class="btn sm" data-act="cal-del" data-i="${i}" aria-label="Remove">${ic("x", "xs")}</button></div>`).join("") || `<p class="hint">No calendars yet.</p>`}
  </div>
  <div class="set"><h4>Add a calendar</h4>
    <div class="inline"><input id="calName" placeholder="Name, e.g. Work"></div>
    <div class="inline"><input id="calUrl" placeholder="Private calendar link (.ics)"><button class="btn primary" data-act="cal-add">Add</button></div>
  </div>
  <div class="set"><h4>Where to find the link</h4>
    <p class="hint"><b>Google Calendar</b> (on a computer): Settings → click your calendar on the left → <i>Integrate calendar</i> → copy <i>Secret address in iCal format</i>.</p>
    <p class="hint"><b>Outlook / Microsoft 365</b>: Settings → Calendar → Shared calendars → <i>Publish a calendar</i> → choose "Can view all details" → copy the <i>ICS</i> link.</p>
    <p class="hint"><b>iCloud</b>: Calendar app → share icon next to the calendar → turn on <i>Public Calendar</i> → copy the link.</p>
    <p class="hint">Treat this link like a password: anyone with it can see your events. It's kept on this device (and in your sync, if on).</p>
  </div>`;
}

function setAlerts() {
  const A = cfg.alerts;
  const perm = "Notification" in window ? Notification.permission : "unsupported";
  return `
  <div class="set"><h4>${ic("bell")} Alerts</h4><p class="hint">Alerts pop up in Daily HQ, collect under the bell at the top, and add a number to the Daily HQ icon on your home screen. If you allow it, they also appear as notifications on this device while Daily HQ is open or recently used.</p>
    ${perm === "granted" ? `<p class="hint ok">${ic("circle-check")} Notifications are on for this device.</p>`
      : perm === "unsupported" ? `<p class="hint">This browser doesn't support notifications. On iPhone, add Daily HQ to your Home Screen first.</p>`
      : `<button class="btn primary" data-act="notif-on">${ic("bell-ring")} Allow notifications on this device</button>`}
  </div>
  ${BETA ? alertCat("brief", "sun", "Morning brief", `Every day at ${esc(briefCfg().time)}`, briefCfg().on, `
    <div class="row"><span class="grow">Send my morning brief as a notification<small style="display:block;color:var(--muted)">Weather, your teams' games and today's to-dos — even when Daily HQ is closed. On iPhone, open Daily HQ from your Home Screen first.</small></span>${sw("al-brief", briefCfg().on)}</div>
    <div class="row"><span class="grow">Time</span><select data-act="al-briefTime">${Array.from({ length: 34 }, (_, k) => { const m = 5 * 60 + k * 15; const v = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; return `<option value="${v}" ${briefCfg().time === v ? "selected" : ""}>${hm(new Date(2000, 0, 1, Math.floor(m / 60), m % 60))}</option>`; }).join("")}</select></div>
    ${briefCfg().on ? `<div class="row"><span class="grow">Try it now</span><button class="btn sm" data-act="brief-test">Send test</button></div>` : ""}`) : ""}
  ${alertCat("sports", "trophy", "Sports", "Your teams' games", A.gameStart || A.finals || A.pregame, `
    <div class="row"><span class="grow">30 minutes before a game</span>${sw("al-pregame", A.pregame)}</div>
    <div class="row"><span class="grow">Voice alerts<small style="display:block;color:var(--muted)">Tap ${ic("volume-x", "xs")} on any game to hear its start, scores and final${Object.keys(cfg.voiceGames || {}).length ? ` · on for ${Object.keys(cfg.voiceGames).length} game${Object.keys(cfg.voiceGames).length > 1 ? "s" : ""}` : ""}</small></span>${Object.keys(cfg.voiceGames || {}).length ? `<button class="btn" data-voiceoff>Turn all off</button>` : ""}</div>
    <div class="row"><span class="grow">When a game starts</span>${sw("al-gameStart", A.gameStart)}</div>
    <div class="row"><span class="grow">Final scores</span>${sw("al-finals", A.finals)}</div>
    ${cfg.sports.leagues.filter((L) => (L.teams || []).length && !LEAGUES[L.key]?.kind).length ? `<p class="hint al-sub">Tap to turn alerts off for a league or team</p>
    ${cfg.sports.leagues.filter((L) => (L.teams || []).length && !LEAGUES[L.key]?.kind).map((L) => `<div class="al-group">${muteChip(`lg:${L.key}`, `${LEAGUES[L.key].icon} ${LEAGUES[L.key].name}`, true)}${L.teams.map((t) => muteChip(`tm:${L.key}:${t}`, t, false, isMutedK(`lg:${L.key}`))).join("")}</div>`).join("")}` : ""}`)}
  ${alertCat("calendar", "calendar-days", "Calendar", "Reminders before your events", +A.eventMins > 0, `
    <div class="row"><span class="grow">Remind me before events</span><select data-act="al-eventMins" style="width:auto">${[[0, "Off"], [5, "5 min before"], [10, "10 min before"], [15, "15 min before"], [30, "30 min before"], [60, "1 hour before"]].map(([v, l]) => `<option value="${v}" ${+A.eventMins === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    ${[...(cfg.calendars || []).map((c) => c.name), LOCAL_CAL].length > 1 ? `<p class="hint al-sub">Tap to turn reminders off for a calendar</p><div class="al-group">${[...(cfg.calendars || []).map((c) => c.name), LOCAL_CAL].map((n) => muteChip(`cal:${n}`, n)).join("")}</div>` : ""}
    <p class="hint">Daily HQ needs to be open (or recently used) to remind you. All-day events aren't included.</p>`)}
  ${alertCat("weather", "cloud-sun", "Weather", "Warnings and rain or snow heads-up", A.weather || A.rainToday, `
    <div class="row"><span class="grow">Official weather warnings</span>${sw("al-weather", A.weather)}</div>
    <div class="row"><span class="grow">Morning heads-up when rain or snow is likely</span>${sw("al-rainToday", A.rainToday)}</div>
    ${cfg.weather.cities.length > 1 ? `<p class="hint al-sub">Tap to turn alerts off for a city</p><div class="al-group">${cfg.weather.cities.map((c) => muteChip(`city:${c.name}`, c.name.split(",")[0])).join("")}</div>` : ""}`)}
  ${alertCat("markets", "trending-up", "Markets", "Big moves and price targets", +A.movePct > 0 || (A.prices || []).length, `
    <div class="row"><span class="grow">When a stock on your boards moves</span><select data-act="al-move" style="width:auto">${[[0, "Off"], [2, "2% or more"], [3, "3% or more"], [5, "5% or more"]].map(([v, l]) => `<option value="${v}" ${+A.movePct === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
    ${cfg.markets.groups.length > 1 ? `<p class="hint al-sub">Tap to turn big-move alerts off for a board</p><div class="al-group">${cfg.markets.groups.map((g) => muteChip(`board:${g.name}`, g.name)).join("")}</div>` : ""}
    <p class="hint" style="margin-top:10px">Price targets</p>
    ${(A.prices || []).map((p, i) => `<div class="row"><span class="grow"><b>${esc(label(p.symbol))}</b> ${p.above ? `above ${esc(p.above)}` : ""}${p.above && p.below ? " · " : ""}${p.below ? `below ${esc(p.below)}` : ""}</span><button class="btn sm" data-act="pt-del" data-i="${i}" aria-label="Remove">${ic("x", "xs")}</button></div>`).join("")}
    <div class="inline"><input id="ptSym" placeholder="Symbol, e.g. NVDA" autocapitalize="characters"><select id="ptDir" style="flex:0 0 96px"><option value="above">above</option><option value="below">below</option></select><input id="ptVal" type="number" inputmode="decimal" placeholder="Price"><button class="btn sm" data-act="pt-add">Add</button></div>`)}
  <div class="set"><h4>${ic("moon")} Quiet hours</h4>
    <div class="row"><span class="grow">Don't pop up or notify during quiet hours</span>${sw("al-quiet", A.quiet?.on)}</div>
    ${A.quiet?.on ? `<div class="row"><span class="grow">From</span><select data-act="al-qfrom" style="width:auto">${hourOpts(A.quiet.from)}</select><span>to</span><select data-act="al-qto" style="width:auto">${hourOpts(A.quiet.to)}</select></div>` : ""}
    <p class="hint">Alerts during quiet hours still collect under the bell — you just won't be interrupted.</p>
  </div>`;
}
const isMutedK = (k) => (cfg.alerts.mute || []).includes(k);
const muteChip = (k, label2, strong = false, parentOff = false) => `<button class="chip al-chip ${isMutedK(k) || parentOff ? "off" : "on"} ${strong ? "strong" : ""}" data-act="al-mute" data-k="${esc(k)}" ${parentOff ? "disabled" : ""} aria-pressed="${!isMutedK(k)}">${isMutedK(k) || parentOff ? ic("bell-off", "xs") : ic("bell", "xs")} ${esc(label2)}</button>`;
const hourOpts = (v) => Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${+v === h ? "selected" : ""}>${new Date(2000, 0, 1, h).toLocaleTimeString([], { hour: "numeric" })}</option>`).join("");
function alertCat(id, icon, title, sub, on, body) {
  return `<details class="set al-cat" ${cfg.alertsOpen?.[id] === false ? "" : "open"} data-al-cat="${id}"><summary><span class="al-ico ${on ? "on" : ""}">${ic(icon)}</span><span class="al-t"><b>${title}</b><small>${on ? sub : "Off"}</small></span>${ic("chevron-down", "chev")}</summary><div class="al-body">${body}</div></details>`;
}

function setApps() {
  const A = cfg.apps;
  const gsel = (i, cur) => `<select class="app-gsel" data-act="app-group" data-i="${i}" aria-label="Section">${APP_GROUPS.map(([g, n]) => `<option value="${g}" ${cur === g ? "selected" : ""}>${n}</option>`).join("")}</select>`;
  const groups = APP_GROUPS.map(([g, n, icon]) => ({ g, n, icon, list: A.map((a, i) => ({ a, i })).filter(({ a }) => appGroup(a) === g) })).filter((x) => x.list.length);
  return `
  <div class="set"><h4>🍿 Family Watch</h4><div class="row"><span class="grow">${cfg.fw?.k ? "Connected — Family Watch buttons open signed in" : "Not connected — Family Watch will ask for the passcode"}</span><button class="btn sm ${cfg.fw?.k ? "" : "primary"}" data-fw-setup>${cfg.fw?.k ? "Change" : "Connect"}</button></div></div>
  <div class="set"><h4>Your apps</h4><p class="hint">Shortcuts sorted into sections — Travel, Entertainment, Shopping and more. Each section shows in the More tab, and you can put any section on Home as an Apps widget (Edit Home → ⚙ on the widget).</p>
  ${groups.map((x) => `<h5 class="app-gh">${ic(x.icon, "xs")} ${esc(x.n)}</h5>${x.list.map(({ a, i }) => `<div class="row">${ord("app-move", i, A.length)}${appIcon(a)}<span class="grow">${esc(a.name)} <span class="host">${esc(hostOf(a.url))}</span></span>${gsel(i, appGroup(a))}<button class="btn sm" data-act="app-del" data-i="${i}" aria-label="Remove">${ic("x", "xs")}</button></div>`).join("")}`).join("") || `<p class="hint">No apps yet.</p>`}
  </div>
  <div class="set"><h4>Add popular apps</h4>
    ${APP_GROUPS.filter(([g]) => APP_CATALOG[g]).map(([g, n, icon]) => { const list = APP_CATALOG[g].filter(([nm, u]) => !A.some((a) => a.name === nm || a.url === u)); return list.length ? `<details class="app-cat"><summary>${ic(icon, "xs")} ${esc(n)} <small>${list.length}</small></summary><div class="chips">${list.map(([nm, u, em]) => `<span class="chip add" data-act="app-sugg" data-name="${esc(nm)}" data-url="${esc(u)}" data-icon="${em}" data-group="${g}">+ ${esc(nm)}</span>`).join("")}</div></details>` : ""; }).join("")}
  </div>
  <div class="set"><h4>Add any app or site</h4>
    <div class="inline"><input id="appIcon" placeholder="🙂" maxlength="2" title="Fallback icon if the site has none" style="flex:0 0 56px;text-align:center"><input id="appName" placeholder="Name, e.g. Hotels.com"></div>
    <div class="inline"><input id="appUrl" placeholder="https://…"></div>
    <div class="inline"><select id="appGroup" aria-label="Section">${APP_GROUPS.map(([g, n]) => `<option value="${g}">${n}</option>`).join("")}</select><button class="btn primary" data-act="app-add">Add</button></div>
  </div>`;
}

function setWeather() {
  const cs = cfg.weather.cities;
  return `
  <div class="set"><h4>Your cities</h4><p class="hint">The first city shows in the header "at a glance" bar.</p>
  ${cs.map((c, i) => `<div class="row">${ord("city-move", i, cs.length)}<span class="grow">${esc(c.name)}</span><button class="btn sm" data-act="city-del" data-i="${i}">${ic("x", "xs")}</button></div>`).join("") || `<p class="hint">No cities yet.</p>`}
  </div>
  <div class="set"><h4>Add a city</h4>
    <div class="inline"><input id="cityQ" placeholder="Search a city… e.g. Tampa"><button class="btn primary" data-act="city-search">Search</button></div>
    <div class="inline"><button class="btn" data-act="city-here">${ic("map-pin")} Use my current location</button></div>
    ${citySearch.length ? `<div class="sugg">${citySearch.map((r, k) => `<button data-act="city-add" data-k="${k}">${esc(r.name)}<small>${esc([r.admin1, r.country].filter(Boolean).join(", "))}</small></button>`).join("")}</div>` : ""}
  </div>`;
}

function symChips(list, act, gi = "") {
  return list
    .map((s, k) => `<span class="chip">${esc(label(s))}${label(s) !== s ? ` <span class="host">${esc(s)}</span>` : ""}<button data-act="${act}" data-g="${gi}" data-k="${k}" aria-label="Remove">${ic("x", "xs")}</button></span>`)
    .join("");
}
function symAdder(target) {
  const open = suggest.target === target && suggest.results.length;
  return `<div class="inline"><input data-act="sym-q" data-target="${target}" id="symq-${target}" placeholder="Add symbol or company… e.g. Shopify, SHOP.TO, ^FTSE"><button class="btn sm" data-act="sym-add-raw" data-target="${target}">Add</button></div>
    ${open ? `<div class="sugg">${suggest.results.map((r, k) => `<button data-act="sym-add" data-target="${target}" data-k="${k}"><b>${esc(r.symbol)}</b> ${esc(r.name)}<small>${esc([r.exch, r.type].filter(Boolean).join(" · "))}</small></button>`).join("")}</div>` : ""}`;
}

function setMarkets() {
  return `
  <div class="set"><h4>Ticker tape</h4><p class="hint">Scrolls across the top of the page. Tip: indices use ^ (^GSPC = S&P 500), Canadian stocks end in .TO, crypto ends in -USD, futures end in =F.</p>
    <div class="row"><span class="grow">Show ticker</span>${sw("ticker-on", cfg.ticker.on)}</div>
    <div class="chips">${symChips(cfg.ticker.symbols, "tick-del")}</div>
    ${symAdder("ticker")}
  </div>
  <div class="set"><h4>Market boards</h4><p class="hint">Groups of quote cards with intraday charts.</p>
  ${cfg.markets.groups
    .map(
      (g, gi) => `<div class="box"><div class="box-h">${ord("grp-move", gi, cfg.markets.groups.length)}<input data-act="grp-name" data-i="${gi}" value="${esc(g.name)}"><button class="btn sm danger" data-act="grp-del" data-i="${gi}">Delete</button></div>
      <div class="chips">${symChips(g.symbols, "grp-sym-del", gi)}</div>${symAdder("g" + gi)}</div>`
    )
    .join("")}
  </div>
  <div class="set"><div class="row"><span class="grow">USD ⇄ CAD converter</span>${sw("conv-on", cfg.markets.converter)}</div>
    <div class="row"><span class="grow">Real estate rates & mortgage calculator</span>${sw("re-on", cfg.markets.realestate)}</div></div>
  <div class="set"><h4>Add a board</h4><div class="inline"><input id="grpName" placeholder="e.g. Tech peers, Canada, My portfolio"><button class="btn primary" data-act="grp-add">Add</button></div></div>`;
}

const move = (arr, i, d) => { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };
function commit(...sections) { save(); sections.forEach((s) => dirty.add(s)); renderSettings(); }

async function ensureTeams(key) {
  if (teamCache[key]) return;
  try { teamCache[key] = await fetchTeams(LEAGUES[key].path); }
  catch { teamCache[key] = []; toast("Couldn't load team list"); }
}

function symTargetList(target) {
  return target === "ticker" ? cfg.ticker.symbols : cfg.markets.groups[+target.slice(1)].symbols;
}
function addSymbol(target, sym) {
  sym = sym.trim().toUpperCase();
  if (!sym) return;
  const list = symTargetList(target);
  if (!list.includes(sym)) list.push(sym);
  suggest = { target: null, results: [] };
  commit("markets");
  setTimeout(() => $(`#symq-${target}`)?.focus(), 0);
}

$("#drawerBody").addEventListener("click", async (e) => {
  const a = e.target.closest("[data-act]");
  if (!a || a.tagName === "INPUT" || a.tagName === "SELECT") return;
  const act = a.dataset.act, i = +a.dataset.i, d = +a.dataset.d;
  const L = cfg.sports.leagues, C = cfg.news.categories, G = cfg.markets.groups;
  const CONFIRM = {
    "league-del": () => ({ title: `Remove ${LEAGUES[L[i]?.key]?.name || "this league"}?`, body: (L[i]?.teams || []).length ? `Your ${L[i].teams.length} picked team${L[i].teams.length > 1 ? "s" : ""} (${esc(L[i].teams.join(", "))}) will be removed too.` : "", ok: "Remove" }),
    "cat-del": () => ({ title: `Delete the "${C[i]?.name}" news tab?`, body: `Its ${C[i]?.feeds?.length || 0} sources will be removed. Saved headlines stay saved.` }),
    "feed-del": () => ({ title: `Remove ${C[i]?.feeds?.[+a.dataset.j]?.name || "this source"}?`, body: `It will no longer appear in ${esc(C[i]?.name || "this tab")}.`, ok: "Remove" }),
    "city-del": () => ({ title: `Remove ${cfg.weather.cities[i]?.name || "this city"}?`, body: "Its forecast and weather alerts will stop.", ok: "Remove" }),
    "grp-del": () => ({ title: `Delete the "${G[i]?.name}" board?`, body: `All ${G[i]?.symbols?.length || 0} symbols on it will be removed.` }),
    "cal-del": () => ({ title: `Disconnect ${cfg.calendars[i]?.name || "this calendar"}?`, body: "Its events disappear from Daily HQ. To add it back you'll need the calendar link again.", ok: "Disconnect" }),
    "app-del": () => ({ title: `Remove ${cfg.apps[i]?.name || "this app"}?`, body: "", ok: "Remove" }),
    "pt-del": () => ({ title: "Delete this price alert?", body: "" }),
    "sync-off": () => ({ title: "Turn off sync on this device?", body: "Changes here will stop reaching your other devices. <b>Save your code or restore link first</b> — you'll need it to turn sync back on.", ok: "Turn off" }),
    "sync-join": () => ({ title: "Replace this device's settings?", body: "Everything on this device will be replaced by the settings saved under that code. This can't be undone.", ok: "Replace", danger: false }),
    "import": () => ({ title: "Replace all your settings?", body: "Your current teams, cities, news tabs, boards and calendars will be replaced by the pasted settings. This can't be undone.", ok: "Replace", danger: false }),
    "reset": () => ({ title: "Reset everything to defaults?", body: "All your teams, cities, news tabs, market boards, calendars, apps and saved events will be erased. <b>This can't be undone.</b>", ok: "Reset" }),
  };
  if (CONFIRM[act]) {
    if (!(await askConfirm(CONFIRM[act]()))) return;
    a.dataset.confirm = 1;
  }
  const UNDO = { "team-del": `Removed ${a.dataset.v}`, "tick-del": "Removed from ticker", "grp-sym-del": "Removed symbol" };
  if (UNDO[act]) {
    const before = JSON.stringify(cfg);
    queueMicrotask(() => undoToast(UNDO[act], () => { cfg = JSON.parse(before); save(); dirty.add("sports"); dirty.add("markets"); renderSettings(); }));
  }
  switch (act) {
    case "theme": cfg.theme = a.dataset.v; applyTheme(); commit(); renderMore(); break;
    case "sync-on": {
      cfg.sync = { code: newCode(), updatedAt: Date.now() };
      store.set(KEY, JSON.stringify(cfg)); await syncPush(); renderSettings(); toast("Sync is on — use this code on your other devices"); break;
    }
    case "sync-join": {
      const code = cleanCode($("#syncCode").value);
      if (code.length !== 12) { toast("Codes are 12 letters and numbers"); return; }
      try { await syncPull(code, true); afterConfigReplaced(); renderSettings(); toast("Settings synced from your other device"); } catch (e) { toast(e.message); }
      break;
    }
    case "sync-copy": try { await navigator.clipboard.writeText(fmtCode(cfg.sync.code)); toast("Code copied"); } catch { toast(fmtCode(cfg.sync.code)); } break;
    case "sync-link": {
      const link = `${location.origin}/?restore=${fmtCode(cfg.sync.code)}`;
      try { if (navigator.share) await navigator.share({ title: "Restore Daily HQ", url: link }); else { await navigator.clipboard.writeText(link); toast("Restore link copied — open it on your new device"); } } catch { toast(link); }
      break;
    }
    case "sync-off": delete cfg.sync; store.set(KEY, JSON.stringify(cfg)); renderSettings(); toast("Sync turned off on this device"); break;
    case "cal-add": {
      const url = $("#calUrl").value.trim();
      if (!/^(https|webcals?):\/\//i.test(url)) { toast("Paste the private calendar link (starts with https or webcal)"); return; }
      cfg.calendars.push({ name: $("#calName").value.trim() || "Calendar", url, color: CAL_COLORS[cfg.calendars.length % CAL_COLORS.length] });
      commit("calendar"); break;
    }
    case "cal-del": cfg.calendars.splice(i, 1); commit("calendar"); break;
    case "brief-test": briefSub(false).then((sub) => sub && fetch("/api/brief-push", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "test", code: BETA?.code || "", endpoint: sub.endpoint }) })).then((r) => toast(r && r.ok ? "Sent — check your notifications" : "Couldn't send — turn the brief off and on again")).catch(() => toast("Couldn't send")); break;
    case "notif-on":
      try { const r = await Notification.requestPermission(); toast(r === "granted" ? "Notifications are on" : "Notifications weren't allowed"); setUnread(unreadCount()); } catch { toast("Notifications aren't available here"); }
      renderSettings(); break;
    case "pt-add": {
      const sym = $("#ptSym").value.trim().toUpperCase(), v = $("#ptVal").value.trim(), dir = $("#ptDir").value;
      if (!sym || !v) { toast("Add a symbol and a price"); return; }
      cfg.alerts.prices.push({ symbol: sym, [dir]: v }); commit("markets"); break;
    }
    case "pt-del": cfg.alerts.prices.splice(i, 1); commit(); break;
    case "textSize": cfg.textSize = a.dataset.v; applyTheme(); commit(); renderMore(); break;
    case "mkview": cfg.markets.view = a.dataset.v; commit(); renderMarkets(); renderMore(); break;
    case "homeStyle": cfg.homeStyle = a.dataset.v; commit(); renderToday(); renderMore(); break;
    case "app-move": move(cfg.apps, i, d); commit(); renderApps(); break;
    case "al-mute": { const k = a.dataset.k, m = new Set(cfg.alerts.mute || []); m.has(k) ? m.delete(k) : m.add(k); cfg.alerts.mute = [...m]; commit(); break; }
    case "app-del": cfg.apps.splice(i, 1); commit(); renderApps(); break;
    case "app-sugg": cfg.apps.push({ name: a.dataset.name, url: a.dataset.url, icon: a.dataset.icon, group: a.dataset.group || undefined }); commit(); renderApps(); break;
    case "app-add": {
      let url = $("#appUrl").value.trim(); const name = $("#appName").value.trim();
      if (!name || !url) { toast("Add a name and a link"); return; }
      if (!/^https?:\/\//.test(url)) url = "https://" + url;
      cfg.apps.push({ name, url, icon: $("#appIcon").value.trim(), group: $("#appGroup")?.value || undefined }); commit(); renderApps(); break;
    }
    case "city-here":
      if (!navigator.geolocation) { toast("Location isn't available in this browser"); return; }
      navigator.geolocation.getCurrentPosition(
        (pos) => { cfg.weather.cities.unshift({ name: "My location", lat: +pos.coords.latitude.toFixed(4), lon: +pos.coords.longitude.toFixed(4) }); commit("weather"); toast("Added your location"); },
        () => toast("Location permission was denied"),
        { timeout: 10000 }
      );
      break;
    case "units": cfg.units = a.dataset.v; data.weather = []; commit("weather"); renderMore(); break;
    case "sec-move": move(cfg.sections, i, d); commit("layout"); break;
    case "export":
      try { await navigator.clipboard.writeText(JSON.stringify(cfg)); toast("Settings copied"); }
      catch { $("#importBox").value = JSON.stringify(cfg); $("#importBox").select(); toast("Copy the text in the box"); }
      break;
    case "import":
      try {
        const n = JSON.parse($("#importBox").value);
        if (!(n.version >= 1)) throw 0;
        cfg = migrate({ ...clone(DEFAULTS), ...n }); save(); applyTheme(); dirty.add("layout"); toast("Settings imported"); renderSettings();
      } catch { toast("That doesn't look like Daily HQ settings"); }
      break;
    case "reset":
      cfg = clone(DEFAULTS); save(); applyTheme(); dirty.add("layout"); toast("Reset to defaults"); renderSettings();
      break;
    // sports
    case "league-move": move(L, i, d); commit("sports"); break;
    case "league-del": L.splice(i, 1); commit("sports"); break;
    case "league-add": { const k = $("#leagueAdd").value; L.push({ key: k, teams: [], showAll: false }); openPicker = k; commit("sports"); await ensureTeams(k); renderSettings(); break; }
    case "team-del": L[i].teams = L[i].teams.filter((t) => t !== a.dataset.v); commit("sports"); break;
    case "team-pick": {
      const k = L[i].key;
      openPicker = openPicker === k ? null : k;
      renderSettings();
      if (openPicker) { await ensureTeams(k); renderSettings(); }
      break;
    }
    case "team-toggle": {
      const lg = L.find((x) => x.key === a.dataset.key);
      const v = a.dataset.v;
      lg.teams = lg.teams.includes(v) ? lg.teams.filter((t) => t !== v) : [...lg.teams, v];
      save(); dirty.add("sports"); queueTeamFeeds();
      a.classList.toggle("sel");
      // update selected chips row without losing the picker filter
      const filter = $('[data-act="team-filter"]')?.value || "";
      renderSettings();
      const f = $('[data-act="team-filter"]');
      if (f && filter) { f.value = filter; $(`#pick-${lg.key}`).innerHTML = teamChips(lg, teamCache[lg.key] || [], filter); }
      break;
    }
    // news
    case "cat-move": move(C, i, d); commit("news"); break;
    case "cat-del":
      delete data.news[C[i].id]; C.splice(i, 1); commit("news");
      break;
    case "cat-add": { const n = $("#catName").value.trim(); if (!n) return; C.push({ id: uid(), name: n, on: true, feeds: [] }); commit("news"); break; }
    case "feed-del": C[i].feeds.splice(+a.dataset.j, 1); commit("news"); break;
    case "feed-sugg": C[i].feeds.push({ name: a.dataset.name, url: a.dataset.url, on: true }); commit("news"); break;
    case "feed-add": {
      const url = $(`#furl-${i}`).value.trim();
      if (!/^https?:\/\//.test(url)) { toast("Enter a full feed URL starting with https://"); return; }
      C[i].feeds.push({ name: $(`#fname-${i}`).value.trim() || hostOf(url), url, on: true });
      commit("news"); break;
    }
    case "topic-add": {
      const q = $(`#topic-${i}`).value.trim();
      if (!q) return;
      C[i].feeds.push({ name: `Topic: ${q}`, url: `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`, on: true });
      commit("news"); break;
    }
    // weather
    case "city-move": move(cfg.weather.cities, i, d); commit("weather"); break;
    case "city-del": cfg.weather.cities.splice(i, 1); commit("weather"); break;
    case "city-search": await searchCity(); break;
    case "city-add": {
      const r = citySearch[+a.dataset.k];
      const region = r.country_code === "US" || r.country_code === "CA" ? abbrevRegion(r.admin1) : r.country;
      cfg.weather.cities.push({ name: [r.name, region].filter(Boolean).join(", "), lat: r.latitude, lon: r.longitude });
      citySearch = []; commit("weather"); break;
    }
    // markets
    case "tick-del": cfg.ticker.symbols.splice(+a.dataset.k, 1); commit("markets"); break;
    case "grp-sym-del": G[+a.dataset.g].symbols.splice(+a.dataset.k, 1); commit("markets"); break;
    case "grp-move": move(G, i, d); commit("markets"); break;
    case "grp-del":
      G.splice(i, 1); commit("markets");
      break;
    case "grp-add": { const n = $("#grpName").value.trim(); if (!n) return; G.push({ name: n, symbols: [] }); commit("markets"); break; }
    case "sym-add": addSymbol(a.dataset.target, suggest.results[+a.dataset.k].symbol); break;
    case "sym-add-raw": addSymbol(a.dataset.target, $(`#symq-${a.dataset.target}`).value); break;
  }
});

$("#drawerBody").addEventListener("change", (e) => {
  const a = e.target, act = a.dataset.act, i = +a.dataset.i;
  switch (act) {
    case "ticker-on": cfg.ticker.on = a.checked; commit("markets", "layout"); break;
    case "apps-on": cfg.showApps = a.checked; commit(); renderApps(); break;
    case "odds-on": cfg.sports.odds = a.checked; commit("sports"); renderSports(); break;
    case "ex-otd": cfg.extras.onThisDay = a.checked; commit(); renderBrief(); break;
    case "ex-hol": cfg.extras.holidays = a.checked; commit(); renderBrief(); break;
    case "ex-ev": cfg.extras.events = a.checked; commit(); renderBrief(); break;
    case "ex-rad": cfg.extras.radius = +a.value; data.extras.ev = null; commit(); loadExtras(true); break;
    case "cm-on": cfg.commute.on = a.checked; commit(); renderBrief(); break;
    case "cm-arrive": cfg.commute.arrive = a.value || "09:00"; commit(); renderBrief(); break;
    case "al-gameStart": case "al-finals": case "al-weather": case "al-pregame": case "al-rainToday": cfg.alerts[act.slice(3)] = a.checked; commit(); break;
    case "al-eventMins": cfg.alerts.eventMins = +a.value; commit(); break;
    case "al-brief": { const on = a.checked; (on ? briefTurnOn() : briefTurnOff()).then(() => { briefCfg().on = on; commit(); toast(on ? "Morning brief on — every day at " + hm(new Date(2000, 0, 1, ...briefCfg().time.split(":").map(Number))) : "Morning brief off"); if ($("#drawerBody")) renderSettings?.(); }).catch((err) => { briefCfg().on = false; a.checked = false; commit(); toast(err.message || "Couldn't turn it on"); }); break; }
    case "al-briefTime": briefCfg().time = a.value; commit(); if (briefCfg().on) briefSave(false).then(() => toast("Brief time saved")).catch((err) => toast(err.message)); break;
    case "app-group": { const ap = cfg.apps[+a.dataset.i]; if (ap) { ap.group = a.value; commit(); renderApps(); } break; }
    case "al-quiet": cfg.alerts.quiet = { from: 22, to: 7, ...(cfg.alerts.quiet || {}), on: a.checked }; commit(); break;
    case "al-qfrom": cfg.alerts.quiet.from = +a.value; commit(); break;
    case "al-qto": cfg.alerts.quiet.to = +a.value; commit(); break;
    case "al-move": cfg.alerts.movePct = +a.value; commit(); break;
    case "conv-on": cfg.markets.converter = a.checked; commit("markets"); break;
    case "re-on": cfg.markets.realestate = a.checked; commit("markets"); break;
    case "sec-on": cfg.sections[i].on = a.checked; commit("layout"); break;
    case "sec-w": cfg.sections[i].w = +a.value; commit("layout"); break;
    case "league-all": cfg.sports.leagues[i].showAll = a.checked; commit("sports"); break;
    case "cat-on": cfg.news.categories[i].on = a.checked; commit("news"); break;
    case "feed-on": cfg.news.categories[i].feeds[+a.dataset.j].on = a.checked; commit("news"); break;
    case "cat-name": cfg.news.categories[i].name = a.value.trim() || "Untitled"; commit("news"); break;
    case "grp-name": cfg.markets.groups[i].name = a.value.trim() || "Untitled"; commit("markets"); break;
    case "per-cat": cfg.news.perCategory = +a.value; newsLimit = {}; commit("news"); break;
  }
});

let symTimer;
$("#drawerBody").addEventListener("input", (e) => {
  const a = e.target;
  if (a.dataset.bind === "name") { cfg.name = a.value; save(); tickClock(); renameProfileEntry(); }
  if (a.dataset.act === "team-filter") {
    const lg = cfg.sports.leagues[+a.dataset.i];
    $(`#pick-${lg.key}`).innerHTML = teamChips(lg, teamCache[lg.key] || [], a.value);
  }
  if (a.dataset.act === "sym-q") {
    clearTimeout(symTimer);
    const q = a.value.trim(), target = a.dataset.target;
    if (q.length < 2) return;
    symTimer = setTimeout(async () => {
      try {
        const d = await api(`/api/quotes?search=${encodeURIComponent(q)}`);
        suggest = { target, results: d.results };
        const keep = a.value;
        renderSettings();
        const inp = $(`#symq-${target}`);
        if (inp) { inp.value = keep; inp.focus(); }
      } catch {}
    }, 300);
  }
});

$("#drawerBody").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const a = e.target;
  if (a.id === "cityQ") searchCity();
  else if (a.dataset.act === "sym-q") addSymbol(a.dataset.target, a.value);
  else if (a.id === "catName") $('[data-act="cat-add"]').click();
  else if (a.id === "grpName") $('[data-act="grp-add"]').click();
  else if (a.id === "appUrl" || a.id === "appName") $('[data-act="app-add"]').click();
  else if (a.id === "calUrl") $('[data-act="cal-add"]').click();
  else if (a.id === "syncCode") $('[data-act="sync-join"]').click();
  else if (a.id === "ptVal") $('[data-act="pt-add"]').click();
  else if (a.id?.startsWith("topic-")) $(`[data-act="topic-add"][data-i="${a.id.slice(6)}"]`).click();
  else if (a.id?.startsWith("furl-")) $(`[data-act="feed-add"][data-i="${a.id.slice(5)}"]`).click();
});

async function searchCity() {
  const q = $("#cityQ").value.trim();
  if (!q) return;
  try {
    const d = await api(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en`);
    citySearch = d.results || [];
    if (!citySearch.length) toast("No matching cities");
  } catch { toast("City search failed"); }
  renderSettings();
  const inp = $("#cityQ"); if (inp) inp.value = q;
}

const REGION = {
  "New Jersey": "NJ", "New York": "NY", Pennsylvania: "PA", Connecticut: "CT", Massachusetts: "MA", Florida: "FL", Georgia: "GA",
  "North Carolina": "NC", "South Carolina": "SC", Virginia: "VA", Maryland: "MD", Delaware: "DE", Texas: "TX", California: "CA",
  Illinois: "IL", Ohio: "OH", Michigan: "MI", Tennessee: "TN", Colorado: "CO", Arizona: "AZ", Nevada: "NV", Washington: "WA",
  Ontario: "ON", Quebec: "QC", "British Columbia": "BC", Alberta: "AB", "Nova Scotia": "NS", Manitoba: "MB",
};
const abbrevRegion = (s) => REGION[s] || s;

// A fresh install (new phone, or the app was removed and re-added) restores the settings backed up under your beta invite
async function autoRestore() {
  try {
    if (BETA) await Promise.race([BETA.checked, new Promise((r) => setTimeout(r, 5000))]);
    const code = BETA?.syncCode;
    if (code) {
      await syncPull(code, true);
      closeModal(); afterConfigReplaced(); toast("Welcome back — your settings are restored");
      return;
    }
  } catch {}
  if (cfg.needsSetup) showWelcome();
}
// Everyone gets an automatic backup: switch sync on quietly and tie it to your invite
async function ensureBackup() {
  if (cfg.needsSetup || !BETA?.code) return;
  if (BETA.checked) await Promise.race([BETA.checked, new Promise((r) => setTimeout(r, 5000))]);
  const linked = BETA.syncCode;
  if (!cfg.sync?.code) {
    if (linked) {
      // your other devices already back up under this invite: join them instead of starting a separate copy
      cfg.sync = { code: linked, updatedAt: 0 };
      store.set(KEY, JSON.stringify(cfg));
      try { if (await syncPull(linked)) { afterConfigReplaced(); toast("Synced with your other devices"); } } catch {}
      return;
    }
    cfg.sync = { code: newCode(), updatedAt: Date.now() }; store.set(KEY, JSON.stringify(cfg)); await syncPush();
  }
  // only claim the invite's backup slot if nothing holds it yet (never replace another device's backup)
  if (linked) return;
  try { await BETA.linkSync(cfg.sync.code); } catch {}
}
setTimeout(ensureBackup, 6000);
// ============================================================ boot
applyTheme();
matchMedia("(prefers-color-scheme: light)").addEventListener?.("change", applyTheme);
tickClock();
buildShell();
renderApps();
setView("home");
if (loadSnapshot()) { refreshFromCache(); updateGlance(); stampSnapshot(); }
renderTicker();
refresh();
schedule();
const restoreCode = cleanCode(new URLSearchParams(location.search).get("restore"));
if (restoreCode) {
  history.replaceState(null, "", "/");
  syncPull(restoreCode, true)
    .then(() => { closeModal(); afterConfigReplaced(); toast("Welcome back — your settings are restored"); })
    .catch((e) => { toast(`${e.message}. Check the link or enter your code in Customize → General.`); if (cfg.needsSetup) showWelcome(); });
} else if (cfg.needsSetup && (cfg.sync?.code || cfg.sports.leagues.some((L) => L.teams?.length))) { delete cfg.needsSetup; save(); }
else if (cfg.needsSetup) autoRestore();
setUnread(unreadCount());
if (location.search.includes("alerts")) { history.replaceState(null, "", "/"); setTimeout(() => toggleBell(true), 300); }
syncPull().then((changed) => { if (changed) { afterConfigReplaced(); toast("Synced your latest settings"); } }).catch(() => {});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncPull().then((changed) => changed && afterConfigReplaced()).catch(() => {});
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});

// Keep the installed app current: when it comes back to the screen, see if a newer build is live and load it.
const APP_BUILD = "dhq-shell-v71";
let lastHidden = 0, updating = false;
async function checkForUpdate(auto) {
  if (updating) return;
  try {
    const txt = await (await fetch(`/sw.js?check=${Date.now()}`, { cache: "no-store" })).text();
    const live = txt.match(/CACHE = "([^"]+)"/)?.[1];
    if (!live || live === APP_BUILD) return;
    updating = true;
    const go = async () => {
      try { const reg = await navigator.serviceWorker?.getRegistration(); await reg?.update(); reg?.waiting?.postMessage("skipWaiting"); } catch {}
      try { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch {}
      location.reload();
    };
    if (auto) return go();
    const t = $("#toast");
    t.innerHTML = `${ic("refresh-cw", "xs")} A new version of Daily HQ is ready. <button class="btn primary" id="doUpdate">Update</button>`;
    t.hidden = false; t.classList.add("show", "sticky");
    $("#doUpdate").onclick = go;
  } catch {}
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { lastHidden = Date.now(); return; }
  // back after a minute or more away: nothing is mid-use, so update straight away
  checkForUpdate(lastHidden && Date.now() - lastHidden > 60e3);
});
setTimeout(() => checkForUpdate(false), 4000);
setInterval(() => !document.hidden && checkForUpdate(false), 30 * 60e3);

// ============================================================ HQ Assistant (free — runs on this device, no AI service)
// Like Alex in Executive Search: launcher bubble, chat, suggestions, task cards and confirm-before-change.
// It understands everyday phrasing for the things Daily HQ knows about and answers from the data on screen.
const AS = { open: false, msgs: [], pending: null, speak: store.get(pkey("dhq-as-speak")) === "1", rec: null, listening: false, teamIdx: null };
const AS_SUGGEST = ["Brief me", "What's on my calendar today?", "Will it rain tomorrow?", "When do my teams play next?", "Where can I watch my game?", "How are the markets?", "Price of NVDA", "Add lunch with Alex Tue 12:30", "Remind me to call Jen at 4pm", "What's on my to-do list?", "Toronto market", "Mortgage rates", "News about AI", "Follow the Raptors", "Alert me if TSLA drops below 300", "100 USD to CAD", "What can you do?"];

function asInit() {
  if ($("#asLauncher")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <button id="asLauncher" class="as-launcher" aria-label="Open HQ Assistant" title="Ask HQ"><span class="as-av">${ic("sparkles")}</span><span class="as-lbl">Ask HQ</span></button>
    <section id="asPanel" class="as-panel" role="dialog" aria-label="HQ Assistant" hidden>
      <header class="as-head">
        <span class="as-av big">${ic("sparkles")}</span>
        <div class="as-id"><b>HQ Assistant</b><small>Free · runs on your device · type or talk</small></div>
        <div class="as-acts">
          <button class="icon-btn sm" data-as="speak" title="Read answers aloud" aria-pressed="${AS.speak}">${ic(AS.speak ? "volume-2" : "volume-x")}</button>
          <button class="icon-btn sm" data-as="new" title="New chat">${ic("rotate-ccw")}</button>
          <button class="icon-btn sm" data-as="close" aria-label="Close">${ic("x")}</button>
        </div>
      </header>
      <div class="as-msgs" id="asMsgs" aria-live="polite"></div>
      <details class="as-sugg" id="asSugg" open><summary>Try asking</summary><div class="as-chips">${AS_SUGGEST.map((s) => `<button data-as-q="${esc(s)}">${esc(s)}</button>`).join("")}</div></details>
      <form class="as-compose" id="asForm">
        <button type="button" class="as-mic" data-as="mic" aria-label="Speak">${ic("mic")}</button>
        <input id="asInput" placeholder="Ask or tell me to do something…" autocomplete="off" enterkeyhint="send">
        <button class="as-send" aria-label="Send">${ic("send")}</button>
      </form>
    </section>`);
  $("#asLauncher").onclick = () => asToggle(true);
  $("#asForm").onsubmit = (e) => { e.preventDefault(); const v = $("#asInput").value.trim(); if (v) { $("#asInput").value = ""; asAsk(v); } };
  $("#asPanel").addEventListener("click", asClick);
  $("#asPanel").addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); asToggle(false); } });
}
function asToggle(open) {
  AS.open = open;
  $("#asPanel").hidden = !open;
  $("#asLauncher").hidden = open;
  if (open) {
    if (!AS.msgs.length) asGreet();
    asRender();
    setTimeout(() => $("#asInput")?.focus(), 50);
  } else { asStopMic(); try { speechSynthesis.cancel(); } catch {} }
}
function asGreet() {
  const h = new Date().getHours();
  const part = h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
  asSay(`Good ${part}${cfg.name ? `, ${esc(cfg.name.split(" ")[0])}` : ""}. I can brief you, answer questions about your scores, calendar, weather, markets, news and real estate, and make changes for you — I'll always check before changing anything.`, { quiet: true });
}
function asSay(html, opts = {}) {
  AS.msgs.push({ who: "hq", html, cards: opts.cards || "", actions: opts.actions || [] });
  asRender();
  if (AS.speak && !opts.quiet) asSpeak(opts.spoken || html);
}
function asRender() {
  const box = $("#asMsgs");
  if (!box) return;
  box.innerHTML = AS.msgs.map((m, i) => m.who === "me"
    ? `<div class="as-msg me">${esc(m.text)}</div>`
    : `<div class="as-msg hq"><div>${m.html}</div>${m.cards ? `<div class="as-cards">${m.cards}</div>` : ""}${m.actions.length ? `<div class="as-btns">${m.actions.map((a, k) => `<button class="btn sm ${a.primary ? "primary" : ""}" data-as-act="${i}:${k}" ${m.done ? "disabled" : ""}>${a.icon ? ic(a.icon) + " " : ""}${esc(a.label)}</button>`).join("")}</div>` : ""}</div>`).join("");
  box.scrollTop = box.scrollHeight;
}
function asClick(e) {
  const t = e.target;
  const q = t.closest("[data-as-q]");
  if (q) { $("#asSugg").open = false; asAsk(q.dataset.asQ); return; }
  const a = t.closest("[data-as-act]");
  if (a) {
    const [i, k] = a.dataset.asAct.split(":").map(Number);
    const m = AS.msgs[i], act = m?.actions[k];
    if (!act || m.done) return;
    if (act.once !== false) m.done = true;
    if (act.confirm) AS.pending = null;
    act.run();
    asRender();
    return;
  }
  const b = t.closest("[data-as]");
  if (!b) return;
  if (b.dataset.as === "close") asToggle(false);
  else if (b.dataset.as === "new") { AS.msgs = []; AS.pending = null; asGreet(); asRender(); $("#asSugg").open = true; }
  else if (b.dataset.as === "speak") {
    AS.speak = !AS.speak; store.set(pkey("dhq-as-speak"), AS.speak ? "1" : "0");
    b.innerHTML = ic(AS.speak ? "volume-2" : "volume-x"); b.setAttribute("aria-pressed", AS.speak);
    if (!AS.speak) try { speechSynthesis.cancel(); } catch {}
    toast(AS.speak ? "I'll read answers aloud" : "Read-aloud off");
  } else if (b.dataset.as === "mic") asMic();
}

// ---------- voice: speech-to-text and read-aloud (built into the browser, free)
function asMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { $("#asInput").focus(); toast("Tap the 🎤 on your keyboard to dictate"); return; }
  if (AS.listening) { asStopMic(); return; }
  try {
    const r = new SR();
    r.lang = navigator.language || "en-US"; r.interimResults = true; r.continuous = false;
    let final = "";
    r.onresult = (ev) => { let txt = ""; for (const res of ev.results) txt += res[0].transcript; $("#asInput").value = txt; if (ev.results[ev.results.length - 1].isFinal) final = txt; };
    r.onerror = (ev) => { asStopMic(); if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("Microphone blocked — allow it in Settings, or use the keyboard 🎤"); };
    r.onend = () => { const v = (final || $("#asInput").value).trim(); asStopMic(); if (v) { $("#asInput").value = ""; asAsk(v); } };
    AS.rec = r; AS.listening = true; $("#asPanel").classList.add("listening");
    $("#asInput").placeholder = "Listening…";
    r.start();
  } catch { asStopMic(); $("#asInput").focus(); toast("Tap the 🎤 on your keyboard to dictate"); }
}
function asStopMic() {
  AS.listening = false; $("#asPanel")?.classList.remove("listening");
  if ($("#asInput")) $("#asInput").placeholder = "Ask or tell me to do something…";
  try { AS.rec?.stop(); } catch {} AS.rec = null;
}
function asSpeak(html) {
  try {
    const d = document.createElement("div"); d.innerHTML = html;
    const text = (d.textContent || "").replace(/\s+/g, " ").replace(/·/g, ",").trim();
    if (!text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.slice(0, 900));
    u.rate = 1.03;
    speechSynthesis.speak(u);
  } catch {}
}

// ---------- understanding
const AS_DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
function asDay(q) {
  const t = sod(new Date());
  if (/\btomorrow\b/.test(q)) return plusDays(t, 1);
  if (/\byesterday\b/.test(q)) return plusDays(t, -1);
  const m = q.match(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\b/);
  if (m) { const k = AS_DAYS.findIndex((d) => d.startsWith(m[1])); let add = (k - t.getDay() + 7) % 7; if (/\bnext\b/.test(q) && add === 0) add = 7; return plusDays(t, add); }
  return t;
}
const asYes = (q) => /^(yes|yeah|yep|sure|ok|okay|do it|go ahead|confirm|please do)\b/.test(q);
const asNo = (q) => /^(no|nope|cancel|stop|never ?mind|don'?t)\b/.test(q);

async function asAsk(text) {
  AS.msgs.forEach((m) => { if (m.actions?.some((a) => a.confirm) && !(asYes(text.toLowerCase()) || asNo(text.toLowerCase()))) m.done = true; });
  AS.msgs.push({ who: "me", text });
  asRender();
  const q = text.toLowerCase().replace(/[’']/g, "'").replace(/[?!.]+$/g, "").trim();
  try {
    if (AS.pending && asYes(q)) { const p = AS.pending; AS.pending = null; AS.msgs.forEach((m) => (m.done = true)); p(); return; }
    if (AS.pending && asNo(q)) { AS.pending = null; AS.msgs.forEach((m) => (m.done = true)); asSay("Okay, cancelled — nothing changed."); return; }
    AS.pending = null;
    for (const [re, fn, opt] of AS_INTENTS) { const m = q.match(re); if (m) { await fn(q, m, text); if (opt?.news) await asRelatedNews(q); return; } }
    await asFallback(q, text);
  } catch (e) { asSay(`Sorry, that didn't work: ${esc(e.message || "please try again")}.`); }
}
function asConfirm(html, label, run, icon = "check") {
  AS.pending = run;
  asSay(`${html}<br><small class="as-hint">Say or tap <b>Yes</b> to go ahead, or <b>Cancel</b>.</small>`, { actions: [{ label, icon, primary: true, confirm: true, run }, { label: "Cancel", confirm: true, run: () => asSay("Okay, nothing changed.") }] });
}
const asOpen = (id, label) => ({ label: label || `Open ${id[0].toUpperCase() + id.slice(1)}`, icon: "arrow-right", once: false, run: () => { asToggle(false); goToSection(id, "HQ Assistant"); } });

// ---------- intents (order matters: specific first)
const AS_INTENTS = [
  [/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b(?!.*\b(brief|weather|game|score)\b)/, () => asSay(`Hi${cfg.name ? ` ${esc(cfg.name.split(" ")[0])}` : ""}! Ask me for your brief, a score, the weather, a stock price — or tell me to add an event.`)],
  [/^(help|what can you do|what do you do|commands|how do (i|you) use)/, () => asHelp()],
  [/\b(brief|briefing|catch me up|what('s| is) (my day|happening|up today)|morning report|summary of (today|my day))\b/, () => asBrief()],
  [/^(open|show|go to|take me to)( the| my)? (scores|sports|weather|news|markets?|calendar|brief|settings|customize|alerts|apps)\b/, (q, m) => asNavigate(m[3])],
  [/\b(\d+(?:[.,]\d+)?)\s*(usd|us dollars?|cad|canadian dollars?|dollars?)\s*(to|in|into)\s*(usd|us dollars?|cad|canadian)\b/, (q, m) => asConvert(m)],
  [/\b(alert|notify|tell) me (if|when) ([a-z.^=-]{1,10}) (goes |drops |falls |rises |gets |is )?(above|over|below|under) \$?(\d+(?:\.\d+)?)/, (q, m) => asPriceAlert(m)],
  [/\b(what|which) (channel|network|station)\b|\b(where|how) (can|do|to|should) (i|we)? ?(watch|stream|see)\b|\bwatch\b.*\b(game|live|tonight)\b|\bon tv\b|\bwhat channel\b|\bstream(ing)?\b.*\bgame\b/, (q) => asWatch(q)],
  [/\b(to-?do|todo|tasks?)( list)?\b.*\b(what|show|list|have|open)\b|\b(what|show|list)\b.*\b(to-?dos?|todo|tasks?)\b|\bwhat do i (need|have) to do\b/, () => asTodos()],
  [/^(please )?remind me\b|\b(to my|on my) (to-?do|todo)( list)?$|^(to-?do|todo)\b|^add (a )?(to-?do|task)\b/, (q, m, t) => asAddTodo(t)],
  [/^(add|put|schedule|book|create|new event)\b(?!.*\b(to|on) (my )?(weather|watchlist|ticker|board|markets?)\b)(?!.*\bcity\b)/, (q, m, t) => asAddEvent(t)],
  [/\b(add|follow|track|watch)( the)? (.+?)( to (my )?(teams|sports))?$/, async (q, m) => { if (/\b(weather|city)\b/.test(q)) return asAddCity(q); if (/\b(watchlist|ticker|stock|board|markets?)\b/.test(q)) return asAddStock(q); if (!(await asFollow(m[3]))) await asFallback(q); }],
  [/\b(unfollow|stop following)( the)? (.+)$/, (q, m) => asUnfollow(m[3])],
  [/\b(calendar|schedule|agenda|meetings?|events?|appointments?)\b|\bam i (busy|free)\b|\bwhat('s| is| do i have) (on )?(today|tomorrow|this|next)\b/, (q) => (/\b(nhl|nba|nfl|mlb|pwhl|games?)\b/.test(q) || (/\b(schedule|play|plays)\b/.test(q) && asFindTeams(q).length) ? asSports(q) : asCalendar(q))],
  [/\b(weather|rain|snow|umbrella|jacket|cold|hot|warm|temperature|forecast|sunny|storm|wind|aqi|air quality|uv)\b/, (q) => asWeather(q)],
  [/\b(mortgage|rates?|prime rate|bank of canada|fed rate|stress test)\b(?!.*\bstock\b)/, (q) => asRates(q), { news: true }],
  [/\b(housing|real estate|home prices?|market report|benchmark|listings)\b|\b(\w+) (housing )?market$/, (q, m) => asRealEstate(q), { news: true }],
  [/\bstandings?\b|\btable\b/, (q) => asStandings(q), { news: true }],
  [/\b(score|play|playing|game|games|won|win|lose|lost|beat|match|next game|tonight|schedule)\b/, (q) => asSports(q), { news: true }],
  [/\b(markets?|stocks?|dow|nasdaq|s&p|tsx|price of|how('s| is) [a-z.]+ (doing|trading)|quote)\b|^[a-z.^=-]{1,6} (price|stock|quote)$|^\$?[a-z]{1,5}$/, (q) => asMarkets(q), { news: true }],
  [/\b(news|headlines?|stories|articles?|latest on|what's new with)\b/, (q) => asNews(q)],
  [/\b(time|date|day is it)\b/, () => asSay(`It's ${new Date().toLocaleString([], { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}.`)],
  [/\b(thank|thanks|cheers)\b/, () => asSay("Anytime! 👍")],
];

function asHelp() {
  asSay(`Here's what I can do — just type or tap the mic:
    <ul class="as-list">
      <li><b>Brief me</b> — weather, today's events, your games and markets</li>
      <li><b>Calendar</b> — "What's on tomorrow?", "Next meeting", "Add dentist Nov 12 3pm"</li>
      <li><b>To-dos</b> — "Remind me to call Jen at 4pm", "Add pay Amex Friday to my to-do list", "What's on my to-do list?"</li>
      <li><b>Sports</b> — "Did my team win?", "When does Toronto play next?", "Where can I watch the Devils?", "NHL standings", "Follow the Yankees"</li>
      <li><b>Weather</b> — "Will it rain tomorrow?", "Weather in Toronto", "Add Ottawa to weather"</li>
      <li><b>Markets</b> — "How are the markets?", "Price of NVDA", "Add AAPL to my watchlist", "Alert me if TSLA drops below 300", "100 USD to CAD"</li>
      <li><b>Real estate</b> — "Toronto market", "Mortgage rates", "Payment on 900k with 20% down"</li>
      <li><b>News</b> — "Headlines", "News about the Fed", or just ask about anything ("What's going on with Nvidia?") — I search every news tab for matching stories</li>
      <li><b>Go places</b> — "Open markets", "Open settings"</li>
    </ul>I'll always ask before I change anything.`);
}
function asNavigate(where) {
  const map = { scores: "sports", sports: "sports", weather: "weather", news: "news", market: "markets", markets: "markets", calendar: "calendar", brief: "brief" };
  if (/settings|customize/.test(where)) { asToggle(false); openSettings(); return; }
  if (/alerts/.test(where)) { asToggle(false); toggleBell(true); return; }
  if (/apps/.test(where)) { asToggle(false); matchMedia("(max-width: 680px)").matches ? setView("more") : $("#appsBtn")?.click(); return; }
  const id = map[where];
  asSay(`Opening ${esc(where)}…`, { quiet: true });
  setTimeout(() => { asToggle(false); goToSection(id, "HQ Assistant"); }, 250);
}

// brief
function asBrief() {
  const parts = [];
  const w = data.weather?.find((x) => x.d);
  if (w) { const c = w.d.current, d = w.d.daily; parts.push(`It's <b>${Math.round(c.temperature_2m)}°</b> and ${esc(wmo(c.weather_code)[1].toLowerCase())} in ${esc(w.c.name.split(",")[0])}, with a high of ${Math.round(d.temperature_2m_max[0])}° and low of ${Math.round(d.temperature_2m_min[0])}°${d.precipitation_probability_max?.[0] >= 40 ? ` — <b>${d.precipitation_probability_max[0]}% chance of rain</b>, bring an umbrella` : ""}.`); }
  const al = (data.weather || []).flatMap((x) => (x.alerts || []).map((a) => `${a.event} for ${x.c.name.split(",")[0]}`));
  if (al.length) parts.push(`⚠️ ${esc(al.slice(0, 2).join("; "))}.`);
  const now = new Date(), end = sod(plusDays(now, 1));
  const evs = calEventsBetween(now, end, false).filter((e) => e.end > now);
  if (evs.length) { const n = evs.find((e) => !e.allDay); parts.push(`You have <b>${evs.length} event${evs.length > 1 ? "s" : ""}</b> left today${n ? ` — next is <b>${esc(n.title || "Busy")}</b> at ${hm(n.start)}` : ""}.`); }
  else if ((cfg.calendars || []).length || (cfg.events || []).length) parts.push("Nothing else on your calendar today.");
  const tds = todoList().filter((t) => !t.done && t.due && new Date(t.due) < sod(plusDays(new Date(), 1)));
  if (tds.length) parts.push(`To-do today: ${tds.slice(0, 3).map((t) => `<b>${esc(t.text)}</b>${t.allDay ? "" : ` at ${hm(new Date(t.due))}`}`).join(", ")}${tds.length > 3 ? ` and ${tds.length - 3} more` : ""}.`);
  const games = asMyGames();
  const live = games.filter((x) => x.e.state === "in"), recent = games.filter((x) => x.e.state === "post" && Date.now() - new Date(x.e.date) < 30 * 3600e3), tonight = games.filter((x) => x.e.state === "pre" && sameDay(new Date(x.e.date), now));
  const gl = [...live, ...recent, ...tonight].slice(0, 4);
  if (gl.length) parts.push(gl.map(({ e }) => asGameLine(e)).join(" "));
  const sp = data.quotes?.["^GSPC"], tsx = data.quotes?.["^GSPTSE"];
  if (sp && !sp.error) parts.push(`The S&amp;P 500 is ${sp.pct >= 0 ? "up" : "down"} <b>${fmtNum(Math.abs(sp.pct), 2)}%</b>${tsx && !tsx.error ? ` and the TSX is ${tsx.pct >= 0 ? "up" : "down"} ${fmtNum(Math.abs(tsx.pct), 2)}%` : ""}${marketOpen() ? "" : " (markets closed)"}.`);
  asSay(parts.length ? parts.join("<br><br>") : "I don't have much loaded yet — give it a few seconds and ask again.", { cards: gl.map(({ e, L }) => asGameCard(e, L)).join(""), actions: [asOpen("brief", "Open Your brief")] });
}

// calendar
function asCalendar(q) {
  const now = new Date();
  if (/\bnext (meeting|event|appointment)\b|\bwhen is my next\b/.test(q)) {
    const n = calEventsBetween(now, plusDays(now, 30)).find((e) => !e.allDay && e.start > now && !e.game);
    if (!n) return asSay("I don't see anything coming up in the next 30 days.");
    calUI.list = [n];
    return asSay(`Your next event is <b>${esc(n.title || "Busy")}</b> — ${esc(calDayLabel(n.start))} at ${hm(n.start)} (${untilText(n.start - now)})${placeOf(n) ? `, at ${esc(placeOf(n))}` : ""}.`, { actions: [{ label: "Details", icon: "calendar-days", once: false, run: () => showEvent(n) }, ...(joinLink(n) ? [{ label: "Join", icon: "video", once: false, run: () => window.open(joinLink(n), "_blank") }] : [])] });
  }
  const day = asDay(q), evs = calEventsBetween(day, plusDays(day, 1), false);
  const lbl = calDayLabel(day);
  if (!(cfg.calendars || []).length && !(cfg.events || []).length) return asSay(`Your calendar is empty. Say "Add lunch with Alex Tuesday 12:30", or connect Outlook/Google in Customize → Calendar.`, { actions: [{ label: "Connect a calendar", icon: "link", run: () => { asToggle(false); openSettings("calendar"); } }] });
  if (!evs.length) return asSay(`Nothing on your calendar ${lbl === "Today" || lbl === "Tomorrow" ? lbl.toLowerCase() : `on ${esc(lbl)}`}. 🎉`);
  const list = evs.map((e) => `<li><b>${e.allDay ? "All day" : hm(e.start)}</b> — ${esc(e.title || "Busy")}${placeOf(e) ? ` <small>· ${esc(placeOf(e))}</small>` : ""}</li>`).join("");
  asSay(`${esc(lbl)} you have <b>${evs.length}</b> event${evs.length > 1 ? "s" : ""}:<ul class="as-list">${list}</ul>`, { actions: [{ label: "Open Calendar", icon: "calendar-days", once: false, run: () => { calUI.sel = day; calUI.month = new Date(day.getFullYear(), day.getMonth(), 1); renderCalendar(); asToggle(false); goToSection("calendar", "HQ Assistant"); } }] });
}
function asTodos() {
  const open = todoList().filter((t) => !t.done);
  if (!open.length) return asSay(`Your to-do list is empty. Say "Remind me to call Jen at 4" to add one.`);
  asSay(`You have <b>${open.length}</b> to-do${open.length > 1 ? "s" : ""}:<ul class="as-list">${open.slice(0, 8).map((t) => `<li>${esc(t.text)}${t.due ? ` <small>· ${esc(todoDue(t))}${todoLate(t) ? " (overdue)" : ""}</small>` : ""}</li>`).join("")}</ul>`, { actions: [{ label: "Open to-dos", icon: "square-check", once: false, run: () => { asToggle(false); openTodos(); } }] });
}
function asAddTodo(text) {
  const t = parseTodo(text.replace(/^add (a )?(to-?do|task):?\s*/i, ""));
  if (!t.text) return asSay(`What should I remind you about? For example: "Remind me to call Jen at 4".`);
  const when = t.due ? (t.allDay ? ` for ${esc(calDayLabel(new Date(t.due)))}` : ` — I'll remind you ${esc(calDayLabel(new Date(t.due)))} at ${hm(new Date(t.due))}`) : "";
  asConfirm(`Add <b>${esc(t.text)}</b> to your to-dos${when}?`, "Add to-do", () => {
    const it = addTodo(text.replace(/^add (a )?(to-?do|task):?\s*/i, ""));
    rerenderTodos();
    asSay(`Added ✓${it?.due && !it.allDay ? " Keep Daily HQ open or allow notifications to get the reminder." : ""}`, { actions: [{ label: "Open to-dos", icon: "square-check", once: false, run: () => { asToggle(false); openTodos(); } }] });
  }, "square-check");
}
function asAddEvent(text) {
  const clean = text.replace(/^(please )?(add|put|schedule|book|create|new event|remind me( to| about)?)\s+(an? )?(event |meeting |appointment )?(called |for )?/i, "").replace(/\s+(to|on|in) my calendar\b/i, "").trim();
  if (!clean) return asSay(`What should I add? For example: "Add dentist Nov 12 3pm".`);
  const p = parseQuick(clean, sod(new Date()));
  p.title = p.title.charAt(0).toUpperCase() + p.title.slice(1);
  const when = p.allDay ? `${calDayLabel(p.start)} (all day)` : `${calDayLabel(p.start)} at ${hm(p.start)}–${hm(p.end)}`;
  asConfirm(`Add <b>${esc(p.title)}</b> on ${esc(when)} to your Daily HQ calendar?`, "Add event", () => {
    const ev = { id: `l${Date.now().toString(36)}`, title: p.title, start: p.start.toISOString(), end: p.end.toISOString(), allDay: p.allDay, location: "", notes: "" };
    addLocalEvent(ev);
    asSay(`Added <b>${esc(ev.title)}</b>. Want it in Outlook, Google or your iPhone calendar too?`, { actions: [{ label: "Send to my calendar", icon: "calendar-plus", once: false, run: () => showEvent(ev, true) }] });
  }, "calendar-plus");
}

// weather
function asWeather(q) {
  const ws = (data.weather || []).filter((x) => x.d);
  if (/\badd\b/.test(q) && /\b(weather|city)\b/.test(q)) return asAddCity(q);
  if (!ws.length && (cfg.weather.cities || []).length) return asSay("The forecast is still loading — ask me again in a few seconds.", { actions: [asOpen("weather")] });
  if (!ws.length) return asSay(`You don't have a weather city yet. Say "Add Chicago to weather", or add your city in Customize → Weather.`);
  const w = ws.find((x) => q.includes(x.c.name.split(",")[0].toLowerCase())) || ws[0];
  const day = asDay(q), i = Math.max(0, Math.round((day - sod(new Date())) / 864e5));
  const d = w.d.daily, c = w.d.current, city = esc(w.c.name.split(",")[0]);
  if (/\b(aqi|air quality)\b/.test(q)) return asSay(w.aqi != null ? `Air quality in ${city} is <b>${w.aqi}</b> — ${esc(aqiLabel(w.aqi))}.` : `I don't have air quality for ${city} right now.`);
  if (/\buv\b/.test(q)) return asSay(d.uv_index_max ? `Today's UV index in ${city} peaks at <b>${Math.round(d.uv_index_max[0])}</b> (${esc(uvLabel(d.uv_index_max[0]))}).` : "UV isn't available right now.");
  if (/\b(this week|week|7 day|next few days|weekend)\b/.test(q)) {
    const rows = d.time.slice(0, 7).map((t, k) => `<li><b>${k ? new Date(t + "T12:00").toLocaleDateString([], { weekday: "short" }) : "Today"}</b> ${wmo(d.weather_code[k])[0]} ${Math.round(d.temperature_2m_max[k])}° / ${Math.round(d.temperature_2m_min[k])}°${d.precipitation_probability_max?.[k] >= 30 ? ` · ${d.precipitation_probability_max[k]}% rain` : ""}</li>`).join("");
    return asSay(`The week ahead in ${city}:<ul class="as-list as-wx">${rows}</ul>`, { actions: [asOpen("weather")] });
  }
  if (i >= d.time.length) return asSay(`I only have the forecast for the next ${d.time.length} days.`);
  const pop = d.precipitation_probability_max?.[i] ?? 0, hi = Math.round(d.temperature_2m_max[i]), lo = Math.round(d.temperature_2m_min[i]);
  const desc = wmo(d.weather_code[i])[1].toLowerCase();
  let ans = i === 0 ? `Right now it's <b>${Math.round(c.temperature_2m)}°</b> and ${esc(wmo(c.weather_code)[1].toLowerCase())} in ${city} (feels like ${Math.round(c.apparent_temperature)}°). Today: high ${hi}°, low ${lo}°.` : `${esc(calDayLabel(day))} in ${city}: ${esc(desc)}, high <b>${hi}°</b>, low ${lo}°.`;
  if (/\b(rain|umbrella|wet|shower)\b/.test(q)) ans += pop >= 50 ? ` <b>Yes — ${pop}% chance of rain</b>, take an umbrella. ☔` : pop >= 25 ? ` Maybe — ${pop}% chance of rain.` : ` Rain is unlikely (${pop}%).`;
  else if (/\bsnow\b/.test(q)) ans += /snow/.test(desc) ? " ❄️ Snow is in the forecast." : " No snow in the forecast.";
  else if (/\b(jacket|coat|cold|warm|hot)\b/.test(q)) { const f = cfg.units === "C" ? lo : (lo - 32) * 5 / 9; ans += f < 5 ? " 🧥 Bundle up — it's cold." : f < 14 ? " A jacket is a good idea." : " No jacket needed."; }
  else if (pop >= 40) ans += ` ${pop}% chance of rain.`;
  if (w.alerts?.length) ans += `<br>⚠️ <b>${esc(w.alerts[0].event)}</b> in effect.`;
  asSay(ans, { actions: [asOpen("weather")] });
}
async function asAddCity(q) {
  const name = q.replace(/\b(please|add|put|track|follow|watch|the|city|of|to|my|weather|forecast|for|in)\b/g, " ").replace(/\s+/g, " ").trim();
  if (!name) return asSay(`Which city? For example: "Add Ottawa to weather".`);
  const d = await api(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=3&language=en`);
  const r = (d.results || [])[0];
  if (!r) return asSay(`I couldn't find a city called "${esc(name)}".`);
  const region = r.country_code === "US" || r.country_code === "CA" ? abbrevRegion(r.admin1) : r.country;
  const label2 = [r.name, region].filter(Boolean).join(", ");
  if (cfg.weather.cities.some((c) => c.name === label2)) return asSay(`${esc(label2)} is already in your weather.`);
  asConfirm(`Add <b>${esc(label2)}</b> to your weather?`, "Add city", () => {
    cfg.weather.cities.push({ name: label2, lat: r.latitude, lon: r.longitude }); save(); data.weather = []; refresh(["weather"]);
    asSay(`Added ${esc(label2)}. The forecast will appear in Weather in a moment.`, { actions: [asOpen("weather")] });
  }, "map-pin");
}

// sports
function asMyGames() { return (data.sports || []).flatMap(({ L, events }) => (events || []).filter((e) => e.teams && isMine(L, e)).map((e) => ({ e, L }))); }
function asGameLine(e) {
  const [a, b] = [e.teams.find((t) => t.homeAway === "away"), e.teams.find((t) => t.homeAway === "home")];
  if (!a || !b) return "";
  if (e.state === "in") return `🔴 <b>${esc(a.name)} ${esc(a.score)}, ${esc(b.name)} ${esc(b.score)}</b> (${esc(e.detail)}).`;
  if (e.state === "post") { const [W, Lo] = +a.score > +b.score ? [a, b] : [b, a]; return `The <b>${esc(W.name)}</b> beat the ${esc(Lo.name)} ${esc(W.score)}–${esc(Lo.score)}${/OT|SO/.test(e.detail) ? ` (${esc(e.detail.replace(/^Final\/?/, ""))})` : ""}.`; }
  return `${esc(a.name)} at ${esc(b.name)} ${esc(when(e.date))}${e.broadcasts?.length ? ` on ${esc(e.broadcasts[0])}` : ""}.`;
}
function asGameCard(e, L) { return e.golf || e.cricket || e.list ? "" : gameHTML(e, L.teams || []).replace('class="game', `data-game="${esc(e.id)}" data-path="${esc(LEAGUES[L.key]?.path || "")}" class="game`); }
function asFindTeams(q) {
  const words = q.replace(/\b(the|did|do|does|when|what|is|are|was|were|score|scores|play|plays|playing|game|games|next|tonight|today|tomorrow|win|won|lose|lost|beat|match|of|in|my|team|teams|how|last|night|yesterday|time|at|vs|versus|and|against|who|schedule|where|can|i|watch|stream|channel|on|tv|it|doing|going|result|results)\b/g, " ").replace(/\s+/g, " ").trim();
  if (!words) return [];
  const sporty = /\b(play|plays|playing|game|games|score|scores|win|won|lose|lost|beat|next|tonight|schedule|watch|channel|vs|versus|standings?)\b/.test(q); // city names count only in sports questions
  const hits = [];
  for (const { L, events } of data.sports || []) for (const e of events || []) for (const t of e.teams || []) {
    const names = [t.name, t.abbr, t.full, sporty && t.loc].filter(Boolean).map((x) => x.toLowerCase());
    if (names.some((n) => n === words || (words.length > 3 && (n.includes(words) || words.includes(n) && n.length > 3)))) hits.push({ e, L, t });
  }
  return hits;
}
function asSports(q) {
  const hits = asFindTeams(q);
  const myQ = /\b(my teams?|our)\b/.test(q) || !hits.length;
  const now = Date.now();
  let pool = myQ ? asMyGames() : hits.map(({ e, L }) => ({ e, L }));
  pool = pool.filter((x, i, arr) => arr.findIndex((y) => y.e.id === x.e.id) === i);
  if (!pool.length) {
    if (!myQ) return;
    return asSay(`I don't see games for your teams in the past or next week. You can follow teams with "Follow the Raptors".`);
  }
  let pick;
  if (/\b(next|when|tonight|tomorrow|play)\b/.test(q) && !/\b(won|win|lose|lost|beat|score)\b/.test(q)) pick = pool.filter((x) => x.e.state !== "post").sort((a, b) => new Date(a.e.date) - new Date(b.e.date));
  else if (/\b(won|win|lose|lost|beat|last|yesterday|score|result)\b/.test(q)) pick = [...pool.filter((x) => x.e.state === "in"), ...pool.filter((x) => x.e.state === "post").sort((a, b) => new Date(b.e.date) - new Date(a.e.date))];
  else pick = [...pool.filter((x) => x.e.state === "in"), ...pool.filter((x) => x.e.state === "post" && now - new Date(x.e.date) < 36e5 * 36), ...pool.filter((x) => x.e.state === "pre").sort((a, b) => new Date(a.e.date) - new Date(b.e.date))];
  if (!myQ) { const seen = new Set(); pick = pick.filter((x) => { const k = x.L.key + "|" + x.e.teams.find((t) => hits.some((h) => h.t.abbr === t.abbr && h.e.id === x.e.id))?.abbr; if (seen.has(k)) return false; seen.add(k); return true; }); }
  if (/\b(tonight|today)\b/.test(q) && !/\b(won|win|lose|lost|beat|score|result)\b/.test(q)) {
    const today = pick.filter((x) => sameDay(new Date(x.e.date), new Date()) && x.e.state !== "post");
    if (!today.length) { const nx = pool.filter((x) => x.e.state === "pre").sort((a, b) => new Date(a.e.date) - new Date(b.e.date))[0]; return asSay(`No games ${myQ ? "for your teams " : ""}tonight.${nx ? ` Next up: ${asGameLine(nx.e)}` : ""}`, { cards: nx ? asGameCard(nx.e, nx.L) : "" }); }
    pick = today;
  }
  if (!pick.length && /\b(won|win|lose|lost|beat|score|result)\b/.test(q)) {
    const nx = pool.filter((x) => x.e.state === "pre").sort((a, b) => new Date(a.e.date) - new Date(b.e.date)).slice(0, 2);
    if (nx.length) return asSay(`That game hasn't started yet — ${nx.map(({ e }) => asGameLine(e)).join(" ")}`, { cards: nx.map(({ e, L }) => asGameCard(e, L)).join(""), actions: [asOpen("sports", "Open Scores")] });
  }
  pick = pick.slice(0, myQ ? 4 : 2);
  if (!pick.length) return asSay("No games found for that.");
  asSay(pick.map(({ e }) => asGameLine(e)).join(" "), { cards: pick.map(({ e, L }) => asGameCard(e, L)).join(""), actions: [asOpen("sports", "Open Scores")] });
}
function asWatch(q) {
  const hits = asFindTeams(q);
  let pool = hits.length ? hits.map(({ e, L }) => ({ e, L })) : asMyGames();
  pool = pool.filter((x, i, arr) => arr.findIndex((y) => y.e.id === x.e.id) === i && x.e.state !== "post").sort((a, b) => (a.e.state === "in" ? -1 : 0) - (b.e.state === "in" ? -1 : 0) || new Date(a.e.date) - new Date(b.e.date)).slice(0, hits.length ? 2 : 3);
  if (!pool.length) return asSay(hits.length ? "I don't see an upcoming game for that team this week." : "I don't see any upcoming games for your teams. Ask about a team, like \"Where can I watch the Leafs?\"");
  const line = ({ e }) => {
    const nets = watchLinks(e.broadcasts), g = asGameLine(e).replace(/ on [^.]+\.$/, ".");
    return nets.length ? `${g} Watch on <b>${nets.map((w) => esc(w.url ? w.app : w.net)).join(", ")}</b>.` : `${g} No TV listed yet.`;
  };
  const links = pool.flatMap(({ e }) => watchLinks(e.broadcasts)).filter((w, i, a) => w.url && a.findIndex((x) => x.app === w.app) === i).slice(0, 4);
  asSay(pool.map(line).join("<br>") + (links.length ? `<div class="watch-chips as-watch">${links.map((w) => `<a class="watch-chip" href="${esc(w.url)}" target="_blank" rel="noopener">${ic("play", "xs")}${esc(w.app)}</a>`).join("")}</div><small class="as-hint">Opens the app if it's on your phone.</small>` : ""),
    { spoken: pool.map(line).join(" "), cards: pool.map(({ e, L }) => asGameCard(e, L)).join("") });
}
function asStandings(q) {
  const key = Object.keys(LEAGUES).find((k) => q.includes(k) || q.includes(LEAGUES[k].name.toLowerCase())) || cfg.sports.leagues.find((l) => !LEAGUES[l.key]?.kind)?.key;
  if (!key || LEAGUES[key].kind) return asSay(`Which league? For example "NHL standings".`);
  asSay(`Opening ${esc(LEAGUES[key].name)} standings…`, { quiet: true });
  showStandings(key);
}
async function asTeamIndex() {
  if (AS.teamIdx) return AS.teamIdx;
  const keys = Object.keys(LEAGUES).filter((k) => !LEAGUES[k].kind);
  const lists = await Promise.all(keys.map(async (k) => { try { return (await fetchTeams(LEAGUES[k].path)).map((t) => ({ ...t, key: k })); } catch { return []; } }));
  return (AS.teamIdx = lists.flat());
}
async function asFollow(name) {
  name = name.replace(/\b(team|please|to my teams|the)\b/g, " ").replace(/\s+/g, " ").trim();
  if (!name || name.length < 2) return false;
  const idx = await asTeamIndex();
  const n = name.toLowerCase();
  const cands = idx.filter((t) => [t.name, t.short, t.abbr].filter(Boolean).some((x) => x.toLowerCase() === n || (n.length > 3 && x.toLowerCase().includes(n))));
  if (!cands.length) return false;
  const leagueHint = Object.keys(LEAGUES).find((k) => n.includes(k));
  const t = cands.find((c) => c.key === leagueHint) || cands.find((c) => cfg.sports.leagues.some((l) => l.key === c.key)) || cands[0];
  const L = cfg.sports.leagues.find((l) => l.key === t.key);
  if (L?.teams?.includes(t.abbr)) { asSay(`You already follow the ${esc(t.name)}.`); return true; }
  asConfirm(`Follow the <b>${esc(t.name)}</b> (${esc(LEAGUES[t.key].name)})?${L ? "" : ` I'll add ${esc(LEAGUES[t.key].name)} to your leagues too.`}`, "Follow", () => {
    let lg = cfg.sports.leagues.find((l) => l.key === t.key);
    if (!lg) { lg = { key: t.key, teams: [], showAll: false }; cfg.sports.leagues.push(lg); }
    lg.teams = [...(lg.teams || []), t.abbr];
    save(); refresh(["sports"]); queueTeamFeeds();
    asSay(`Done — you're following the ${esc(t.name)}. Their games will show in Scores and Your brief.`, { actions: [asOpen("sports", "Open Scores")] });
  }, "plus");
  return true;
}
function asUnfollow(name) {
  const n = name.toLowerCase().replace(/^the /, "");
  for (const L of cfg.sports.leagues) {
    const ab = (L.teams || []).find((a) => a.toLowerCase() === n) || (L.teams || []).find((a) => (data.sports || []).some(({ events }) => (events || []).some((e) => (e.teams || []).some((t) => t.abbr === a && (t.name || "").toLowerCase().includes(n)))));
    if (ab) return asConfirm(`Stop following <b>${esc(ab)}</b> in ${esc(LEAGUES[L.key].name)}?`, "Unfollow", () => { L.teams = L.teams.filter((x) => x !== ab); save(); refresh(["sports"]); asSay(`Unfollowed ${esc(ab)}.`); }, "x");
  }
  asSay(`I couldn't find "${esc(name)}" among the teams you follow.`);
}

// markets
const AS_INDEX = { "s&p": "^GSPC", "s&p 500": "^GSPC", sp500: "^GSPC", dow: "^DJI", "dow jones": "^DJI", nasdaq: "^IXIC", tsx: "^GSPTSE", "russell": "^RUT", vix: "^VIX", gold: "GC=F", oil: "CL=F", bitcoin: "BTC-USD", btc: "BTC-USD", ethereum: "ETH-USD", "loonie": "CAD=X", "canadian dollar": "CAD=X" };
async function asQuote(sym) {
  if (data.quotes?.[sym] && !data.quotes[sym].error) return data.quotes[sym];
  const d = await api(`/api/quotes?s=${encodeURIComponent(sym)}`);
  const q = d.quotes?.[0];
  if (q && !q.error) { data.quotes[q.symbol] = q; return q; }
  return null;
}
async function asSymbolFrom(q) {
  for (const [k, v] of Object.entries(AS_INDEX)) if (new RegExp(`\\b${k.replace(/[&^$.]/g, "\\$&")}\\b`).test(q)) return v;
  const m = q.match(/\$([a-z.]{1,8})\b/) || q.match(/\b(?:price of|quote for|quote|how(?:'s| is)|is)\s+([a-z.^=-]{1,10})\b/) || q.match(/^([a-z.^=-]{1,6})(?: (?:price|stock|quote))?$/) || q.match(/\b([a-z.]{1,6}) (?:price|stock|shares|quote)\b/);
  if (m && !/^(the|a|my|stock|market|markets|doing|it)$/.test(m[1])) return m[1].toUpperCase();
  const name = q.replace(/\b(price|of|quote|stock|shares|how|is|doing|trading|today|the|what's|whats|what|for)\b/g, " ").trim();
  if (name.length > 2) { try { const s = await api(`/api/quotes?search=${encodeURIComponent(name)}`); return s.results?.[0]?.symbol || s.quotes?.[0]?.symbol || null; } catch {} }
  return null;
}
async function asMarkets(q) {
  if (/\b(markets?|stocks?) (today|doing)\b|^how (are|is) (the )?(markets?|stocks?)|^markets?$|\bmarket (update|summary)\b/.test(q)) {
    const syms = ["^GSPC", "^DJI", "^IXIC", "^GSPTSE"];
    const qs = (await Promise.all(syms.map((s) => asQuote(s).catch(() => null)))).filter(Boolean);
    if (!qs.length) return asSay("Market data isn't loaded yet — try again in a moment.");
    const line = qs.map((x) => `${esc(label(x.symbol))} <b class="${x.pct >= 0 ? "up" : "down"}">${x.pct >= 0 ? "▲" : "▼"} ${fmtNum(Math.abs(x.pct), 2)}%</b>`).join(" · ");
    const movers = cfg.markets.groups.flatMap((g) => g.symbols).map((s) => data.quotes[s]).filter((x) => x && !x.error && x.pct != null && !/^\^/.test(x.symbol)).sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct)).slice(0, 3);
    return asSay(`${marketOpen() ? "Markets right now" : "At the last close"}: ${line}.${movers.length ? `<br>Biggest movers on your boards: ${movers.map((x) => `${esc(label(x.symbol))} ${x.pct >= 0 ? "+" : "−"}${fmtNum(Math.abs(x.pct), 1)}%`).join(", ")}.` : ""}`, { actions: [asOpen("markets")] });
  }
  const sym = await asSymbolFrom(q);
  if (!sym) return asFallback(q);
  const x = await asQuote(sym);
  if (!x) return asSay(`I couldn't find a quote for "${esc(sym)}".`);
  const onBoard = cfg.markets.groups.some((g) => g.symbols.includes(x.symbol));
  asSay(`<b>${esc(x.name || label(x.symbol))}</b> (${esc(label(x.symbol))}) is at <b>${fmtNum(x.price, priceDigits(x.price))}</b>, ${x.pct >= 0 ? "up" : "down"} <b class="${x.pct >= 0 ? "up" : "down"}">${fmtNum(Math.abs(x.pct), 2)}%</b> today${marketOpen() ? "" : " (last close)"}.`, { cards: quoteTile(x.symbol), actions: [...(onBoard ? [] : [{ label: "Add to my board", icon: "plus", run: () => asAddStock(`add ${x.symbol}`) }]), { label: "Set a price alert", icon: "bell", once: false, run: () => { $("#asInput").value = `Alert me if ${label(x.symbol)} drops below ${Math.round(x.price * 0.95)}`; $("#asInput").focus(); } }] });
}
async function asAddStock(q) {
  const sym = await asSymbolFrom(q.replace(/\b(add|to|my|watchlist|ticker|board|markets?|please|put|on)\b/g, " ").replace(/\s+/g, " ").trim());
  if (!sym) return asSay(`Which stock? For example "Add AAPL to my watchlist".`);
  const x = await asQuote(sym);
  if (!x) return asSay(`I couldn't find "${esc(sym)}".`);
  const G = cfg.markets.groups;
  const g = G.find((gr) => /watch|stocks|compan/i.test(gr.name)) || G[G.length - 1];
  if (!g) return asSay("You don't have a market board yet — create one in Customize → Markets.");
  if (g.symbols.includes(x.symbol)) return asSay(`${esc(label(x.symbol))} is already on your ${esc(g.name)} board.`);
  asConfirm(`Add <b>${esc(x.name || x.symbol)}</b> (${esc(x.symbol)}) to your <b>${esc(g.name)}</b> board?`, "Add", () => { g.symbols.push(x.symbol); save(); refresh(["markets"]); asSay(`Added ${esc(label(x.symbol))} to ${esc(g.name)}.`, { actions: [asOpen("markets")] }); }, "plus");
}
async function asPriceAlert(m) {
  const sym = (await asSymbolFrom(m[3])) || m[3].toUpperCase();
  const x = await asQuote(sym);
  if (!x) return asSay(`I couldn't find "${esc(m[3])}".`);
  const dir = /above|over/.test(m[5]) ? "above" : "below", v = +m[6];
  asConfirm(`Alert you when <b>${esc(label(x.symbol))}</b> goes <b>${dir} ${fmtNum(v, 2)}</b>? It's at ${fmtNum(x.price, priceDigits(x.price))} now.`, "Set alert", () => {
    cfg.alerts ||= {}; cfg.alerts.prices ||= [];
    cfg.alerts.prices.push({ symbol: x.symbol, [dir]: v }); save();
    if (!cfg.markets.groups.some((g) => g.symbols.includes(x.symbol))) asSay(`Alert set. Note: I check prices for symbols on your boards — say "Add ${esc(label(x.symbol))} to my watchlist" so I can watch it.`);
    else asSay(`Alert set — I'll notify you when ${esc(label(x.symbol))} goes ${dir} ${fmtNum(v, 2)}.`);
  }, "bell");
}
async function asConvert(m) {
  const amt = +m[1].replace(",", "."), from = /cad|canad/.test(m[2]) ? "CAD" : "USD", to = /cad|canad/.test(m[4]) ? "CAD" : "USD";
  if (from === to) return asSay("Those are the same currency 🙂");
  const fx = await asQuote("CAD=X");
  if (!fx) return asSay("I couldn't get the exchange rate right now.");
  const out = from === "USD" ? amt * fx.price : amt / fx.price;
  asSay(`<b>${fmtNum(amt, 2)} ${from}</b> ≈ <b>${fmtNum(out, 2)} ${to}</b> <small>(1 USD = ${fmtNum(fx.price, 4)} CAD)</small>.`);
}

// real estate
function asRates(q) {
  const S = data.rates?.series;
  const go = { label: "Open mortgage desk", icon: "calculator", once: false, run: () => { cfg.markets.tab = `re:${reDefaults().country}`; save(); renderMarkets(true); asToggle(false); goToSection("markets", "HQ Assistant"); } };
  const pay = q.match(/(?:payment|afford|mortgage)\D*?\$?(\d+(?:\.\d+)?)\s*(k|m|thousand|million)?\b(?:.*?(\d{1,2})\s*%\s*down)?/);
  if (pay && /payment|monthly|cost/.test(q)) {
    let price = +pay[1] * (/^m|million/.test(pay[2] || "") ? 1e6 : /^k|thousand/.test(pay[2] || "") ? 1e3 : 1);
    if (price < 1000) price *= 1000;
    const md = { ...mortgageDefaults(), price, downPct: pay[3] ? +pay[3] : mortgageDefaults().downPct, rate: "" };
    const r = calcMortgage(md);
    return asSay(`On a <b>$${fmtNum(price, 0)}</b> home with ${md.downPct}% down at ${fmtNum(r.rate, 2)}% over ${md.years} years: about <b>$${fmtNum(r.monthlyEq, 0)}/month</b>${r.insurance ? ` (includes $${fmtNum(r.insurance, 0)} mortgage insurance)` : ""}. ${md.country === "CA" ? `To qualify you'd be tested at ${fmtNum(r.qualRate, 2)}%.` : ""}${r.ltt ? ` Ontario land transfer tax ≈ $${fmtNum(r.ltt, 0)}.` : ""}`, { actions: [go] });
  }
  if (!S) { loadRates().then(() => data.rates?.series && asRates(q)); return asSay("Getting the latest rates…", { quiet: true }); }
  const f = (k) => S[k] ? `${esc(S[k].label)} <b>${S[k].value.toFixed(2)}%</b>` : "";
  const ca = ["ca_overnight", "ca_prime", "ca_5y_posted"].map(f).filter(Boolean).join(" · ");
  const us = ["us_30y", "us_15y", "us_fedfunds"].map(f).filter(Boolean).join(" · ");
  asSay(`${ca ? `🇨🇦 ${ca}.<br>Stress test: the higher of 5.25% or your rate + 2%.<br>` : ""}${us ? `🇺🇸 ${us}.` : ""}<br><small class="as-hint">Try "Payment on 900k with 20% down".</small>`, { actions: [go] });
}
function asRealEstate(q) {
  const areas = [...Object.keys(RE_LOCAL), ...Object.keys(RE_ALIAS)];
  const hit = areas.sort((a, b) => b.length - a.length).find((a) => q.includes(a.toLowerCase()));
  const loc = hit ? reLocal(hit) : null;
  if (loc) {
    const tiles = loc.tiles.slice(0, 4).map(([l, v, s]) => `<li><b>${esc(l)}:</b> ${esc(v)} <small>${esc(s)}</small></li>`).join("");
    return asSay(`<b>${esc(loc.name)}</b> — ${esc(loc.assoc)}, ${esc(loc.period)}:<ul class="as-list">${tiles}</ul>${esc(loc.summary)}`, { actions: [{ label: "Open real estate", icon: "building-2", once: false, run: () => { cfg.markets.tab = `re:${/new jersey|realtors® \(nj|monmouth/i.test(loc.assoc + loc.name) ? "US" : "CA"}`; marketREArea[/new jersey|monmouth/i.test(loc.assoc + loc.name) ? "US" : "CA"] = hit; save(); renderMarkets(true); asToggle(false); goToSection("markets", "HQ Assistant"); } }, { label: "Source", icon: "external-link", once: false, run: () => window.open(loc.source, "_blank") }] });
  }
  const c = /\b(us|u\.s\.|usa|america|american|nar)\b/.test(q) ? "US" : /\b(canada|canadian|crea)\b/.test(q) ? "CA" : reDefaults().country;
  const s = RE_SNAPSHOT[c];
  asSay(`${RE_MARKETS[c].flag} National (${esc(s.source[0])}, ${esc(s.period)}):<ul class="as-list">${s.tiles.slice(0, 4).map(([l, v, sub]) => `<li><b>${esc(l)}:</b> ${esc(v)} <small>${esc(sub)}</small></li>`).join("")}</ul><small class="as-hint">Ask about a local market, e.g. "Mississauga market" or "Hamilton market".</small>`);
}

// news — searches every headline Daily HQ has: all news tabs (loading any not fetched yet), saved stories and real-estate feeds
const AS_STOP = new Set(("a an and any are about after again all also am anything as at be been before being but by can could did do does doing done for from get got had has have how i if in into is it its just know latest let like me more most my new news newest no not now of off on or our out over please read recent recently say see show should so some stories story tell than that the their them then there these they this those to today todays tonight up us was we were what whats when where which while who whom why will with would you your yesterday week weekend happened happening happen going on update updates headline headlines article articles info information find look search anything something everything give " +
  "score scores game games play playing played win won lose lost beat match last night next tonight price prices stock stocks doing trading quote markets market how's what's").split(" "));
const asStem = (w) => w.replace(/'s$/, "").replace(/(?<=[a-z]{2})ies$/, "y").replace(/(?<=[a-z]{3})(ing|ed)$/, "").replace(/(?<=[a-z]{3})s$/, "");
function asKeywords(q) {
  return [...new Set(q.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9&.' -]/g, " ").split(/\s+/).map((w) => w.replace(/^[.'-]+|[.'-]+$/g, "")).filter((w) => w && (w.length > 1 || /\d/.test(w)) && !AS_STOP.has(w)).map(asStem).filter(Boolean))];
}
function asNewsPool() {
  const pool = [], seen = new Set();
  const add = (i, tab, tabId) => { if (!i?.title) return; const k = i.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60); if (seen.has(k)) return; seen.add(k); pool.push({ ...i, tab, tabId }); };
  for (const c of cfg.news.categories) for (const i of data.news?.[c.id]?.items || []) add(i, c.name, c.id);
  for (const i of cfg.saved || []) add(i, "Saved", "__saved");
  for (const [k, d] of Object.entries(data.reSub || {})) for (const i of d.items || []) add(i, `Real estate · ${k.split("|")[1] || ""}`.trim(), "realestate");
  return pool;
}
async function asEnsureNews() {
  const missing = cfg.news.categories.filter((c) => c.on && c.id !== "realestate" && !data.news?.[c.id]?.items?.length);
  if (!missing.length) return;
  await Promise.race([Promise.all(missing.map((c) => loadCategory(c).catch(() => {}))), new Promise((r) => setTimeout(r, 6000))]);
}
function asNewsSearch(q, { limit = 5, strict = false } = {}) {
  const kws = asKeywords(q);
  if (!kws.length) return { kws, items: [] };
  const phrase = kws.join(" ");
  const need = strict ? Math.max(1, Math.ceil(kws.length * 0.6)) : Math.max(1, Math.ceil(kws.length / 2));
  const wordsOf = (s) => (s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9&.' -]/g, " ").split(/\s+/).map((w) => asStem(w.replace(/^[.'-]+|[.'-]+$/g, "")));
  const scored = asNewsPool().map((i) => {
    const tw = new Set(wordsOf(i.title)), dw = new Set(wordsOf(i.desc)), tl = i.title.toLowerCase();
    let score = 0, hits = 0, titleHits = 0;
    for (const k of kws) {
      const inT = tw.has(k) || (k.length > 3 && tl.includes(k)), inD = dw.has(k);
      if (inT) { score += 3; titleHits++; } else if (inD) score += 1;
      if (inT || inD) hits++;
    }
    if (kws.length > 1 && tl.includes(phrase)) score += 4;
    return { i, score, hits, titleHits };
  }).filter((x) => x.titleHits > 0 && x.hits >= need);
  scored.sort((a, b) => b.score - a.score || (b.i.ts || 0) - (a.i.ts || 0));
  return { kws, items: scored.slice(0, limit).map((x) => x.i) };
}
function asNewsCards(items) {
  return `<div class="as-news">${items.map((i) => `<a href="${esc(i.link)}" target="_blank" rel="noopener">${thumbHTML(i)}<span><b>${esc(i.title)}</b><small>${i.tab ? `${esc(i.tab)} · ` : ""}${esc(i.source || "")}${i.ts ? ` · ${ago(i.ts)}` : ""}</small></span></a>`).join("")}</div>`;
}
function asOpenNewsAction(items, kws) {
  const tabId = items[0]?.tabId;
  if (!tabId) return [];
  return [{ label: `Open in News${items[0].tab ? ` · ${items[0].tab.split(" · ")[0]}` : ""}`, icon: "newspaper", once: false, run: () => {
    activeNews = tabId; newsFilter = tabId === "__saved" || tabId === "realestate" ? "" : (kws.slice().sort((a, b) => b.length - a.length)[0] || ""); newsSource[tabId] = "";
    renderNews(); asToggle(false); goToSection("news", "HQ Assistant");
  } }];
}
async function asNews(q) {
  await asEnsureNews();
  const { kws, items: hits } = asNewsSearch(q);
  const topic = kws.join(" ");
  let items = hits, fromWeb = false;
  if (topic && !items.length) {
    try { items = parseFeed(await api(`/api/feed?url=${encodeURIComponent(`https://news.google.com/rss/search?q=${encodeURIComponent(topic)}&hl=en-US&gl=US&ceid=US:en`)}`, true), { name: "Google News" }).slice(0, 5); fromWeb = true; } catch { items = []; }
  }
  if (!topic) { const c = cfg.news.categories.find((c) => c.on && data.news?.[c.id]?.items?.length); items = (c ? data.news[c.id].items : []).slice(0, 5).map((i) => ({ ...i, tab: c.name, tabId: c.id })); }
  if (!items.length) return asSay(`I couldn't find news${topic ? ` about "${esc(topic)}"` : ""}.`);
  const head = !topic ? "Top headlines" : fromWeb ? `Nothing in your news tabs mentions <b>${esc(topic)}</b>, so here's the latest from Google News` : `From your news tabs — <b>${esc(topic)}</b>`;
  asSay(`${head}:`, { spoken: items.slice(0, 3).map((i) => i.title).join(". "), cards: asNewsCards(items), actions: fromWeb ? [] : asOpenNewsAction(items, kws) });
  setTimeout(fillArticleImages, 50);
}
// after answering a sports / markets / real-estate question, show matching headlines from the news tabs
async function asRelatedNews(q) {
  const { kws, items } = asNewsSearch(q, { limit: 3, strict: true });
  if (!kws.length || !items.length) return;
  asSay(`Related in your news:`, { quiet: true, cards: asNewsCards(items), actions: asOpenNewsAction(items, kws) });
  setTimeout(fillArticleImages, 50);
}

// fallback: try teams / stocks, then point to help
async function asFallback(q) {
  const hits = asFindTeams(q);
  if (hits.length) { await asSports(q); return asRelatedNews(q); }
  await asEnsureNews();
  const found = asNewsSearch(q);
  if (found.items.length) {
    asSay(`I found this in your news${found.kws.length ? ` for <b>${esc(found.kws.join(" "))}</b>` : ""}:`, { spoken: found.items.slice(0, 3).map((i) => i.title).join(". "), cards: asNewsCards(found.items), actions: asOpenNewsAction(found.items, found.kws) });
    setTimeout(fillArticleImages, 50);
    return;
  }
  if (/^[a-z.]{1,6}$/.test(q)) { const x = await asQuote(q.toUpperCase()).catch(() => null); if (x) return asMarkets(q); }
  if (/^(follow|add) /.test(q) && (await asFollow(q.replace(/^(follow|add) /, "")))) return;
  const kws = asKeywords(q);
  if (kws.length && kws.length <= 6) {
    try {
      const items = parseFeed(await api(`/api/feed?url=${encodeURIComponent(`https://news.google.com/rss/search?q=${encodeURIComponent(kws.join(" "))}&hl=en-US&gl=US&ceid=US:en`)}`, true), { name: "Google News" }).slice(0, 5);
      if (items.length) { asSay(`Here's the latest I could find on <b>${esc(kws.join(" "))}</b>:`, { spoken: items.slice(0, 3).map((i) => i.title).join(". "), cards: asNewsCards(items) }); setTimeout(fillArticleImages, 50); return; }
    } catch {}
  }
  asSay(`I'm not sure how to help with that yet. I work best with things Daily HQ knows about — your brief, calendar, scores, weather, markets, real estate and news.`, { actions: [{ label: "What can you do?", icon: "sparkles", run: () => asHelp() }] });
}

asInit();

// Phone: hide the floating assistant button while scrolling down so it never covers results; show it again on scroll up or when scrolling stops.
(() => {
  let lastY = scrollY, t;
  addEventListener("scroll", () => {
    const y = scrollY;
    if (Math.abs(y - lastY) > 6) document.body.classList.toggle("scroll-down", y > lastY && y > 120);
    lastY = y;
    clearTimeout(t);
    t = setTimeout(() => document.body.classList.remove("scroll-down"), 1400);
  }, { passive: true });
})();
