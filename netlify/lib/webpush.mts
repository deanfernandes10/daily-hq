// Minimal Web Push sender (RFC 8030 + RFC 8291 aes128gcm + RFC 8292 VAPID) using only node:crypto.
import crypto from "node:crypto"

const b64u = (b: Buffer | Uint8Array) => Buffer.from(b).toString("base64url")
const unb64u = (s: string) => Buffer.from(s, "base64url")

export type VapidKeys = { publicKey: string; privateKey: string } // base64url: 65-byte uncompressed point / 32-byte scalar
export type PushSub = { endpoint: string; keys: { p256dh: string; auth: string } }

export function generateVapidKeys(): VapidKeys {
  const ecdh = crypto.createECDH("prime256v1")
  ecdh.generateKeys()
  return { publicKey: b64u(ecdh.getPublicKey()), privateKey: b64u(ecdh.getPrivateKey()) }
}

function vapidPrivateKey(keys: VapidKeys) {
  const pub = unb64u(keys.publicKey)
  return crypto.createPrivateKey({
    format: "jwk",
    key: { kty: "EC", crv: "P-256", x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)), d: keys.privateKey },
  })
}

export function vapidJwt(endpoint: string, keys: VapidKeys, subject: string) {
  const aud = new URL(endpoint).origin
  const head = b64u(Buffer.from(JSON.stringify({ typ: "JWT", alg: "ES256" })))
  const body = b64u(Buffer.from(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })))
  const sig = crypto.sign("sha256", Buffer.from(head + "." + body), { key: vapidPrivateKey(keys), dsaEncoding: "ieee-p1363" })
  return head + "." + body + "." + b64u(sig)
}

// Encrypt a payload for one subscription (single record, aes128gcm).
export function encryptPayload(sub: PushSub, payload: Buffer, salt = crypto.randomBytes(16), as = (() => { const e = crypto.createECDH("prime256v1"); e.generateKeys(); return e })()) {
  const uaPublic = unb64u(sub.keys.p256dh)
  const authSecret = unb64u(sub.keys.auth)
  const asPublic = as.getPublicKey()
  const ecdhSecret = as.computeSecret(uaPublic)
  const keyInfo = Buffer.concat([Buffer.from("WebPush: info\0"), uaPublic, asPublic])
  const ikm = Buffer.from(crypto.hkdfSync("sha256", ecdhSecret, authSecret, keyInfo, 32))
  const cek = Buffer.from(crypto.hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0"), 16))
  const nonce = Buffer.from(crypto.hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: nonce\0"), 12))
  const cipher = crypto.createCipheriv("aes-128-gcm", cek, nonce)
  const ct = Buffer.concat([cipher.update(Buffer.concat([payload, Buffer.from([2])])), cipher.final(), cipher.getAuthTag()])
  const rs = Buffer.alloc(4)
  rs.writeUInt32BE(4096)
  return Buffer.concat([salt, rs, Buffer.from([asPublic.length]), asPublic, ct])
}

export async function sendPush(sub: PushSub, data: unknown, keys: VapidKeys, subject = "https://dean-daily-hq.netlify.app") {
  const body = encryptPayload(sub, Buffer.from(JSON.stringify(data)))
  const r = await fetch(sub.endpoint, {
    method: "POST",
    headers: {
      "content-encoding": "aes128gcm",
      "content-type": "application/octet-stream",
      ttl: String(3 * 86400),
      urgency: "normal",
      authorization: `vapid t=${vapidJwt(sub.endpoint, keys, subject)}, k=${keys.publicKey}`,
    },
    body,
  })
  // 404 / 410 = the device unsubscribed; caller should forget it.
  return { ok: r.ok, status: r.status, gone: r.status === 404 || r.status === 410 }
}
