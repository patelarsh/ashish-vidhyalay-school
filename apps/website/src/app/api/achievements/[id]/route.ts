import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  studentName: z.string().trim().min(2).max(120).optional(),
  standard: z.string().trim().min(1).max(60).optional(),
  title: z.string().trim().min(2).max(180).optional(),
  category: z.enum(["ACADEMIC", "SPORTS", "SCIENCE", "CULTURAL", "OTHER"]).optional(),
  year: z.string().trim().min(4).max(20).optional(),
  photoUrl: z
    .string()
    .trim()
    .max(400)
    .optional()
    .refine(
      (v) =>
        v === undefined ||
        v === "" ||
        v.startsWith("/uploads/") ||
        v.startsWith("/images/") ||
        v.startsWith("https://") ||
        v.startsWith("http://"),
      { message: "Invalid image URL." }
    ),
  isPublished: z.boolean().optional(),
  displayOrder: z.number().int().min(1).max(999).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid fields." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.achievements.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Achievement not found." } },
      { status: 404 }
    );
  }

  const d = parsed.data;
  const updated = {
    ...store.achievements[idx],
    ...(d.studentName !== undefined ? { studentName: d.studentName } : {}),
    ...(d.standard !== undefined ? { standard: d.standard } : {}),
    ...(d.title !== undefined ? { title: d.title } : {}),
    ...(d.category !== undefined ? { category: d.category } : {}),
    ...(d.year !== undefined ? { year: d.year } : {}),
    ...(d.photoUrl !== undefined ? { photoUrl: d.photoUrl || undefined } : {}),
    ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
    ...(d.displayOrder !== undefined ? { displayOrder: d.displayOrder } : {}),
  };

  store.achievements[idx] = updated;
  writeStore(store);

  return NextResponse.json({ data: updated });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const next = store.achievements.filter((a) => a.id !== id);
  if (next.length === store.achievements.length) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Achievement not found." } },
      { status: 404 }
    );
  }

  store.achievements = next;
  writeStore(store);
  return NextResponse.json({ ok: true });
}
