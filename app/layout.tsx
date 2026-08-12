import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mallikarjun G D | AI Engineering, RAG & Developer Tools",
  description:
    "Portfolio of Mallikarjun G D, a GSoC 2026 Jenkins contributor building retrieval systems, AI evaluation pipelines, developer tools, and full-stack applications.",
  keywords: [
    "Mallikarjun G D",
    "AI Engineer",
    "RAG systems",
    "DevOps engineer",
    "Full Stack Engineer",
    "Open Source Developer",
    "Bengaluru AI engineer",
  ],
  openGraph: {
    description:
      "Developer portfolio for Mallikarjun G D focused on AI systems, open source, and developer tooling.",
    siteName: "arjun713",
    title: "Mallikarjun G D | AI Engineer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var t=localStorage.getItem('portfolio-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
