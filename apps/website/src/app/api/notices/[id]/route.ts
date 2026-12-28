import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  summary: z.string().trim().min(5).max(320).optional(),
  body: z.string().trim().min(5).max(4000).optional(),
  category: z.enum(["ACADEMIC", "ADMISSION", "EVENT", "HOLIDAY", "GENERAL", "TRANSPORT"]).optional(),
  publishedAt: z.string().trim().min(4).max(20).optional(),
  isPinned: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  attachmentLabel: z.string().trim().max(80).optional(),
  attachmentUrl: z.string().trim().max(400).optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid notice update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.notices.findIndex((n) => n.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Notice not found." } }, { status: 404 });

  store.notices[idx] = { ...store.notices[idx], ...parsed.data, updatedAt: new Date().toISOString() };
  writeStore(store);
  return NextResponse.json({ data: store.notices[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.notices.length;
  store.notices = store.notices.filter((n) => n.id !== id);
  if (store.notices.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Notice not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
