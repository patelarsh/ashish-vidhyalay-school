import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const settingsSchema = z.object({
  schoolName: z.string().trim().min(2).max(120),
  shortName: z.string().trim().min(2).max(40),
  tagline: z.string().trim().min(4).max(200),
  locationLabel: z.string().trim().min(2).max(120),
  affiliationLabel: z.string().trim().min(2).max(140),
  academicYear: z.string().trim().min(4).max(20),
  admissionsOpen: z.boolean(),
  admissionSessionLabel: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().min(5).max(40),
  address: z.string().trim().min(4).max(300),
  officeHours: z.string().trim().min(4).max(120),
  principalName: z.string().trim().min(2).max(100),
  principalTitle: z.string().trim().min(2).max(60),
  principalMessage: z.string().trim().min(10).max(2000),
  missionStatement: z.string().trim().min(10).max(600),
  visionStatement: z.string().trim().min(10).max(600),
  aboutSummary: z.string().trim().min(10).max(1500),
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  logoText: z.string().trim().min(1).max(4).optional(),
  whatsappNumber: z.string().trim().max(25).optional(),
  facebookUrl: z.string().trim().url().optional().or(z.literal("")),
  instagramUrl: z.string().trim().url().optional().or(z.literal("")),
  youtubeUrl: z.string().trim().url().optional().or(z.literal("")),
});

export async function GET() {
  const store = readStore();
  return NextResponse.json({ data: store.settings });
}

export async function PUT(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid school settings.", details: parsed.error.flatten() } },
      { status: 400 }
    );
  }

  const store = readStore();
  store.settings = {
    ...store.settings,
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);

  return NextResponse.json({ data: store.settings });
}
