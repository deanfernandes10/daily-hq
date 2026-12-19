import { liveInvite } from "../lib/invite.mts";

// Dean's job search at a glance, read from Executive Search (read-only, owner invite only).
// POST /api/jobsearch { code } -> { active, interviewing, interviews[], followUps[], followUpCount, overdue }
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const BASE = process.env.EXEC_SEARCH_URL || "https://dean-executive-search.netlify.app";
let cache: { at: number; body: unknown } | null = null;

export default async (req: Request) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const body = await req.json().catch(() => ({}));
  const inv = await liveInvite(body?.code);
  if (!inv?.owner) return json({ error: "Not available" }, 403);
  const token = process.env.EXEC_SEARCH_TOKEN;
  if (!token) return json({ error: "not_connected" }, 503);
  if (cache && Date.now() - cache.at < 5 * 60e3 && !body?.refresh) return json(cache.body);
  try {
    const r = await fetch(`${BASE}/api/daily-summary`, { headers: { "x-api-key": token }, signal: AbortSignal.timeout(9000) });
    if (!r.ok) return json({ error: `Executive Search ${r.status}` }, 502);
    const d = await r.json();
    cache = { at: Date.now(), body: d };
    return json(d);
  } catch {
    return json({ error: "Executive Search didn't answer" }, 502);
  }
};
export const config = { path: "/api/jobsearch" };
