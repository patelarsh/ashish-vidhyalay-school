import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const gallerySchema = z.object({
  title: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(60),
  caption: z.string().trim().min(4).max(300),
  imageUrl: z.string().trim().url().optional().or(z.literal("")),
  eventDate: z.string().trim().min(4).max(20),
  isPublished: z.boolean().default(true),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeDrafts = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.gallery;
  if (includeDrafts) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((g) => g.isPublished);
  }

  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const parsed = gallerySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid gallery item." } }, { status: 400 });
  }

  const item = {
    id: generateId(),
    ...parsed.data,
    imageUrl: parsed.data.imageUrl || undefined,
  };
  const store = readStore();
  store.gallery.unshift(item);
  writeStore(store);
  return NextResponse.json({ data: item }, { status: 201 });
}
