import { liveInvite } from "../lib/invite.mts";
import { briefStore, sendBrief, subKey, vapidKeys, type SubRec } from "../lib/brief.mts";

// Morning brief notifications.
//   GET  /api/brief-push?a=key                          -> { publicKey }
//   POST { action: "save", code, sub, prefs }           -> turn on / update this device
//   POST { action: "off", endpoint }                    -> turn off this device
//   POST { action: "test", code, endpoint }             -> send the brief now
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export default async (req: Request) => {
  if (req.method === "GET") return json({ publicKey: (await vapidKeys()).publicKey });
  const b = await req.json().catch(() => ({} as any));
  const s = briefStore();
  if (b.action === "off") { if (b.endpoint) await s.delete(subKey(String(b.endpoint))); return json({ ok: true }); }
  const inv = await liveInvite(b.code);
  if (!inv) return json({ error: "Invite not valid" }, 403);
  if (b.action === "save") {
    const sub = b.sub, p = b.prefs || {};
    if (!sub?.endpoint || !/^https:\/\//.test(sub.endpoint) || !sub.keys?.p256dh || !sub.keys?.auth) return json({ error: "Bad subscription" }, 400);
    if (!TIME.test(p.time || "")) return json({ error: "Bad time" }, 400);
    const key = subKey(sub.endpoint);
    const prev = (await s.get(key, { type: "json" }).catch(() => null)) as SubRec | null;
    const rec: SubRec = {
      sub: { endpoint: sub.endpoint, keys: { p256dh: String(sub.keys.p256dh), auth: String(sub.keys.auth) } },
      prefs: {
        time: p.time, tz: String(p.tz || "America/New_York").slice(0, 60), name: String(p.name || "").slice(0, 40), units: p.units === "C" ? "C" : "F",
        city: p.city && isFinite(+p.city.lat) && isFinite(+p.city.lon) ? { name: String(p.city.name || "").slice(0, 60), lat: +p.city.lat, lon: +p.city.lon } : null,
        teams: (Array.isArray(p.teams) ? p.teams : []).slice(0, 20).map((t: any) => ({ path: String(t.path || "").replace(/[^a-z0-9/.-]/g, "").slice(0, 40), abbr: String(t.abbr || "").slice(0, 8) })).filter((t: any) => /^[a-z]+\/[a-z0-9.-]+$/.test(t.path)),
        todos: (Array.isArray(p.todos) ? p.todos : []).slice(0, 20).map((t: any) => ({ text: String(t.text || "").slice(0, 80), due: t.due ? String(t.due).slice(0, 30) : null, allDay: !!t.allDay })),
      },
      code: inv.code, lastSent: prev?.lastSent, updated: Date.now(),
    };
    await s.setJSON(key, rec);
    return json({ ok: true });
  }
  if (b.action === "test") {
    const rec = (await s.get(subKey(String(b.endpoint || "")), { type: "json" }).catch(() => null)) as SubRec | null;
    if (!rec) return json({ error: "This device isn't set up yet" }, 404);
    const r = await sendBrief(rec);
    if (r.gone) await s.delete(subKey(rec.sub.endpoint));
    return json({ ok: r.ok });
  }
  return json({ error: "Unknown action" }, 400);
};
export const config = { path: "/api/brief-push" };
