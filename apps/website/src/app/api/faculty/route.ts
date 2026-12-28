import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const facultySchema = z.object({
  name: z.string().trim().min(2).max(120),
  designation: z.string().trim().min(2).max(100),
  department: z.string().trim().min(2).max(80),
  qualification: z.string().trim().min(2).max(140),
  bio: z.string().trim().min(5).max(800),
  isPublished: z.boolean().default(true),
  displayOrder: z.number().int().min(1).max(999).default(10),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeDrafts = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.faculty;
  if (includeDrafts) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((f) => f.isPublished);
  }

  list = [...list].sort((a, b) => a.displayOrder - b.displayOrder);
  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const parsed = facultySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid faculty details." } }, { status: 400 });
  }

  const item = { id: generateId(), ...parsed.data };
  const store = readStore();
  store.faculty.push(item);
  writeStore(store);
  return NextResponse.json({ data: item }, { status: 201 });
}
