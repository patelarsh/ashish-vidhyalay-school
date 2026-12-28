import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const imageUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
    "Image must be a relative path (/...) or valid http(s) URL."
  );

const patchSchema = z.object({
  alt: z.string().trim().min(2).max(160).optional(),
  desktopImageUrl: imageUrlSchema.optional(),
  mobileImageUrl: imageUrlSchema.optional().or(z.literal("")),
  displayOrder: z.number().int().min(1).max(999).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid slide update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.slides.findIndex((s) => s.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Slide not found." } }, { status: 404 });
  }

  store.slides[idx] = { ...store.slides[idx], ...parsed.data };
  writeStore(store);
  return NextResponse.json({ data: store.slides[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.slides.length;
  store.slides = store.slides.filter((s) => s.id !== id);
  if (store.slides.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Slide not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
