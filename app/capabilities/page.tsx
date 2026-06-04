import type { Metadata } from "next";

import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "AI Engineering, RAG, DevOps | Mallikarjun G D",
  description:
    "Mallikarjun G D builds AI applications, RAG systems, DevOps automation, and full-stack developer tools.",
};

const capabilities = [
  {
    title: "AI Applications",
    copy: "Applied AI products with retrieval, evaluation, and clear product workflows.",
  },
  {
    title: "RAG Systems",
    copy: "Repository-aware retrieval pipelines, grounded answer generation, and practical eval loops.",
  },
  {
    title: "DevOps Tooling",
    copy: "Automation around CI, GitHub Actions, containerized services, and open-source maintenance.",
  },
  {
    title: "Full-Stack Builds",
    copy: "React and Next.js interfaces backed by Python, FastAPI, PostgreSQL, and deployment-ready systems.",
  },
];

export default function CapabilitiesPage() {
  return (
    <main className="page projects-page">
      <header className="topbar">
        <a className="brand" href="/">
          arjun713
        </a>
        <nav className="nav">
          <a href="/#about">
            <span>About Me</span>
          </a>
          <a href="/#projects">
            <span>Projects</span>
          </a>
          <a href="/#experience">
            <span>Experience</span>
          </a>
          <a href="/#skills">
            <span>Skills</span>
          </a>
          <a href="/#contact">
            <span>Contact</span>
          </a>
        </nav>
        <div className="top-actions">
          <ThemeToggle />
        </div>
      </header>

      <section className="projects-hero">
        <div>
          <p className="meta-line">Capabilities</p>
          <h1 className="section-title">AI systems, RAG workflows, and developer tooling.</h1>
        </div>
        <p className="body-copy">
          A concise overview of the engineering areas I work across, kept off the main navigation
          so the portfolio stays focused.
        </p>
      </section>

      <section className="capabilities-grid" aria-label="Engineering capabilities">
        {capabilities.map((item, index) => (
          <article className="capability-item" key={item.title}>
            <p className="inline-meta">{String(index + 1).padStart(2, "0")}</p>
            <h2>{item.title}</h2>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
