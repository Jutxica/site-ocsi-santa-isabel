import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "ocsi_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "ocsi-dev-session-secret-change-in-production"
  );
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "ocsi2026";
}

export function createSessionToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;
    const [user, ts, sig] = parts;
    if (user !== "admin") return false;

    // 7 days expiration
    const ageMs = Date.now() - Number(ts);
    if (Number.isNaN(ageMs) || ageMs < 0 || ageMs > 7 * 24 * 60 * 60 * 1000) {
      return false;
    }

    const expected = crypto
      .createHmac("sha256", getSecret())
      .update(`${user}:${ts}`)
      .digest("hex");

    const sigBuf = Buffer.from(sig, "utf8");
    const expBuf = Buffer.from(expected, "utf8");
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
