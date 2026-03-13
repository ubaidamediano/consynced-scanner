import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getScan } from "@/lib/store";
import { generateReportPdf } from "@/lib/pdf-report";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, scanId } = body;

    if (!email || !scanId) {
      return NextResponse.json(
        { error: "Email and scan ID are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const scan = getScan(scanId);
    if (!scan || scan.status !== "complete" || !scan.result) {
      return NextResponse.json(
        { error: "Report not found or not complete" },
        { status: 404 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 }
      );
    }

    // Generate PDF
    const pdfBuffer = await generateReportPdf(
      scan.url,
      scan.result,
      scan.screenshotBase64
    );

    const result = scan.result;
    const scoreColor = result.overall_score >= 70 ? "#16A34A" : result.overall_score >= 40 ? "#F5A623" : "#E8001D";
    const scoreLabel = result.overall_score >= 90 ? "Excellent" : result.overall_score >= 70 ? "Good" : result.overall_score >= 40 ? "Needs Improvement" : "High Risk";

    // Build category rows for email
    const categoryLabels: Record<string, string> = {
      cookie_consent: "Cookie Consent",
      privacy_policy: "Privacy Policy",
      third_party_services: "Third-Party Services",
      ssl_security: "SSL / Security",
      contact_rights: "Contact & Rights",
      data_collection: "Data Collection",
    };

    const categoryRows = Object.entries(result.categories)
      .map(([key, cat]) => {
        const statusColor = cat.status === "pass" ? "#16A34A" : cat.status === "warning" ? "#F5A623" : "#E8001D";
        const statusBg = cat.status === "pass" ? "#F0FDF4" : cat.status === "warning" ? "#FFFBEB" : "#FEF2F2";
        return `
          <tr>
            <td style="padding: 12px 16px; border-bottom: 1px solid #F3F4F6; font-size: 14px; color: #1A1A2E;">
              ${categoryLabels[key] || key}
            </td>
            <td style="padding: 12px 16px; border-bottom: 1px solid #F3F4F6; text-align: center; font-weight: 600; color: ${statusColor};">
              ${cat.score}/100
            </td>
            <td style="padding: 12px 16px; border-bottom: 1px solid #F3F4F6; text-align: center;">
              <span style="background: ${statusBg}; color: ${statusColor}; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;">
                ${cat.status.toUpperCase()}
              </span>
            </td>
          </tr>`;
      })
      .join("");

    const criticalIssuesHtml =
      result.critical_issues.length > 0
        ? `
          <div style="background: #FEF2F2; border: 1px solid #FECACA; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <h3 style="margin: 0 0 12px 0; color: #E8001D; font-size: 14px;">Critical Issues</h3>
            ${result.critical_issues.map((issue) => `<p style="margin: 4px 0; font-size: 13px; color: #374151;">• ${issue}</p>`).join("")}
          </div>`
        : "";

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: "Consynced <reports@consynced.no>",
      to: email,
      subject: `GDPR Report: ${scan.url} — ${result.overall_score}/100`,
      attachments: [
        {
          filename: `consynced-report-${scanId}.pdf`,
          content: pdfBuffer.toString("base64"),
          contentType: "application/pdf",
        },
      ],
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background: #F8F9FB; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">

    <!-- Header -->
    <div style="text-align: center; margin-bottom: 32px;">
      <h1 style="margin: 0; color: #4361EE; font-size: 24px;">Consynced</h1>
      <p style="margin: 4px 0 0 0; color: #9CA3AF; font-size: 13px;">GDPR Compliance Scanner</p>
    </div>

    <!-- Main Card -->
    <div style="background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.08);">

      <!-- Score Section -->
      <div style="padding: 32px; text-align: center; border-bottom: 1px solid #F3F4F6;">
        <p style="margin: 0 0 4px 0; color: #9CA3AF; font-size: 13px;">GDPR Compliance Score for</p>
        <p style="margin: 0 0 20px 0; color: #1A1A2E; font-size: 15px; font-weight: 600;">${scan.url}</p>
        <div style="font-size: 64px; font-weight: 700; color: ${scoreColor}; line-height: 1;">
          ${result.overall_score}
        </div>
        <p style="margin: 4px 0 0 0; color: ${scoreColor}; font-size: 16px; font-weight: 600;">${scoreLabel}</p>
        <p style="margin: 2px 0 0 0; color: #9CA3AF; font-size: 12px;">out of 100 points</p>
      </div>

      <!-- Summary -->
      <div style="padding: 24px 32px;">
        <h3 style="margin: 0 0 8px 0; color: #1A1A2E; font-size: 15px;">Summary</h3>
        <p style="margin: 0; color: #6B7280; font-size: 14px; line-height: 1.6;">${result.summary}</p>
      </div>

      ${criticalIssuesHtml ? `<div style="padding: 0 32px;">${criticalIssuesHtml}</div>` : ""}

      <!-- Categories Table -->
      <div style="padding: 24px 32px;">
        <h3 style="margin: 0 0 12px 0; color: #1A1A2E; font-size: 15px;">Category Breakdown</h3>
        <table style="width: 100%; border-collapse: collapse; border: 1px solid #F3F4F6; border-radius: 8px; overflow: hidden;">
          <thead>
            <tr style="background: #F9FAFB;">
              <th style="padding: 10px 16px; text-align: left; font-size: 12px; color: #6B7280; font-weight: 600;">Category</th>
              <th style="padding: 10px 16px; text-align: center; font-size: 12px; color: #6B7280; font-weight: 600;">Score</th>
              <th style="padding: 10px 16px; text-align: center; font-size: 12px; color: #6B7280; font-weight: 600;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${categoryRows}
          </tbody>
        </table>
      </div>

      <!-- PDF Note -->
      <div style="padding: 20px 32px 32px; text-align: center;">
        <p style="margin: 0; color: #6B7280; font-size: 13px;">
          📎 The full detailed report is attached as a PDF.
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align: center; padding: 24px 0;">
      <p style="margin: 0 0 4px 0; color: #9CA3AF; font-size: 12px;">
        Generated by <a href="https://consynced.no" style="color: #4361EE; text-decoration: none;">Consynced</a>
      </p>
      <p style="margin: 0; color: #D1D5DB; font-size: 11px;">
        This report provides guidance and does not constitute legal advice.
      </p>
    </div>
  </div>
</body>
</html>`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
