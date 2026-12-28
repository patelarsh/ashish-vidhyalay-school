import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const inquirySchema = z.object({
  senderName: z.string().trim().min(2).max(120),
  senderEmail: z.string().trim().email().max(120),
  senderPhone: z.string().trim().min(6).max(30),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
});

export async function GET() {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const store = readStore();
  return NextResponse.json({ data: store.inquiries });
}

export async function POST(req: Request) {
  const parsed = inquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Please complete all contact fields." } },
      { status: 400 }
    );
  }

  const item = {
    id: generateId(),
    ...parsed.data,
    isResolved: false,
    createdAt: new Date().toISOString(),
  };

  const store = readStore();
  store.inquiries.unshift(item);
  writeStore(store);

  return NextResponse.json({ data: { id: item.id, createdAt: item.createdAt } }, { status: 201 });
}
