import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mallikarjun G D | AI Engineer",
  description:
    "Developer portfolio for Mallikarjun G D focused on AI systems, open source, and developer tooling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
