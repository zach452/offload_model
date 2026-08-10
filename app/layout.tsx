import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OFFLOAD — Darkroom × Hark",
  description:
    "OFFLOAD scores the strategic opportunity of a Hark use case and the effectiveness of the creative that communicates it, then diagnoses what to do next.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
