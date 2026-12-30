import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const notificationSchema = z
  .object({
    title: z.string().trim().max(120).optional().default(""),
    message: z.string().trim().max(400).optional().default(""),
    level: z.enum(["INFO", "IMPORTANT", "URGENT"]).default("INFO"),
    imageUrl: z
      .string()
      .trim()
      .max(400)
      .optional()
      .default("")
      .refine(
        (v) =>
          v === "" ||
          v.startsWith("/uploads/") ||
          v.startsWith("/images/") ||
          v.startsWith("https://") ||
          v.startsWith("http://"),
        { message: "Image URL must start with /uploads/, /images/, http://, or https://." }
      ),
    linkLabel: z.string().trim().max(40).optional().default(""),
    linkUrl: z
      .string()
      .trim()
      .max(300)
      .optional()
      .default("")
      .refine(
        (v) =>
          v === "" ||
          v.startsWith("/") ||
          v.startsWith("https://") ||
          v.startsWith("http://"),
        { message: "Link must start with /, http://, or https://." }
      ),
    isActive: z.boolean().default(true),
  })
  .refine((d) => Boolean(d.title || d.message || d.imageUrl), {
    message: "Please add an image, title, or message.",
  });

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const wantAll = searchParams.get("all") === "1";
  const store = readStore();

  if (wantAll) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
    return NextResponse.json({ data: store.notifications });
  }

  const active = store.notifications.filter((n) => n.isActive);
  return NextResponse.json({ data: active });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = notificationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please check notification fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const data = parsed.data;
  const item = {
    id: generateId(),
    title: data.title || undefined,
    message: data.message || undefined,
    level: data.level,
    imageUrl: data.imageUrl || undefined,
    linkLabel: data.linkLabel || undefined,
    linkUrl: data.linkUrl || undefined,
    isActive: data.isActive,
    createdAt: now,
    updatedAt: now,
  };

  const store = readStore();
  store.notifications.unshift(item);
  writeStore(store);

  return NextResponse.json({ data: item }, { status: 201 });
}
