import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DecisionLog — Track decisions buried in Slack threads",
  description: "Scans Slack conversations for decision keywords, extracts context, and maintains a searchable decision log with stakeholders and timelines."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c44da55f-8720-4213-9a21-c0653dcbb3c2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
