import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { site, siteUrl } from "@/data/site";

const baseUrl = siteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: "Mallikarjun G D | AI Engineer, RAG & Developer Tools", template: "%s | Mallikarjun G D" },
  description: site.description,
  keywords: [
    "Mallikarjun G D",
    "AI Engineer",
    "RAG systems",
    "DevOps engineer",
    "Full Stack Engineer",
    "Open Source Developer",
    "Bengaluru AI engineer",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    description: site.description,
    siteName: site.handle,
    title: "Mallikarjun G D | AI Engineer, RAG & Developer Tools",
    type: "website",
    url: "/",
  },
  twitter: { card: "summary", title: "Mallikarjun G D | AI Engineer", description: site.description },
  icons: {
    icon: "/arjun713-favicon-dark.svg",
    shortcut: "/arjun713-favicon-dark.svg",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${baseUrl}/#profile`,
      url: baseUrl,
      mainEntity: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: site.name,
      alternateName: "arjun713",
      email: site.email,
      jobTitle: "AI Engineering student and open-source contributor",
      description: site.description,
      url: baseUrl,
      sameAs: [site.github, site.linkedin, site.jenkinsAuthor],
      homeLocation: { "@type": "Place", name: site.location },
      knowsAbout: ["RAG", "GraphRAG", "LLM evaluation", "FastAPI", "Next.js", "Jenkins", "developer tooling"],
    },
    { "@type": "WebSite", "@id": `${baseUrl}/#website`, name: site.handle, url: baseUrl, publisher: { "@id": `${baseUrl}/#person` } },
  ],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
