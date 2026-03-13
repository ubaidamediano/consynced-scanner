import { NextRequest, NextResponse } from "next/server";
import { getScan } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const scan = getScan(id);

  if (!scan) {
    return NextResponse.json(
      { error: "Scan not found or expired" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    id: scan.id,
    url: scan.url,
    status: scan.status,
    result: scan.result,
    error: scan.error,
    screenshotBase64: scan.screenshotBase64,
  });
}
