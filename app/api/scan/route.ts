import { NextRequest, NextResponse } from "next/server";
import { createScan, updateScan } from "@/lib/store";
import { validateUrl } from "@/lib/utils";
import Anthropic from "@anthropic-ai/sdk";
import puppeteer from "puppeteer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validUrl = validateUrl(body.url || "");

    if (!validUrl) {
      return NextResponse.json(
        { error: "Please enter a valid URL (e.g. example.com)" },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    createScan(id, validUrl);

    // Start scan in background
    runScan(id, validUrl).catch((err) => {
      console.error("Scan failed:", err);
      updateScan(id, { status: "error", error: "Scan failed unexpectedly" });
    });

    return NextResponse.json({ id, status: "pending" });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}

// Known cookie consent libraries and patterns to search for in HTML
const COOKIE_CONSENT_PATTERNS = [
  "cookie-consent", "cookie-banner", "cookie-notice", "cookie-popup",
  "cookie-bar", "cookie-law", "cookie-policy", "cookieconsent",
  "cc-banner", "cc-window", "cc-compliance",
  "CookieConsent", "cookiebot", "onetrust", "osano", "termly",
  "quantcast", "didomi", "axeptio", "iubenda", "trustarc",
  "evidon", "cookiepro", "cookieyes", "complianz",
  "wt-cck", "cck_here", "cookie-consent-banner", "cck-container",
  "tarteaucitron", "klaro",
  "Accept all cookies", "Accept only essential", "Reject all",
  "cookie preferences", "cookie settings", "manage cookies",
  "eu-cookie", "gdpr-cookie", "moove_gdpr",
];

const PRIVACY_POLICY_PATTERNS = [
  "privacy-policy", "privacy_policy", "privacypolicy",
  "privacy-notice", "privacy-statement", "data-protection",
  "/privacy", "/datenschutz", "/personvern",
  "cookies policy", "cookie policy",
];

function detectPatterns(html: string, patterns: string[]): string[] {
  const lowerHtml = html.toLowerCase();
  return patterns.filter((p) => lowerHtml.includes(p.toLowerCase()));
}

interface PageData {
  html: string;
  headers: Record<string, string>;
  finalUrl: string;
  statusCode: number;
  screenshotBase64: string;
  cookies: Array<{ name: string; domain: string; secure: boolean; httpOnly: boolean; sameSite: string }>;
}

async function fetchFullPage(url: string): Promise<PageData> {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu",
      ],
    });

    const page = await browser.newPage();

    // Set viewport to standard desktop size
    await page.setViewport({ width: 1280, height: 800 });

    // Set a realistic user agent
    await page.setUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
    );

    // Capture response headers and status from the main navigation
    let statusCode = 0;
    const headers: Record<string, string> = {};

    page.on("response", (response) => {
      if (response.url() === url || response.url() === page.url()) {
        if (statusCode === 0) {
          statusCode = response.status();
          const respHeaders = response.headers();
          for (const [key, value] of Object.entries(respHeaders)) {
            headers[key] = value;
          }
        }
      }
    });

    // Navigate and wait for network to settle (JS-rendered content loads)
    await page.goto(url, {
      waitUntil: "networkidle2",
      timeout: 30000,
    });

    // Wait extra time for late-loading cookie banners
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Get the fully-rendered HTML (includes JS-injected elements)
    const html = await page.content();
    const finalUrl = page.url();

    // Get actual browser cookies
    const browserCookies = await page.cookies();
    const cookies = browserCookies.map((c) => ({
      name: c.name,
      domain: c.domain,
      secure: c.secure,
      httpOnly: c.httpOnly,
      sameSite: c.sameSite || "None",
    }));

    // Take a viewport screenshot
    const screenshotBuffer = await page.screenshot({
      type: "jpeg",
      quality: 75,
    });
    const screenshotBase64 = Buffer.from(screenshotBuffer).toString("base64");

    return { html, headers, finalUrl, statusCode, screenshotBase64, cookies };
  } catch (err) {
    console.error("Puppeteer error, falling back to fetch:", err);
    return fetchWithFallback(url);
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}

// Fallback to simple fetch if Puppeteer fails
async function fetchWithFallback(url: string): Promise<PageData> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    clearTimeout(timeout);

    const html = await res.text();
    const headers: Record<string, string> = {};
    res.headers.forEach((value, key) => {
      headers[key] = value;
    });

    return {
      html,
      headers,
      finalUrl: res.url,
      statusCode: res.status,
      screenshotBase64: "",
      cookies: [],
    };
  } catch {
    return { html: "", headers: {}, finalUrl: url, statusCode: 0, screenshotBase64: "", cookies: [] };
  }
}

async function runScan(id: string, url: string) {
  // Step 1: Crawling — fetch the full page with Puppeteer
  updateScan(id, { status: "crawling" });

  const { html: fullHtml, headers, finalUrl, statusCode, screenshotBase64, cookies } = await fetchFullPage(url);

  // Store the screenshot immediately
  if (screenshotBase64) {
    updateScan(id, { screenshotBase64 });
  }

  // Step 2: Checking cookies — detect cookie consent patterns
  updateScan(id, { status: "checking_cookies" });

  const cookieMatches = detectPatterns(fullHtml, COOKIE_CONSENT_PATTERNS);
  const privacyMatches = detectPatterns(fullHtml, PRIVACY_POLICY_PATTERNS);

  // Check SSL
  const isHttps = finalUrl.startsWith("https://");
  const hasHsts = !!headers["strict-transport-security"];

  // Check for third-party scripts
  const scriptMatches = fullHtml.match(/<script[^>]+src=["']https?:\/\/([^"'/]+)/gi) || [];
  const domain = new URL(finalUrl).hostname;
  const thirdPartyScripts = scriptMatches
    .map((s) => {
      const match = s.match(/src=["']https?:\/\/([^"'/]+)/i);
      return match ? match[1] : null;
    })
    .filter((d): d is string => !!d && !d.includes(domain.replace("www.", "")))
    .filter((v, i, a) => a.indexOf(v) === i);

  // Build a pre-analysis summary for Claude
  const preAnalysis = {
    url: finalUrl,
    statusCode,
    isHttps,
    hasHsts,
    cookieConsentDetected: cookieMatches.length > 0,
    cookieConsentPatterns: cookieMatches.slice(0, 10),
    privacyPolicyDetected: privacyMatches.length > 0,
    privacyPolicyPatterns: privacyMatches.slice(0, 5),
    thirdPartyScriptDomains: thirdPartyScripts.slice(0, 15),
    totalThirdPartyScripts: thirdPartyScripts.length,
    browserCookies: cookies.slice(0, 20).map((c) => ({
      name: c.name,
      domain: c.domain,
      secure: c.secure,
      httpOnly: c.httpOnly,
      sameSite: c.sameSite,
    })),
    totalBrowserCookies: cookies.length,
    securityHeaders: {
      hsts: hasHsts,
      csp: !!headers["content-security-policy"],
      xFrameOptions: !!headers["x-frame-options"],
      xContentType: !!headers["x-content-type-options"],
    },
  };

  // Step 3: Analyzing privacy
  updateScan(id, { status: "analyzing_privacy" });
  await sleep(400);

  // Step 4: Detecting trackers
  updateScan(id, { status: "detecting_trackers" });
  await sleep(400);

  // Step 5: Generating report via Claude
  updateScan(id, { status: "generating_report" });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "sk-ant-your-key-here") {
    updateScan(id, {
      status: "error",
      error: "API key not configured. Please set ANTHROPIC_API_KEY in .env.local",
    });
    return;
  }

  const anthropic = new Anthropic({ apiKey });

  // Send the first 30k chars plus the last 10k chars
  const htmlStart = fullHtml.substring(0, 30000);
  const htmlEnd = fullHtml.length > 30000 ? "\n[...truncated middle...]\n" + fullHtml.substring(fullHtml.length - 10000) : "";
  const truncatedHtml = htmlStart + htmlEnd;

  const prompt = `You are a GDPR compliance auditor for EU websites. Analyse the following website data and provide an accurate compliance report.

Website URL: ${finalUrl}

=== PRE-ANALYSIS RESULTS ===
${JSON.stringify(preAnalysis, null, 2)}

=== HTML CONTENT (rendered by headless browser) ===
${truncatedHtml}

IMPORTANT ANALYSIS GUIDELINES:
- This HTML was captured by a real headless browser (Puppeteer), so JavaScript-rendered cookie banners ARE included in the HTML.
- The pre-analysis detected cookie consent patterns by searching the FULL HTML. If "cookieConsentDetected" is true, the site DOES have a cookie banner — give credit for it, then assess its quality (does it have reject button, granular options, etc.).
- The "browserCookies" field shows ACTUAL cookies set by the website. Analyse these for compliance — are there tracking cookies set before consent? Are cookies properly categorised?
- If privacy policy patterns were detected, the site DOES have a privacy policy link — give credit, then assess completeness.
- Use the third-party script domains to assess tracking. Common trackers: Google Analytics, Facebook Pixel, etc. CDN scripts (cloudflare, cdnjs, googleapis for fonts) are NOT trackers.
- SSL/HTTPS and security headers are already detected — use those facts directly.

Respond with ONLY a valid JSON object (no markdown, no code fences) matching this exact structure:
{
  "overall_score": <number 0-100>,
  "summary": "<2-3 sentence summary>",
  "critical_issues": ["<issue 1>", ...],
  "categories": {
    "cookie_consent": {
      "score": <0-100>,
      "status": "<pass|warning|fail>",
      "findings": ["<finding>", ...],
      "recommendations": ["<recommendation>", ...]
    },
    "privacy_policy": { same structure },
    "third_party_services": { same structure },
    "ssl_security": { same structure },
    "contact_rights": { same structure },
    "data_collection": { same structure }
  }
}

Status thresholds: pass = score >= 70, warning = score 40-69, fail = score < 40.
Be specific in findings — reference actual HTML elements, classes, scripts, or patterns found.
If browser cookies were detected, mention specific cookie names and their purposes.
All text must be in English.`;

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 3000,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";
    const result = JSON.parse(text);

    updateScan(id, { status: "complete", result });
  } catch (err) {
    console.error("Claude API error:", err);
    updateScan(id, {
      status: "error",
      error: "Failed to generate report. Please try again.",
    });
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
