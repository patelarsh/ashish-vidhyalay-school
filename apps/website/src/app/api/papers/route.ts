import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const paperSchema = z.object({
  title: z.string().trim().min(2).max(160),
  standard: z.string().trim().min(1).max(60),
  subject: z.string().trim().min(1).max(80),
  year: z.string().trim().min(4).max(20),
  examType: z.enum(["BOARD", "ANNUAL", "FIRST_TERM", "SECOND_TERM", "UNIT_TEST"]),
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
    ? store.papers
    : store.papers.filter((p) => p.isPublished);

  const sorted = [...list].sort((a, b) =>
    b.year === a.year
      ? b.uploadedAt.localeCompare(a.uploadedAt)
      : b.year.localeCompare(a.year)
  );

  return NextResponse.json({ data: sorted });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = paperSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please fill in all required exam paper fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const store = readStore();
  const paper = {
    id: generateId(),
    ...parsed.data,
    fileName: parsed.data.fileName || `${parsed.data.subject}-${parsed.data.year}.pdf`,
    uploadedAt: new Date().toISOString(),
  };

  store.papers.unshift(paper);
  writeStore(store);
  return NextResponse.json({ data: paper }, { status: 201 });
}
