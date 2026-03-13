import { NextRequest, NextResponse } from "next/server";
import { getScan } from "@/lib/store";
import { generateReportPdf } from "@/lib/pdf-report";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const scan = getScan(id);

  if (!scan || scan.status !== "complete" || !scan.result) {
    return NextResponse.json(
      { error: "Report not found or not complete" },
      { status: 404 }
    );
  }

  try {
    const pdfBuffer = await generateReportPdf(
      scan.url,
      scan.result,
      scan.screenshotBase64
    );

    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="consynced-report-${id}.pdf"`,
      },
    });
  } catch (err) {
    console.error("PDF generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
