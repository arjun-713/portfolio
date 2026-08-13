"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/#work", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/blogs", label: "Blogs" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header liquid-glass-wrapper">
      <svg className="liquid-glass-defs" aria-hidden="true" focusable="false">
        <filter id="navbar-refraction" x="-12%" y="-35%" width="124%" height="170%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.055" numOctaves="2" seed="17" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.2" result="softNoise" />
          <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="18" xChannelSelector="R" yChannelSelector="B" result="refracted" />
          <feSpecularLighting in="softNoise" surfaceScale="2" specularConstant=".45" specularExponent="24" lightingColor="#ddecff" result="specular">
            <fePointLight x="-140" y="-90" z="180" />
          </feSpecularLighting>
          <feComposite in="specular" in2="SourceAlpha" operator="in" result="specularMask" />
          <feBlend in="refracted" in2="specularMask" mode="screen" />
        </filter>
      </svg>
      <div className="liquid-glass-effect" aria-hidden="true" />
      <div className="liquid-glass-tint" aria-hidden="true" />
      <div className="liquid-glass-shine" aria-hidden="true" />
      <div className="liquid-glass-content">
      <Link className="wordmark" href="/" aria-label="Mallikarjun G D home">
        arjun713<span aria-hidden="true">.</span>
      </Link>
      <nav className={menuOpen ? "is-open" : undefined} aria-label="Primary navigation" id="primary-navigation">
        {navigation.map((item) => <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="resume-link" href="/resume/Mallikarjun_GD_Resume_AI_ENGG.pdf" download>Résumé</a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <ThemeToggle />
      </div>
      </div>
    </header>
  );
}
