import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const updateSchema = z.object({
  status: z.enum(["PENDING", "UNDER_REVIEW", "APPROVED", "WAITLISTED", "REJECTED"]).optional(),
  adminNotes: z.string().trim().max(1000).optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid update payload." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.admissions.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Application not found." } }, { status: 404 });
  }

  store.admissions[idx] = {
    ...store.admissions[idx],
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);

  return NextResponse.json({ data: store.admissions[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.admissions.length;
  store.admissions = store.admissions.filter((a) => a.id !== id);
  if (store.admissions.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Application not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
