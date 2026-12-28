import { NextResponse } from "next/server";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";

export async function GET() {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();
  return NextResponse.json({ user: { email: session.email, role: session.role } });
}
