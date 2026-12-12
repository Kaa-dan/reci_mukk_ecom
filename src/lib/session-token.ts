// Admin session token (HS256 JWT). Shared by src/proxy.ts and server code.
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "rm_admin";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function key() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set to at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(adminId: string, email: string) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(adminId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(key());
}

export async function verifySession(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    return { id: payload.sub, email: String(payload.email ?? "") };
  } catch {
    return null;
  }
}

export function adminHost() {
  return (process.env.ADMIN_HOST || "admin.localhost:3000").toLowerCase();
}

/**
 * True when the shop and the admin share one address (ADMIN_HOST is the host of
 * SITE_URL), e.g. on a single *.netlify.app site before a custom domain exists.
 */
export function sharedHost() {
  try {
    return new URL(process.env.SITE_URL ?? "").host.toLowerCase() === adminHost();
  } catch {
    return false;
  }
}
