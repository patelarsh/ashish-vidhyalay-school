import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const achievementSchema = z.object({
  studentName: z.string().trim().min(2).max(120),
  standard: z.string().trim().min(1).max(60),
  title: z.string().trim().min(2).max(180),
  category: z.enum(["ACADEMIC", "SPORTS", "SCIENCE", "CULTURAL", "OTHER"]).default("ACADEMIC"),
  year: z.string().trim().min(4).max(20),
  photoUrl: z
    .string()
    .trim()
    .max(400)
    .optional()
    .default("")
    .refine(
      (v) =>
        v === "" ||
        v.startsWith("/uploads/") ||
        v.startsWith("/images/") ||
        v.startsWith("https://") ||
        v.startsWith("http://"),
      { message: "Invalid image URL." }
    ),
  isPublished: z.boolean().default(true),
  displayOrder: z.number().int().min(1).max(999).default(1),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const wantAll = searchParams.get("all") === "1";
  const store = readStore();

  if (wantAll) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
    return NextResponse.json({
      data: [...store.achievements].sort((a, b) => a.displayOrder - b.displayOrder),
    });
  }

  const published = [...store.achievements]
    .filter((a) => a.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  return NextResponse.json({ data: published });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = achievementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please check all achievement fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const store = readStore();
  const data = parsed.data;
  const item = {
    id: generateId(),
    studentName: data.studentName,
    standard: data.standard,
    title: data.title,
    category: data.category,
    year: data.year,
    photoUrl: data.photoUrl || undefined,
    isPublished: data.isPublished,
    displayOrder: data.displayOrder,
    createdAt: new Date().toISOString(),
  };

  store.achievements.unshift(item);
  writeStore(store);

  return NextResponse.json({ data: item }, { status: 201 });
}
