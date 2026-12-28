import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  designation: z.string().trim().min(2).max(100).optional(),
  department: z.string().trim().min(2).max(80).optional(),
  qualification: z.string().trim().min(2).max(140).optional(),
  bio: z.string().trim().min(5).max(800).optional(),
  isPublished: z.boolean().optional(),
  displayOrder: z.number().int().min(1).max(999).optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid faculty update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.faculty.findIndex((f) => f.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Faculty profile not found." } }, { status: 404 });

  store.faculty[idx] = { ...store.faculty[idx], ...parsed.data };
  writeStore(store);
  return NextResponse.json({ data: store.faculty[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.faculty.length;
  store.faculty = store.faculty.filter((f) => f.id !== id);
  if (store.faculty.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Faculty profile not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
