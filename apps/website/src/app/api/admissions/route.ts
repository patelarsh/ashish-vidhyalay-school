import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, generateTrackingCode, readStore, writeStore } from "@/lib/store";

const admissionSchema = z.object({
  studentName: z.string().trim().min(2).max(120),
  dateOfBirth: z.string().trim().min(4).max(20),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"]),
  applyingForGrade: z.string().trim().min(1).max(60),
  previousSchool: z.string().trim().max(140).optional().default(""),
  guardianName: z.string().trim().min(2).max(120),
  guardianPhone: z.string().trim().min(7).max(30),
  guardianEmail: z.string().trim().email().max(120),
  address: z.string().trim().min(5).max(300),
  transportRequired: z.boolean().default(false),
  preferredRouteCode: z.string().trim().max(30).optional().default(""),
  notes: z.string().trim().max(600).optional().default(""),
});

export async function GET() {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const store = readStore();
  return NextResponse.json({ data: store.admissions });
}

export async function POST(req: Request) {
  const store = readStore();
  if (!store.settings.admissionsOpen) {
    return NextResponse.json(
      { error: { code: "ADMISSIONS_CLOSED", message: "Online admissions are currently closed." } },
      { status: 403 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = admissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Please check all required admission fields.", details: parsed.error.flatten() } },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const application = {
    id: generateId(),
    trackingCode: generateTrackingCode(),
    ...parsed.data,
    status: "PENDING" as const,
    adminNotes: "",
    submittedAt: now,
    updatedAt: now,
  };

  store.admissions.unshift(application);
  writeStore(store);

  return NextResponse.json(
    {
      data: {
        trackingCode: application.trackingCode,
        status: application.status,
        studentName: application.studentName,
        applyingForGrade: application.applyingForGrade,
        submittedAt: application.submittedAt,
      },
    },
    { status: 201 }
  );
}
