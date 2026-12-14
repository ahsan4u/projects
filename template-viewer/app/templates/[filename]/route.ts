import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_FILES: Record<string, string> = {
  "orthopedic-homepage.html": "text/html; charset=utf-8",
  "orthopedic-homepage-option-2.html": "text/html; charset=utf-8",
  "orthopedic-homepage-option-3.html": "text/html; charset=utf-8",
  "orthopedic-homepage-option-4.html": "text/html; charset=utf-8",
  "doctor-about.jpg": "image/jpeg",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  const contentType = ALLOWED_FILES[filename];

  if (!contentType) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const candidatePaths = [
    path.resolve(process.cwd(), "..", filename),
    path.resolve(process.cwd(), "public", "templates", filename),
  ];

  for (const filePath of candidatePaths) {
    try {
      const data = await readFile(/*turbopackIgnore: true*/ filePath);
      return new NextResponse(data, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "no-store",
        },
      });
    } catch {
      // Try next candidate path
    }
  }

  return NextResponse.json({ error: "File unavailable" }, { status: 404 });
}
