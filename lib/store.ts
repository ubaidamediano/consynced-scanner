export interface CategoryResult {
  score: number;
  status: "pass" | "warning" | "fail";
  findings: string[];
  recommendations: string[];
}

export interface ScanResult {
  overall_score: number;
  summary: string;
  critical_issues: string[];
  categories: Record<string, CategoryResult>;
}

export interface ScanEntry {
  id: string;
  url: string;
  status: "pending" | "crawling" | "checking_cookies" | "analyzing_privacy" | "detecting_trackers" | "generating_report" | "complete" | "error";
  result: ScanResult | null;
  error: string | null;
  createdAt: number;
  screenshotBase64: string | null;
}

// Use globalThis to persist across hot-reloads in development
const globalStore = globalThis as unknown as {
  __consynced_scans?: Map<string, ScanEntry>;
};

if (!globalStore.__consynced_scans) {
  globalStore.__consynced_scans = new Map<string, ScanEntry>();
}

const scans = globalStore.__consynced_scans;

export function createScan(id: string, url: string): ScanEntry {
  const entry: ScanEntry = {
    id,
    url,
    status: "pending",
    result: null,
    error: null,
    createdAt: Date.now(),
    screenshotBase64: null,
  };
  scans.set(id, entry);
  return entry;
}

export function getScan(id: string): ScanEntry | undefined {
  const scan = scans.get(id);
  if (scan && Date.now() - scan.createdAt > 24 * 60 * 60 * 1000) {
    scans.delete(id);
    return undefined;
  }
  return scan;
}

export function updateScan(id: string, update: Partial<ScanEntry>): void {
  const scan = scans.get(id);
  if (scan) {
    Object.assign(scan, update);
  }
}
