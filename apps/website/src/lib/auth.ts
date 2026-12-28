import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const SESSION_COOKIE_NAME = "school_os_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET;
  if (envSecret && envSecret.length >= 24) return envSecret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_SESSION_SECRET (min 24 chars) is required in production.");
  }
  return "dev-only-school-os-session-secret-change-in-production";
}

export function getAdminCredentials(): { email: string; password: string } {
  const email = process.env.ADMIN_EMAIL || "";
  const password = process.env.ADMIN_PASSWORD || "";
  if (email && password) {
    return { email: email.toLowerCase().trim(), password };
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required in production.");
  }
  return {
    email: "admin@schoolos.local",
    password: "ChangeMe@2026",
  };
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export interface AdminSession {
  email: string;
  role: "SCHOOL_ADMIN";
  exp: number;
}

export function createSessionToken(email: string): string {
  const payloadObj: AdminSession = {
    email,
    role: "SCHOOL_ADMIN",
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = sign(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = sign(encoded);
  if (!safeEqual(sig, expected)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSession;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    if (parsed.role !== "SCHOOL_ADMIN") return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getActiveAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { error: { code: "UNAUTHORIZED", message: "Admin authentication is required." } },
    { status: 401 }
  );
}

export function validateAdminPassword(emailInput: string, passwordInput: string): boolean {
  const creds = getAdminCredentials();
  const emailMatch = safeEqual(emailInput.toLowerCase().trim(), creds.email);
  const passMatch = safeEqual(passwordInput, creds.password);
  return emailMatch && passMatch;
}
