import { NextResponse } from "next/server";
import { z } from "zod";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  validateAdminPassword,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email().max(120),
  password: z.string().min(1).max(200),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "INVALID_INPUT", message: "Please enter a valid email and password." } },
        { status: 400 }
      );
    }

    if (!validateAdminPassword(parsed.data.email, parsed.data.password)) {
      return NextResponse.json(
        { error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect." } },
        { status: 401 }
      );
    }

    const token = createSessionToken(parsed.data.email.toLowerCase().trim());
    const res = NextResponse.json({
      user: { email: parsed.data.email.toLowerCase().trim(), role: "SCHOOL_ADMIN" },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: { code: "SERVER_ERROR", message: "Unable to process sign-in request." } },
      { status: 500 }
    );
  }
}
