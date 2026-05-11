import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TruthTrack — Anonymous Productivity Tracking",
  description: "Anonymous aggregate productivity data to help teams understand real work levels without individual surveillance."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1f3e8f48-36e7-48ec-8858-f88192212e80"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
