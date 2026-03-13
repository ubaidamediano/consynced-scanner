import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function validateUrl(input: string): string | null {
  let url = input.trim();

  if (!url) return null;

  // Add protocol if missing
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    if (!parsed.hostname.includes(".")) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

export function getScoreColor(score: number): string {
  if (score >= 90) return "#16A34A";
  if (score >= 70) return "#16A34A";
  if (score >= 40) return "#F5A623";
  return "#E8001D";
}

export function getScoreLabel(score: number): { label: string; sublabel: string } {
  if (score >= 90) return { label: "Excellent", sublabel: "Your site is well-compliant" };
  if (score >= 70) return { label: "Good", sublabel: "Minor improvements needed" };
  if (score >= 40) return { label: "Needs Improvement", sublabel: "Several issues found" };
  return { label: "High Risk", sublabel: "Urgent action required" };
}

export function getStatusColor(status: "pass" | "warning" | "fail"): string {
  switch (status) {
    case "pass":
      return "#16A34A";
    case "warning":
      return "#F5A623";
    case "fail":
      return "#E8001D";
  }
}
