import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const updateSchema = z.object({
  studentName: z.string().trim().min(2).max(120).optional(),
  dateOfBirth: z.string().trim().min(4).max(20).optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"]).optional(),
  applyingForGrade: z.string().trim().min(1).max(80).optional(),
  previousSchool: z.string().trim().max(140).optional(),
  guardianName: z.string().trim().min(1).max(120).optional(),
  guardianPhone: z.string().trim().min(7).max(30).optional(),
  guardianEmail: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Enter a valid email address or leave blank.",
    })
    .optional(),
  address: z.string().trim().min(1).max(300).optional(),
  transportRequired: z.boolean().optional(),
  preferredRouteCode: z.string().trim().max(30).optional(),
  studentPhotoUrl: z
    .string()
    .trim()
    .max(300)
    .refine((v) => v === "" || v.startsWith("/uploads/"), {
      message: "Invalid student photo URL.",
    })
    .optional(),
  notes: z.string().trim().max(600).optional(),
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
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please check the entered admission details.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const store = readStore();
  const idx = store.admissions.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Application not found." } }, { status: 404 });
  }

  const existing = store.admissions[idx];
  const nextData = { ...parsed.data };
  if (nextData.transportRequired === false && nextData.preferredRouteCode === undefined) {
    nextData.preferredRouteCode = "";
  }

  const updated = {
    ...existing,
    ...nextData,
    studentPhotoUrl:
      nextData.studentPhotoUrl === ""
        ? undefined
        : nextData.studentPhotoUrl ?? existing.studentPhotoUrl,
    updatedAt: new Date().toISOString(),
  };

  store.admissions[idx] = updated;
  writeStore(store);

  return NextResponse.json({ data: updated });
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
