import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  title: z.string().trim().min(2).max(160).optional(),
  standard: z.string().trim().min(1).max(60).optional(),
  subject: z.string().trim().min(1).max(80).optional(),
  year: z.string().trim().min(4).max(20).optional(),
  examType: z.enum(["BOARD", "ANNUAL", "FIRST_TERM", "SECOND_TERM", "UNIT_TEST"]).optional(),
  fileUrl: z.string().trim().min(1).max(400).optional(),
  fileName: z.string().trim().max(180).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid update fields." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.papers.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Exam paper not found." } },
      { status: 404 }
    );
  }

  store.papers[idx] = { ...store.papers[idx], ...parsed.data };
  writeStore(store);
  return NextResponse.json({ data: store.papers[idx] });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  const store = readStore();
  const before = store.papers.length;
  store.papers = store.papers.filter((p) => p.id !== id);
  if (store.papers.length === before) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Exam paper not found." } },
      { status: 404 }
    );
  }

  writeStore(store);
  return NextResponse.json({ ok: true });
}
