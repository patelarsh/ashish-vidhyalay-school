import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const eventSchema = z.object({
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().min(5).max(1000),
  date: z.string().trim().min(4).max(20),
  timeLabel: z.string().trim().min(2).max(60),
  location: z.string().trim().min(2).max(120),
  audience: z.string().trim().min(2).max(80),
  isPublished: z.boolean().default(true),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeDrafts = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.events;
  if (includeDrafts) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((e) => e.isPublished);
  }

  list = [...list].sort((a, b) => a.date.localeCompare(b.date));
  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const parsed = eventSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid event fields." } }, { status: 400 });
  }

  const now = new Date().toISOString();
  const item = { id: generateId(), ...parsed.data, createdAt: now, updatedAt: now };
  const store = readStore();
  store.events.push(item);
  writeStore(store);
  return NextResponse.json({ data: item }, { status: 201 });
}
