import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = (url.searchParams.get("code") || "").trim().toUpperCase();

  if (!code || code.length < 6) {
    return NextResponse.json(
      { error: { code: "INVALID_CODE", message: "Enter a valid tracking code (for example, ADM-2026-XXXXXX)." } },
      { status: 400 }
    );
  }

  const store = readStore();
  const match = store.admissions.find((a) => a.trackingCode.toUpperCase() === code);
  if (!match) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "No admission application matched that tracking code." } },
      { status: 404 }
    );
  }

  return NextResponse.json({
    data: {
      trackingCode: match.trackingCode,
      studentName: match.studentName,
      applyingForGrade: match.applyingForGrade,
      status: match.status,
      submittedAt: match.submittedAt,
      updatedAt: match.updatedAt,
      publicRemark: match.adminNotes || "Your application is in the school admissions queue.",
    },
  });
}
