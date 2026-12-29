import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const resultSchema = z.object({
  rollNo: z.string().trim().min(1).max(40),
  studentName: z.string().trim().min(2).max(120),
  standard: z.string().trim().min(1).max(60),
  examName: z.string().trim().min(2).max(100),
  year: z.string().trim().min(4).max(20),
  marksObtained: z.coerce.number().min(0).max(5000),
  totalMarks: z.coerce.number().min(1).max(5000),
  grade: z.string().trim().max(20).optional().default(""),
  status: z.enum(["PASS", "FAIL", "ABSENT"]).default("PASS"),
  remarks: z.string().trim().max(300).optional().default(""),
  marksheetUrl: z.string().trim().max(400).optional().default(""),
  isPublished: z.boolean().default(true),
});

function computeGrade(pct: number, status: string): string {
  if (status === "ABSENT") return "AB";
  if (status === "FAIL") return "F";
  if (pct >= 90) return "A1";
  if (pct >= 80) return "A2";
  if (pct >= 70) return "B1";
  if (pct >= 60) return "B2";
  if (pct >= 50) return "C1";
  if (pct >= 35) return "C2";
  return "F";
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "true";

  if (all) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
    const store = readStore();
    return NextResponse.json({ data: store.results });
  }

  const rollNo = (searchParams.get("rollNo") || "").trim().toLowerCase();
  const standard = (searchParams.get("standard") || "").trim().toLowerCase();

  if (!rollNo) {
    return NextResponse.json(
      { error: { code: "MISSING_ROLL_NO", message: "Enter a Roll Number or Seat Number." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const matches = store.results.filter((r) => {
    if (!r.isPublished) return false;
    if (r.rollNo.trim().toLowerCase() !== rollNo) return false;
    if (standard && standard !== "all" && r.standard.trim().toLowerCase() !== standard) {
      return false;
    }
    return true;
  });

  if (matches.length === 0) {
    return NextResponse.json(
      {
        error: {
          code: "NOT_FOUND",
          message: "No published result found for that Roll / Seat Number.",
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: matches });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const body = await req.json().catch(() => null);
  const parsed = resultSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Please check all required result fields.",
          details: parsed.error.flatten(),
        },
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const pct = Number(((data.marksObtained / data.totalMarks) * 100).toFixed(2));
  const record = {
    id: generateId(),
    ...data,
    percentage: Math.min(100, Math.max(0, pct)),
    grade: data.grade || computeGrade(pct, data.status),
    createdAt: new Date().toISOString(),
  };

  const store = readStore();
  store.results.unshift(record);
  writeStore(store);

  return NextResponse.json({ data: record }, { status: 201 });
}
