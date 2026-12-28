import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const noticeSchema = z.object({
  title: z.string().trim().min(3).max(160),
  summary: z.string().trim().min(5).max(320),
  body: z.string().trim().min(5).max(4000),
  category: z.enum(["ACADEMIC", "ADMISSION", "EVENT", "HOLIDAY", "GENERAL", "TRANSPORT"]),
  publishedAt: z.string().trim().min(4).max(20),
  isPinned: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  attachmentLabel: z.string().trim().max(80).optional(),
  attachmentUrl: z.string().trim().max(400).optional(),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeDrafts = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.notices;
  if (includeDrafts) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((n) => n.isPublished);
  }

  list = [...list].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = noticeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Please fill out all required notice fields." } },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const notice = { id: generateId(), ...parsed.data, createdAt: now, updatedAt: now };
  const store = readStore();
  store.notices.unshift(notice);
  writeStore(store);

  return NextResponse.json({ data: notice }, { status: 201 });
}
