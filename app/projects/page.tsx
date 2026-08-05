import { SiteHeader } from "@/components/site-header";
const projects = [
  { id: "jenkins-ai-chatbot", meta: "01 / Open source · GSoC 2026", name: "Jenkins AI-Powered Chatbot", previewClass: "preview-jenkins", problem: "Problem: Jenkins information is distributed across documentation, plugin metadata, repositories, and community resources.", contribution: "Contribution: implemented CI-based RAG evaluation and worked on hybrid retrieval, provider support, log sanitization, and build-failure diagnosis.", evidence: "Evidence: faithfulness, answer relevancy, and contextual recall exceeded the 0.85 evaluation benchmark; contextual recall reached approximately 0.92.", tech: "Python · FastAPI · FAISS · DeepEval · NetworkX · Presidio · GitHub Actions · React", status: "Active" },
  { id: "devdocsai", meta: "02 / Independent project", name: "DevDocsAI", previewClass: "preview-docs", problem: "Problem: repository documentation is difficult to search when users do not know the exact file, term, or section containing an answer.", contribution: "Built: asynchronous repository crawling, document processing and retrieval, grounded answer generation, a FastAPI backend, and a streamed Next.js interface.", tech: "Python · FastAPI · LangChain · ChromaDB · Gemini embeddings · Next.js · SSE", status: "Complete project" },
  { id: "cryptoguard", meta: "03 / Independent project", name: "CryptoGuard", previewClass: "preview-guard", problem: "Problem: suspicious cryptocurrency activity is difficult to inspect when account, transaction, and broker risk signals are separated.", contribution: "Built: transaction analysis, machine-learning risk scoring, an API and database layer, and a dashboard for reviewing flagged activity.", tech: "Python · Machine Learning · FastAPI · PostgreSQL · Docker · React", status: "Prototype" },
];

export default function ProjectsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="archive-hero dossier-frame">
        <p className="overline">Projects</p>
        <h1>Selected engineering work.</h1>
        <p>Open-source and independent projects in applied AI, developer tooling, and full-stack systems.</p>
      </section>
      <section className="archive-list" aria-label="All projects">
        {projects.map((project) => (
          <article className="archive-entry" id={project.id} key={project.name}>
            <div className={`project-diagram ${project.previewClass}`} aria-hidden="true"><span /><span /><span /><span /></div>
            <div><p className="project-meta">{project.meta}</p><h2>{project.name}</h2><p>{project.problem}</p><p className="project-contribution">{project.contribution}</p>{project.evidence ? <p className="project-evidence">{project.evidence}</p> : null}<small>{project.tech}</small><strong className="archive-status">{project.status}</strong></div>
          </article>
        ))}
      </section>
    </main>
  );
}
