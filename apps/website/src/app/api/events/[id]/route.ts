import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  description: z.string().trim().min(5).max(1000).optional(),
  date: z.string().trim().min(4).max(20).optional(),
  timeLabel: z.string().trim().min(2).max(60).optional(),
  location: z.string().trim().min(2).max(120).optional(),
  audience: z.string().trim().min(2).max(80).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid event update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.events.findIndex((e) => e.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Event not found." } }, { status: 404 });

  store.events[idx] = { ...store.events[idx], ...parsed.data, updatedAt: new Date().toISOString() };
  writeStore(store);
  return NextResponse.json({ data: store.events[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.events.length;
  store.events = store.events.filter((e) => e.id !== id);
  if (store.events.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Event not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
