import type { Metadata } from "next";
import { Fira_Code, JetBrains_Mono, Jersey_10 } from "next/font/google";
import "./globals.css";

const display = Jersey_10({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const code = Fira_Code({
  subsets: ["latin"],
  variable: "--font-code",
});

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
      <body className={`${display.variable} ${mono.variable} ${code.variable}`}>
        {children}
      </body>
    </html>
  );
}
