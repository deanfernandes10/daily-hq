import type { Config } from "@netlify/functions";
import { liveInvite } from "../lib/invite.mts";
import { briefStore, localNow, sendBrief, type SubRec } from "../lib/brief.mts";

// Every 15 minutes: send each device its morning brief once a day, at (or just after) its chosen time.
export default async () => {
  const s = briefStore();
  const { blobs } = await s.list({ prefix: "sub/" });
  let sent = 0;
  for (const b of blobs) {
    const rec = (await s.get(b.key, { type: "json" }).catch(() => null)) as SubRec | null;
    if (!rec?.prefs?.time) continue;
    const { date, mins } = localNow(rec.prefs.tz);
    const [h, m] = rec.prefs.time.split(":").map(Number);
    const at = h * 60 + m;
    if (rec.lastSent === date || mins < at || mins > at + 120) continue;
    if (!(await liveInvite(rec.code))) { await s.delete(b.key); continue; } // invite ended → stop
    try {
      const r = await sendBrief(rec);
      if (r.gone) { await s.delete(b.key); continue; }
      rec.lastSent = date;
      await s.setJSON(b.key, rec);
      if (r.ok) sent++;
    } catch {}
  }
  return new Response(JSON.stringify({ sent }));
};
export const config: Config = { schedule: "*/15 * * * *" };
