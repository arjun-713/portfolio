export type Project = {
  description: string;
  index: string;
  name: string;
  pinned?: boolean;
  previewClass: string;
  signal: string;
  status: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    index: "01",
    name: "DevDocsAI",
    description:
      "A RAG chatbot that lets users ask questions about public repository documentation with grounded answers.",
    tech: ["Python", "LangChain", "RAG", "FastAPI", "React", "PostgreSQL"],
    pinned: true,
    previewClass: "preview-docs",
    signal: "Repository Q&A",
    status: "Featured",
  },
  {
    index: "02",
    name: "CryptoGuard",
    description:
      "A scam-detection engine that studies wallet activity and flags suspicious cryptocurrency transactions.",
    tech: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "Docker", "React"],
    pinned: true,
    previewClass: "preview-guard",
    signal: "Risk scoring",
    status: "Featured",
  },
  {
    index: "03",
    name: "Jenkins Intelligence",
    description:
      "Developer tooling experiments for plugin ecosystem analysis, retrieval, and open-source workflow support.",
    tech: ["Python", "Jenkins", "DeepEval", "GitHub Actions", "RAG"],
    previewClass: "preview-jenkins",
    signal: "Open source",
    status: "In progress",
  },
  {
    index: "04",
    name: "Portfolio System",
    description:
      "A fast personal site with a minimal terminal-inspired interface, dark mode, and project-first navigation.",
    tech: ["Next.js", "React", "TypeScript", "CSS"],
    previewClass: "preview-portfolio",
    signal: "Personal site",
    status: "Live",
  },
];
