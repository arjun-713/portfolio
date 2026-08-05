import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/#work", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Mallikarjun G D home">
        arjun713<span aria-hidden="true">.</span>
      </Link>
      <nav aria-label="Primary navigation">
        {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
      </nav>
      <div className="header-actions"><a className="resume-link" href="/resume.pdf">Résumé</a><ThemeToggle /></div>
    </header>
  );
}
