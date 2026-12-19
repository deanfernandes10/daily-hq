import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
import { generateVapidKeys, sendPush, type PushSub, type VapidKeys } from "./webpush.mts";

// Morning brief push notifications: device subscriptions + the daily message.
export const briefStore = () => getStore({ name: "dailyhq-brief", consistency: "strong" });
export const subKey = (endpoint: string) => "sub/" + crypto.createHash("sha1").update(endpoint).digest("hex");
export type Prefs = {
  time: string; tz: string; name?: string; units?: "F" | "C";
  city?: { name: string; lat: number; lon: number } | null;
  teams?: { path: string; abbr: string }[];
  todos?: { text: string; due: string | null; allDay?: boolean }[];
};
export type SubRec = { sub: PushSub; prefs: Prefs; code: string; lastSent?: string; updated: number };

export async function vapidKeys(): Promise<VapidKeys> {
  const pub = (process.env.VAPID_PUBLIC_KEY || "").trim(), priv = (process.env.VAPID_PRIVATE_KEY || "").trim();
  if (pub && priv) return { publicKey: pub, privateKey: priv };
  const s = briefStore();
  const have = (await s.get("vapid", { type: "json" }).catch(() => null)) as VapidKeys | null;
  if (have?.publicKey) return have;
  const k = generateVapidKeys();
  await s.setJSON("vapid", k);
  return k;
}

// Local date "YYYY-MM-DD" and minutes since midnight in a time zone
export function localNow(tz: string, d = new Date()) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz || "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(d).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, mins: +p.hour * 60 + +p.minute };
}
const WMO: Record<number, string> = { 0: "clear", 1: "mostly clear", 2: "partly cloudy", 3: "overcast", 45: "fog", 48: "fog", 51: "drizzle", 53: "drizzle", 55: "drizzle", 61: "light rain", 63: "rain", 65: "heavy rain", 66: "freezing rain", 67: "freezing rain", 71: "light snow", 73: "snow", 75: "heavy snow", 77: "snow", 80: "showers", 81: "showers", 82: "heavy showers", 85: "snow showers", 86: "snow showers", 95: "thunderstorms", 96: "thunderstorms", 99: "thunderstorms" };

async function weatherLine(p: Prefs) {
  if (!p.city) return "";
  const F = p.units !== "C";
  const u = new URL("https://api.open-meteo.com/v1/forecast");
  Object.entries({ latitude: p.city.lat, longitude: p.city.lon, timezone: "auto", forecast_days: 1, daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max", temperature_unit: F ? "fahrenheit" : "celsius" }).forEach(([k, v]) => u.searchParams.set(k, String(v)));
  const d = (await (await fetch(u, { signal: AbortSignal.timeout(6000) })).json()).daily;
  const pop = d.precipitation_probability_max?.[0] ?? 0;
  return `${p.city.name.split(",")[0]}: ${Math.round(d.temperature_2m_max[0])}°/${Math.round(d.temperature_2m_min[0])}°, ${WMO[d.weather_code[0]] || "mixed"}${pop >= 40 ? ` · ${pop}% rain` : ""}`;
}
async function gamesLines(p: Prefs, date: string) {
  const byPath = new Map<string, string[]>();
  for (const t of p.teams || []) byPath.set(t.path, [...(byPath.get(t.path) || []), t.abbr]);
  const out: string[] = [];
  await Promise.all([...byPath].map(async ([path, abbrs]) => {
    try {
      const d = await (await fetch(`https://site.api.espn.com/apis/site/v2/sports/${path}/scoreboard?dates=${date.replace(/-/g, "")}`, { signal: AbortSignal.timeout(6000) })).json();
      for (const e of d.events || []) {
        const c = e.competitions?.[0]; const teams = c?.competitors || [];
        if (!teams.some((t: any) => abbrs.includes(t.team?.abbreviation))) continue;
        const a = teams.find((t: any) => t.homeAway === "away"), h = teams.find((t: any) => t.homeAway === "home");
        const time = new Date(e.date).toLocaleTimeString("en-US", { timeZone: p.tz, hour: "numeric", minute: "2-digit" });
        const tv = (c.broadcasts || []).flatMap((b: any) => b.names || [])[0];
        out.push(`${a?.team?.shortDisplayName} @ ${h?.team?.shortDisplayName} ${time}${tv ? ` (${tv})` : ""}`);
      }
    } catch {}
  }));
  return out;
}
export async function composeBrief(p: Prefs) {
  const { date } = localNow(p.tz);
  const [wx, games] = await Promise.all([weatherLine(p).catch(() => ""), gamesLines(p, date)]);
  const todos = (p.todos || []).filter((t) => t.due && t.due.slice(0, 10) <= date).map((t) => t.text);
  const parts = [wx, games.length ? `🏒 ${games.slice(0, 3).join(" · ")}` : "", todos.length ? `✅ ${todos.length} to-do${todos.length > 1 ? "s" : ""}: ${todos.slice(0, 2).join(", ")}${todos.length > 2 ? "…" : ""}` : ""].filter(Boolean);
  return { title: `☀️ Good morning${p.name ? `, ${p.name.split(" ")[0]}` : ""}`, body: parts.join("\n") || "Your Daily HQ brief is ready.", url: "/?brief", tag: `brief-${date}` };
}
export async function sendBrief(rec: SubRec) {
  const msg = await composeBrief(rec.prefs);
  return sendPush(rec.sub, msg, await vapidKeys());
}
