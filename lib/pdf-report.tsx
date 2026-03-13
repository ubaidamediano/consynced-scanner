import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Svg,
  Circle,
  Path,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { ScanResult, CategoryResult } from "@/lib/store";

const PRIMARY = "#4361EE";
const DARK = "#1A1A2E";
const GRAY = "#6B7280";
const LIGHT_GRAY = "#F3F4F6";
const GREEN = "#16A34A";
const ORANGE = "#F5A623";
const RED = "#E8001D";
const WHITE = "#FFFFFF";

function getScoreColor(score: number): string {
  if (score >= 70) return GREEN;
  if (score >= 40) return ORANGE;
  return RED;
}

function getScoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 40) return "Needs Improvement";
  return "High Risk";
}

function getStatusLabel(status: string): string {
  switch (status) {
    case "pass": return "PASS";
    case "warning": return "WARNING";
    case "fail": return "FAIL";
    default: return status.toUpperCase();
  }
}

function getStatusColor(status: string): string {
  switch (status) {
    case "pass": return GREEN;
    case "warning": return ORANGE;
    case "fail": return RED;
    default: return GRAY;
  }
}

const categoryLabels: Record<string, string> = {
  cookie_consent: "Cookie Consent",
  privacy_policy: "Privacy Policy",
  third_party_services: "Third-Party Services",
  ssl_security: "SSL / Security",
  contact_rights: "Contact & Rights",
  data_collection: "Data Collection",
};

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: DARK,
    backgroundColor: WHITE,
  },
  // Cover page
  coverHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  logoText: {
    fontSize: 22,
    fontWeight: "bold",
    color: PRIMARY,
    marginLeft: 8,
  },
  coverTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: DARK,
    marginBottom: 6,
  },
  coverUrl: {
    fontSize: 12,
    color: GRAY,
    marginBottom: 4,
  },
  coverDate: {
    fontSize: 10,
    color: GRAY,
    marginBottom: 30,
  },
  // Score section
  scoreSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    padding: 20,
    backgroundColor: LIGHT_GRAY,
    borderRadius: 12,
  },
  scoreCircleContainer: {
    width: 100,
    height: 100,
    marginRight: 20,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: "bold",
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 2,
  },
  scoreOutOf: {
    fontSize: 10,
    color: GRAY,
    marginTop: 2,
  },
  // Screenshot
  screenshotContainer: {
    marginBottom: 25,
    borderRadius: 8,
    overflow: "hidden",
    border: `1 solid #E5E7EB`,
  },
  screenshotBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    backgroundColor: LIGHT_GRAY,
    borderBottom: `1 solid #E5E7EB`,
  },
  screenshotDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  screenshotUrlBar: {
    flex: 1,
    marginLeft: 8,
    padding: 4,
    backgroundColor: WHITE,
    borderRadius: 4,
    border: `1 solid #E5E7EB`,
  },
  screenshotUrlText: {
    fontSize: 7,
    color: GRAY,
  },
  screenshotImage: {
    width: "100%",
  },
  // Summary
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: DARK,
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 10,
    color: GRAY,
    lineHeight: 1.6,
    marginBottom: 20,
  },
  // Critical issues
  criticalBox: {
    padding: 16,
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    border: `1 solid #FECACA`,
    marginBottom: 20,
  },
  criticalTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: RED,
    marginBottom: 8,
  },
  criticalItem: {
    flexDirection: "row",
    marginBottom: 4,
  },
  criticalBullet: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: RED,
    marginTop: 4,
    marginRight: 8,
  },
  criticalText: {
    fontSize: 9,
    color: DARK,
    flex: 1,
    lineHeight: 1.5,
  },
  // Category card
  categoryCard: {
    padding: 16,
    backgroundColor: LIGHT_GRAY,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "bold",
    color: DARK,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  categoryBadgeText: {
    fontSize: 8,
    fontWeight: "bold",
    color: WHITE,
  },
  // Score bar
  scoreBarContainer: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    marginBottom: 12,
    overflow: "hidden",
  },
  scoreBarFill: {
    height: 8,
    borderRadius: 4,
  },
  scoreBarLabel: {
    fontSize: 9,
    color: GRAY,
    marginBottom: 6,
  },
  // Findings
  findingsTitle: {
    fontSize: 9,
    fontWeight: "bold",
    color: DARK,
    marginBottom: 4,
    marginTop: 4,
  },
  findingItem: {
    flexDirection: "row",
    marginBottom: 3,
  },
  findingBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: GRAY,
    marginTop: 3,
    marginRight: 6,
  },
  findingText: {
    fontSize: 8,
    color: GRAY,
    flex: 1,
    lineHeight: 1.4,
  },
  recommendationBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: PRIMARY,
    marginTop: 3,
    marginRight: 6,
  },
  recommendationText: {
    fontSize: 8,
    color: PRIMARY,
    flex: 1,
    lineHeight: 1.4,
  },
  // Footer
  footer: {
    position: "absolute",
    bottom: 25,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: `1 solid #E5E7EB`,
    paddingTop: 8,
  },
  footerText: {
    fontSize: 7,
    color: "#9CA3AF",
  },
  // Divider
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 16,
  },
});

function ScoreArc({ score, size = 80 }: { score: number; size?: number }) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = getScoreColor(score);

  // Create arc path
  const startAngle = -90;
  const endAngle = startAngle + (score / 100) * 360;
  const startRad = (startAngle * Math.PI) / 180;
  const endRad = (endAngle * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArc = score > 50 ? 1 : 0;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={cx} cy={cy} r={radius} stroke="#E5E7EB" strokeWidth={strokeWidth} fill="none" />
      {score > 0 && (
        <Path
          d={`M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </Svg>
  );
}

function CategorySection({ name, data }: { name: string; data: CategoryResult }) {
  const statusColor = getStatusColor(data.status);

  return (
    <View style={styles.categoryCard} wrap={false}>
      <View style={styles.categoryHeader}>
        <View>
          <Text style={styles.categoryName}>{name}</Text>
          <Text style={styles.scoreBarLabel}>{data.score}/100</Text>
        </View>
        <View style={[styles.categoryBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.categoryBadgeText}>{getStatusLabel(data.status)}</Text>
        </View>
      </View>

      {/* Score bar */}
      <View style={styles.scoreBarContainer}>
        <View style={[styles.scoreBarFill, { width: `${data.score}%`, backgroundColor: statusColor }]} />
      </View>

      {/* Findings */}
      {data.findings.length > 0 && (
        <View>
          <Text style={styles.findingsTitle}>Findings</Text>
          {data.findings.map((f, i) => (
            <View key={i} style={styles.findingItem}>
              <View style={styles.findingBullet} />
              <Text style={styles.findingText}>{f}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Recommendations */}
      {data.recommendations.length > 0 && (
        <View>
          <Text style={[styles.findingsTitle, { color: PRIMARY }]}>Recommendations</Text>
          {data.recommendations.map((r, i) => (
            <View key={i} style={styles.findingItem}>
              <View style={styles.recommendationBullet} />
              <Text style={styles.recommendationText}>{r}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const categoryOrder = [
  "cookie_consent",
  "privacy_policy",
  "third_party_services",
  "ssl_security",
  "contact_rights",
  "data_collection",
];

interface ReportProps {
  url: string;
  result: ScanResult;
  screenshotBase64: string | null;
  date: string;
}

function GDPRReport({ url, result, screenshotBase64, date }: ReportProps) {
  const scoreColor = getScoreColor(result.overall_score);
  const scoreLabel = getScoreLabel(result.overall_score);

  return (
    <Document>
      {/* Page 1: Cover */}
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.coverHeader}>
          <Svg width={28} height={28} viewBox="0 0 24 24">
            <Path
              d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
              fill={PRIMARY}
            />
          </Svg>
          <Text style={styles.logoText}>Consynced</Text>
        </View>

        <Text style={styles.coverTitle}>GDPR Compliance Report</Text>
        <Text style={styles.coverUrl}>{url}</Text>
        <Text style={styles.coverDate}>Scanned on {date}</Text>

        {/* Score section */}
        <View style={styles.scoreSection}>
          <View style={styles.scoreCircleContainer}>
            <ScoreArc score={result.overall_score} size={80} />
          </View>
          <View style={styles.scoreInfo}>
            <Text style={[styles.scoreNumber, { color: scoreColor }]}>
              {result.overall_score}
            </Text>
            <Text style={[styles.scoreLabel, { color: scoreColor }]}>{scoreLabel}</Text>
            <Text style={styles.scoreOutOf}>out of 100 points</Text>
          </View>
        </View>

        {/* Screenshot */}
        {screenshotBase64 && (
          <View style={styles.screenshotContainer}>
            <View style={styles.screenshotBar}>
              <View style={[styles.screenshotDot, { backgroundColor: "#EF4444" }]} />
              <View style={[styles.screenshotDot, { backgroundColor: "#F59E0B" }]} />
              <View style={[styles.screenshotDot, { backgroundColor: "#22C55E" }]} />
              <View style={styles.screenshotUrlBar}>
                <Text style={styles.screenshotUrlText}>{url}</Text>
              </View>
            </View>
            <Image
              style={styles.screenshotImage}
              src={`data:image/jpeg;base64,${screenshotBase64}`}
            />
          </View>
        )}

        {/* Summary */}
        <Text style={styles.sectionTitle}>Summary</Text>
        <Text style={styles.summaryText}>{result.summary}</Text>

        {/* Critical Issues */}
        {result.critical_issues.length > 0 && (
          <View style={styles.criticalBox}>
            <Text style={styles.criticalTitle}>Critical Issues</Text>
            {result.critical_issues.map((issue, i) => (
              <View key={i} style={styles.criticalItem}>
                <View style={styles.criticalBullet} />
                <Text style={styles.criticalText}>{issue}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Generated by Consynced — consynced.no</Text>
          <Text style={styles.footerText}>{date}</Text>
        </View>
      </Page>

      {/* Page 2+: Category Details */}
      <Page size="A4" style={styles.page}>
        <View style={styles.coverHeader}>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path
              d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
              fill={PRIMARY}
            />
          </Svg>
          <Text style={[styles.logoText, { fontSize: 16 }]}>Detailed Analysis</Text>
        </View>

        {categoryOrder.map((key) => {
          const cat = result.categories[key];
          if (!cat) return null;
          const label = categoryLabels[key] || key;
          return <CategorySection key={key} name={label} data={cat} />;
        })}

        {/* Disclaimer */}
        <View style={styles.divider} />
        <Text style={{ fontSize: 8, color: "#9CA3AF", lineHeight: 1.5 }}>
          Disclaimer: This report provides automated guidance based on a technical scan of your website. It does not constitute legal advice. For full GDPR compliance, consult a qualified data protection professional or legal advisor.
        </Text>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Generated by Consynced — consynced.no</Text>
          <Text style={styles.footerText}>{date}</Text>
        </View>
      </Page>
    </Document>
  );
}

export async function generateReportPdf(
  url: string,
  result: ScanResult,
  screenshotBase64: string | null
): Promise<Buffer> {
  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const buffer = await renderToBuffer(
    <GDPRReport url={url} result={result} screenshotBase64={screenshotBase64} date={date} />
  );

  return Buffer.from(buffer);
}
