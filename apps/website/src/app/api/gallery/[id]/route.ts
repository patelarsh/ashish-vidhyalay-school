import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  category: z.string().trim().min(2).max(60).optional(),
  caption: z.string().trim().min(4).max(300).optional(),
  imageUrl: z.string().trim().url().optional().or(z.literal("")),
  eventDate: z.string().trim().min(4).max(20).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid gallery update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.gallery.findIndex((g) => g.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Gallery item not found." } }, { status: 404 });

  store.gallery[idx] = {
    ...store.gallery[idx],
    ...parsed.data,
    imageUrl: parsed.data.imageUrl === "" ? undefined : parsed.data.imageUrl ?? store.gallery[idx].imageUrl,
  };
  writeStore(store);
  return NextResponse.json({ data: store.gallery[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.gallery.length;
  store.gallery = store.gallery.filter((g) => g.id !== id);
  if (store.gallery.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Gallery item not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
