import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const sheetSchema = z.object({
  title: z.string().trim().min(2).max(160),
  standard: z.string().trim().min(1).max(60),
  year: z.string().trim().min(4).max(20),
  fileUrl: z.string().trim().min(1).max(400),
  fileName: z.string().trim().max(180).optional().default(""),
  isPublished: z.boolean().default(true),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "true";

  if (all) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  }

  const store = readStore();
  const list = all
    ? store.resultSheets
    : store.resultSheets.filter((s) => s.isPublished);

  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = sheetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Please complete all result sheet fields." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const sheet = {
    id: generateId(),
    ...parsed.data,
    fileName: parsed.data.fileName || `${parsed.data.standard}-${parsed.data.year}.pdf`,
    uploadedAt: new Date().toISOString(),
  };

  store.resultSheets.unshift(sheet);
  writeStore(store);
  return NextResponse.json({ data: sheet }, { status: 201 });
}
