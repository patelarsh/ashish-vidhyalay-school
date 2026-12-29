import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, generateTrackingCode, readStore, writeStore } from "@/lib/store";

const admissionSchema = z.object({
  studentName: z.string().trim().min(2).max(120),
  dateOfBirth: z.string().trim().min(4).max(20),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"]),
  applyingForGrade: z.string().trim().min(1).max(80),
  previousSchool: z.string().trim().max(140).optional().default(""),
  guardianName: z.string().trim().max(120).optional().default(""),
  guardianPhone: z.string().trim().min(7).max(30),
  guardianEmail: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default("")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Enter a valid email address or leave blank.",
    }),
  village: z.string().trim().max(120).optional().default(""),
  otherVillage: z.string().trim().max(120).optional().default(""),
  address: z.string().trim().max(300).optional().default(""),
  transportRequired: z.boolean().default(false),
  preferredRouteCode: z.string().trim().max(30).optional().default(""),
  studentPhotoUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine((v) => v === "" || v.startsWith("/uploads/admissions/"), {
      message: "Invalid student photo URL.",
    }),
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
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please check all required admission fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const resolvedVillage = [data.village, data.otherVillage].filter(Boolean).join(" / ");
  const resolvedAddress = (data.address || resolvedVillage || "Not specified").trim();

  if (!resolvedVillage && !data.address) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please select your village or enter your village name.",
        },
      },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const application = {
    id: generateId(),
    trackingCode: generateTrackingCode(),
    studentName: data.studentName,
    dateOfBirth: data.dateOfBirth,
    gender: data.gender,
    applyingForGrade: data.applyingForGrade,
    previousSchool: data.previousSchool,
    guardianName: data.guardianName || "Parent / Guardian",
    guardianPhone: data.guardianPhone,
    guardianEmail: data.guardianEmail,
    address: resolvedAddress,
    transportRequired: data.transportRequired,
    preferredRouteCode: data.preferredRouteCode,
    studentPhotoUrl: data.studentPhotoUrl || undefined,
    notes: data.notes,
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
        dateOfBirth: application.dateOfBirth,
        gender: application.gender,
        guardianName: application.guardianName,
        guardianPhone: application.guardianPhone,
        address: application.address,
        previousSchool: application.previousSchool,
        transportRequired: application.transportRequired,
        preferredRouteCode: application.preferredRouteCode,
        studentPhotoUrl: application.studentPhotoUrl,
        submittedAt: application.submittedAt,
      },
    },
    { status: 201 }
  );
}
