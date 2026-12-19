import { getStore } from "@netlify/blobs";

// Is this a live Daily HQ invite code? Returns the invite (with owner flag) or null.
const CODE = /^HQ-[A-Z2-9]{4}-[A-Z2-9]{4}$/;
export type Invite = { code: string; name: string; expires: number | null; revoked?: boolean; owner?: boolean };
export async function liveInvite(raw: unknown): Promise<Invite | null> {
  const code = String(raw ?? "").toUpperCase().trim().slice(0, 20);
  const ownerCode = (process.env.BETA_OWNER_CODE || "").toUpperCase();
  if (ownerCode && code === ownerCode) return { code, name: "Dean", expires: null, owner: true };
  if (!CODE.test(code)) return null;
  const inv = (await getStore({ name: "dailyhq-beta", consistency: "strong" }).get(`invite/${code}`, { type: "json" }).catch(() => null)) as Invite | null;
  if (!inv || inv.revoked || (inv.expires && inv.expires < Date.now())) return null;
  return inv;
}
