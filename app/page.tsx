import Link from "next/link";
import { CheckBadgeIcon, CircleStackIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline";

import { SiteHeader } from "@/components/site-header";
const featuredProjects = [
  {
    index: "01", meta: "Open source · GSoC 2026", name: "Jenkins AI-Powered Chatbot", previewClass: "preview-jenkins",
    summary: "An AI assistant for finding and explaining Jenkins resources through natural-language questions.",
    contribution: "My contribution: built a repeatable LLM-as-judge evaluation workflow in CI and am developing hybrid GraphRAG retrieval and build-log diagnosis tooling.",
    evidence: "Evidence: evaluation runs exceeded the 0.85 benchmark for faithfulness, answer relevancy, and contextual recall; contextual recall reached approximately 0.92.",
    tech: ["Python", "FastAPI", "FAISS", "DeepEval", "NetworkX", "GitHub Actions", "React"], href: "/projects#jenkins-ai-chatbot",
  },
  {
    index: "02", meta: "Independent project", name: "DevDocsAI", previewClass: "preview-docs",
    summary: "A documentation assistant that indexes a public GitHub repository and returns grounded answers with source context.",
    contribution: "Built an asynchronous repository crawler, document chunking and retrieval pipeline, FastAPI backend, and a Next.js interface with streamed responses.",
    tech: ["Python", "FastAPI", "LangChain", "ChromaDB", "Gemini embeddings", "Next.js", "SSE"], href: "/projects#devdocsai",
  },
  {
    index: "03", meta: "Independent project", name: "CryptoGuard", previewClass: "preview-guard",
    summary: "A risk-analysis application for inspecting suspicious cryptocurrency accounts, transactions, and broker activity.",
    contribution: "Built the transaction-analysis workflow, machine-learning risk scoring API, data layer, and React dashboard.",
    tech: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "Docker", "React"], href: "/projects#cryptoguard",
  },
];

const capabilities = [
  { number: "01", title: "Retrieval & evaluation", detail: "RAG, hybrid retrieval, reranking, GraphRAG, FAISS, ChromaDB, DeepEval, LLM-as-judge." },
  { number: "02", title: "Backend & data", detail: "Python, FastAPI, PostgreSQL, REST APIs, asynchronous processing, data pipelines." },
  { number: "03", title: "Frontend", detail: "React, Next.js, TypeScript, streamed interfaces, component-based UI development." },
  {
    number: "04", title: "Infrastructure", detail: "Docker, GitHub Actions, Linux, CI/CD, Git, Jenkins development workflows.",
    tools: [
      { label: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
      { label: "GitHub Actions", icon: "https://cdn.simpleicons.org/githubactions/2088FF" },
      { label: "Linux", icon: "https://cdn.simpleicons.org/linux/FCC624" },
      { label: "CI/CD", icon: "https://cdn.simpleicons.org/githubactions/2088FF" },
      { label: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { label: "Jenkins development workflows", icon: "https://cdn.simpleicons.org/jenkins/D24939" },
    ],
  },
];

const contactLinks = [
  { href: "mailto:mallik713arjun@gmail.com", label: "Email", value: "mallik713arjun@gmail.com" },
  { href: "https://github.com/arjun-713", label: "GitHub", value: "github.com/arjun-713" },
  { href: "https://linkedin.com/in/mallikarjungd", label: "LinkedIn", value: "linkedin.com/in/mallikarjungd" },
];

function SectionHeading({ title, detail }: { title: string; detail?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {detail ? <p>{detail}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero dossier-frame" id="home">
        <div className="hero-copy">
          <p className="overline">Mallikarjun G D · Bengaluru, India</p>
          <h1>I build AI systems and developer tools.</h1>
          <p className="hero-intro">
            Computer Science and Design student and GSoC 2026 contributor at Jenkins, working on
            retrieval systems, evaluation pipelines, and open-source tools for developers.
          </p>
          <div className="action-row">
            <a className="button button-primary" href="#work">View projects</a>
            <a className="button button-quiet" href="/resume.pdf">View résumé</a>
            <a className="hero-github" href="https://github.com/arjun-713" rel="noreferrer" target="_blank">GitHub ↗</a>
          </div>
        </div>
        <aside className="hero-index" aria-label="Portfolio index">
          <p>Current work</p>
          <div className="index-mark" aria-hidden="true"><i /><i /><i /></div>
          <dl>
            <div><dt>Role</dt><dd>GSoC 2026 Contributor</dd></div>
            <div><dt>Community</dt><dd>Jenkins</dd></div>
            <div><dt>Focus</dt><dd>RAG evaluation · GraphRAG · developer tooling</dd></div>
            <div><dt>Availability</dt><dd>AI/ML and software engineering internships</dd></div>
          </dl>
        </aside>
      </section>

      <section className="proof-strip" aria-label="Career highlights">
        <p>Google Summer of Code 2026</p><span aria-hidden="true" />
        <p>Jenkins open source</p><span aria-hidden="true" />
        <p>RAG evaluation in CI</p><span aria-hidden="true" />
        <p>Python · FastAPI · React</p>
      </section>

      <section className="section work-section" id="work">
        <SectionHeading title="Selected projects" detail="Open-source and independent work in retrieval, evaluation, and applied AI." />
        <div className="project-list">
          {featuredProjects.map((project) => (
            <article className="project-entry" key={project.name}>
              <div className={`project-diagram ${project.previewClass}`} aria-hidden="true"><span /><span /><span /><span /></div>
              <div className="project-content">
                <p className="project-meta">{project.index} / {project.meta}</p>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <p className="project-contribution">{project.contribution}</p>
                {project.evidence ? <p className="project-evidence">{project.evidence}</p> : null}
                <ul aria-label={`${project.name} technologies`}>
                  {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <Link className="project-link" href={project.href}>View project details <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/projects">View project archive <span aria-hidden="true">→</span></Link>
      </section>

      <section className="experience-section dossier-frame" id="experience">
        <SectionHeading title="Open-source experience" detail="Current role and verified contributions." />
        <div className="experience-lead">
          <div className="experience-title">
            <p className="overline">May 2026—Present</p>
            <h3><span>Google Summer of Code</span> Contributor · Jenkins</h3>
          </div>
          <p>
            Contributing to the Jenkins resources AI chatbot, which helps users retrieve and understand
            documentation, plugin information, and other Jenkins resources through natural-language questions.
          </p>
          <div className="jenkins-mark" aria-label="Jenkins community">J</div>
        </div>
        <div className="evidence-grid">
          <article><CircleStackIcon className="evidence-icon" aria-hidden="true" /><div><h3>Scope</h3><p>Retrieval quality, LLM evaluation, provider integration, GraphRAG, build-log analysis, and user-facing plugin workflows.</p></div></article>
          <article><CheckBadgeIcon className="evidence-icon" aria-hidden="true" /><div><h3>Delivered</h3><p>A reproducible LLM-as-judge evaluation pipeline in GitHub Actions, retrieval reliability improvements, and reviewable log-sanitization workflows.</p></div></article>
          <article><WrenchScrewdriverIcon className="evidence-icon" aria-hidden="true" /><div><h3>Current work</h3><p>Hybrid GraphRAG retrieval for relationship-heavy Jenkins questions and focused build-failure diagnosis from sanitized logs.</p></div></article>
        </div>
        <div className="experience-note"><p>Earlier Jenkins contributions</p><span>Fixed setup and frontend crashes and improved contributor documentation through merged pull requests before the GSoC coding period.</span></div>
      </section>

      <section className="section capabilities-section" id="skills">
        <SectionHeading title="Technical skills" detail="Tools used in projects, grouped by the work they support." />
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article key={capability.number}>
              <span>{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.detail}</p>
              {capability.tools ? (
                <ul className="skill-logo-list" aria-label="Infrastructure technologies">
                  {capability.tools.map((tool) => <li key={tool.label}><img alt="" src={tool.icon} /><span>{tool.label}</span></li>)}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <SectionHeading title="About" />
        <div className="about-copy">
          <p>I am a second-year B.E. Computer Science and Design student at Dayananda Sagar College of Engineering. Most of my work sits between applied AI and software engineering: retrieval systems, evaluation pipelines, developer tools, and full-stack interfaces.</p>
          <p className="working-approach">I prefer measurable evaluation, explicit technical trade-offs, and systems that are straightforward to inspect and test.</p>
          <dl>
            <div><dt>Education</dt><dd>B.E. Computer Science and Design · DSCE · 8.56/10 CGPA · 2024—2028</dd></div>
            <div><dt>Based in</dt><dd>Bengaluru, India · IST (UTC +5:30)</dd></div>
          </dl>
        </div>
      </section>

      <section className="contact-section dossier-frame" id="contact">
        <SectionHeading title="Contact" detail="Open to AI/ML and software engineering internships, open-source collaboration, and developer-tooling work." />
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a href={link.href} key={link.label} rel="noreferrer" target={link.href.startsWith("mailto:") ? undefined : "_blank"}>
              <span>{link.label}</span><strong>{link.value}</strong><i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </section>

      <footer><p>AI systems · Retrieval · Developer tools</p><p>© 2026 Mallikarjun G D</p></footer>
    </main>
  );
}
