import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  isResolved: z.boolean(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.inquiries.findIndex((i) => i.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Inquiry not found." } }, { status: 404 });

  store.inquiries[idx] = { ...store.inquiries[idx], isResolved: parsed.data.isResolved };
  writeStore(store);
  return NextResponse.json({ data: store.inquiries[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.inquiries.length;
  store.inquiries = store.inquiries.filter((i) => i.id !== id);
  if (store.inquiries.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Inquiry not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
