import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const routeSchema = z.object({
  code: z.string().trim().min(2).max(20),
  name: z.string().trim().min(2).max(120),
  morningStart: z.string().trim().min(3).max(20),
  afternoonDeparture: z.string().trim().min(3).max(20),
  stops: z.array(z.string().trim().min(1).max(100)).min(1).max(40),
  isActive: z.boolean().default(true),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeInactive = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.routes;
  if (includeInactive) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((r) => r.isActive);
  }

  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const parsed = routeSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid route fields." } }, { status: 400 });
  }

  const item = { id: generateId(), ...parsed.data };
  const store = readStore();
  store.routes.push(item);
  writeStore(store);
  return NextResponse.json({ data: item }, { status: 201 });
}
