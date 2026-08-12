import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Technical Skills",
  description: "Technical skills used by Mallikarjun G D across RAG, AI evaluation, backend engineering, frontend development, databases, Docker, Linux, and CI/CD.",
  alternates: { canonical: "/capabilities" },
};

const capabilities = [
  { number: "01", title: "Retrieval & evaluation", detail: "RAG pipelines, hybrid search, reranking, GraphRAG, embeddings, FAISS, ChromaDB, DeepEval, LLM-as-judge." },
  { number: "02", title: "Backend & data", detail: "Python, FastAPI, REST APIs, asynchronous services, PostgreSQL, data processing, model and provider integration." },
  { number: "03", title: "Frontend", detail: "React, Next.js, TypeScript, streamed responses, responsive interfaces, and developer-facing product workflows." },
  { number: "04", title: "Infrastructure & open source", detail: "Docker, Linux, GitHub Actions, CI/CD, Git, Jenkins plugin workflows, testing, and contributor documentation.", tools: [
    { label: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" }, { label: "GitHub Actions", icon: "https://cdn.simpleicons.org/githubactions/2088FF" }, { label: "Linux", icon: "https://cdn.simpleicons.org/linux/FCC624" }, { label: "CI/CD", icon: "https://cdn.simpleicons.org/githubactions/2088FF" }, { label: "Git", icon: "https://cdn.simpleicons.org/git/F05032" }, { label: "Jenkins workflows", icon: "https://cdn.simpleicons.org/jenkins/D24939" },
  ] },
];

export default function CapabilitiesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="archive-hero dossier-frame">
        <p className="overline">Technical skills</p>
        <h1>Technologies used across my projects.</h1>
        <p>Grouped by problem area so the stack is quick to scan.</p>
      </section>
      <section className="capability-grid capability-archive" aria-label="Engineering capabilities">
        {capabilities.map((capability) => <article key={capability.number}><span>{capability.number}</span><h2>{capability.title}</h2><p>{capability.detail}</p>{capability.tools ? <ul className="skill-logo-list" aria-label="Infrastructure technologies">{capability.tools.map((tool) => <li key={tool.label}><img alt="" src={tool.icon} /><span>{tool.label}</span></li>)}</ul> : null}</article>)}
      </section>
    </main>
  );
}
