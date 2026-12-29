import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  isPublished: z.boolean().optional(),
  remarks: z.string().trim().max(300).optional(),
  status: z.enum(["PASS", "FAIL", "ABSENT"]).optional(),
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
      { error: { code: "VALIDATION_ERROR", message: "Invalid update payload." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.results.findIndex((r) => r.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Result record not found." } },
      { status: 404 }
    );
  }

  store.results[idx] = { ...store.results[idx], ...parsed.data };
  writeStore(store);
  return NextResponse.json({ data: store.results[idx] });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  const store = readStore();
  const before = store.results.length;
  store.results = store.results.filter((r) => r.id !== id);
  if (store.results.length === before) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Result record not found." } },
      { status: 404 }
    );
  }

  writeStore(store);
  return NextResponse.json({ ok: true });
}
