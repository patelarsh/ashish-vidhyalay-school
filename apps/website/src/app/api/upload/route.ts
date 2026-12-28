import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";

const UPLOAD_DIR = path.resolve(process.cwd(), "public", "uploads");
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: { code: "NO_FILE", message: "Select an image file to upload." } },
        { status: 400 }
      );
    }

    const ext = ALLOWED_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: { code: "UNSUPPORTED_TYPE", message: "Only JPG, PNG, or WEBP images are allowed." } },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: { code: "FILE_TOO_LARGE", message: "Image must be 5 MB or smaller." } },
        { status: 400 }
      );
    }

    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    const filename = `${crypto.randomUUID()}${ext}`;
    const targetPath = path.join(UPLOAD_DIR, filename);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(targetPath, buffer);

    return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { code: "UPLOAD_FAILED", message: "Could not save uploaded image." } },
      { status: 500 }
    );
  }
}
