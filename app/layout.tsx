import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consynced — Free GDPR Compliance Scanner",
  description:
    "Find out if your website is GDPR compliant in 60 seconds. Free scanning of cookies, privacy policy, and third-party services.",
  openGraph: {
    title: "Consynced — Free GDPR Compliance Scanner",
    description:
      "Is your website GDPR compliant? Find out in 60 seconds — completely free.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consynced — Free GDPR Compliance Scanner",
    description:
      "Is your website GDPR compliant? Find out in 60 seconds — completely free.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
