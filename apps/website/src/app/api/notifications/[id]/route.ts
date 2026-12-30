import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  title: z.string().trim().max(120).optional(),
  message: z.string().trim().max(400).optional(),
  level: z.enum(["INFO", "IMPORTANT", "URGENT"]).optional(),
  imageUrl: z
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
      { message: "Image URL must start with /uploads/, /images/, http://, or https://." }
    ),
  linkLabel: z.string().trim().max(40).optional(),
  linkUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .refine(
      (v) =>
        v === undefined ||
        v === "" ||
        v.startsWith("/") ||
        v.startsWith("https://") ||
        v.startsWith("http://"),
      { message: "Link must start with /, http://, or https://." }
    ),
  isActive: z.boolean().optional(),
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
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid notification update fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.notifications.findIndex((n) => n.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Notification not found." } },
      { status: 404 }
    );
  }

  const current = store.notifications[idx];
  const d = parsed.data;
  const updated = {
    ...current,
    ...(d.title !== undefined ? { title: d.title || undefined } : {}),
    ...(d.message !== undefined ? { message: d.message || undefined } : {}),
    ...(d.level !== undefined ? { level: d.level } : {}),
    ...(d.imageUrl !== undefined ? { imageUrl: d.imageUrl || undefined } : {}),
    ...(d.linkLabel !== undefined ? { linkLabel: d.linkLabel || undefined } : {}),
    ...(d.linkUrl !== undefined ? { linkUrl: d.linkUrl || undefined } : {}),
    ...(d.isActive !== undefined ? { isActive: d.isActive } : {}),
    updatedAt: new Date().toISOString(),
  };

  store.notifications[idx] = updated;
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
  const next = store.notifications.filter((n) => n.id !== id);
  if (next.length === store.notifications.length) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Notification not found." } },
      { status: 404 }
    );
  }

  store.notifications = next;
  writeStore(store);
  return NextResponse.json({ ok: true });
}
