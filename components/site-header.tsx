"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const updateHeaderState = () => {
      const hero = document.getElementById("home");
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 120 : 240;
      setIsScrolled(window.scrollY > threshold);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState);
    const sections = ["work", "experience", "skills", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-28% 0px -58%", threshold: [0, .25, .5, .75, 1] });
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <Link className="wordmark" href="/" aria-label="Mallikarjun G D home">
        arjun713<span aria-hidden="true">.</span>
      </Link>
      <nav aria-label="Primary navigation">
        {navigation.map((item) => {
          const sectionId = item.href.replace("/#", "");
          return <Link className={activeSection === sectionId ? "is-active" : undefined} aria-current={activeSection === sectionId ? "location" : undefined} href={item.href} key={item.href}>{item.label}</Link>;
        })}
      </nav>
      <div className="header-actions"><a className="resume-link" href="/resume/Mallikarjun_GD_Resume_AI_ENGG.pdf" download>Résumé</a><ThemeToggle /></div>
    </header>
  );
}
