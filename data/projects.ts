export type Project = {
  contribution: string;
  description: string;
  evidence?: string;
  github?: string;
  id: string;
  index: string;
  liveUrl?: string;
  meta: string;
  name: string;
  pinned?: boolean;
  previewClass: string;
  cover: string;
  signal: string;
  status: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "friday",
    index: "01",
    meta: "Voice RAG · In development",
    name: "Friday",
    description:
      "Voice-first troubleshooting assistant grounded in official manuals, with interruption handling and citation-backed diagnostic steps.",
    contribution:
      "Full-duplex voice pipeline with native PDF parsing and retrieval-ready documentation.",
    tech: ["Next.js", "FastAPI", "Pydantic", "PDF parsing", "RAG"],
    pinned: true,
    previewClass: "preview-friday",
    cover: "/project-covers/Friday.png",
    signal: "Voice RAG copilot",
    status: "In progress",
  },
  {
    id: "devdocsai",
    index: "02",
    meta: "Full-stack AI · Live",
    name: "DevDocs AI",
    description:
      "Ask questions about any GitHub repository and receive source-grounded answers with citations.",
    contribution:
      "Streaming answers, repository context switching, and ingestion progress for multi-repository conversations.",
    tech: ["Next.js", "FastAPI", "ChromaDB", "Gemini API", "RAG", "SSE"],
    pinned: true,
    previewClass: "preview-docs",
    cover: "/project-covers/DevDocs.png",
    signal: "Repository Q&A",
    status: "Complete project",
    github: "https://github.com/arjun-713/DevDocs-AI",
    liveUrl: "https://dev-docs-ai-kappa.vercel.app/",
  },
  {
    id: "cryptoguard",
    index: "03",
    meta: "Hackathon winner · 2026",
    name: "CryptoGuard",
    description:
      "Crypto-risk dashboard that explains suspicious Ethereum-style transactions and supports hold, monitor, or authorize decisions.",
    contribution:
      "Web3Sec Track Prize winner; placed in the top 10 of 1,500 teams at Sandbox v2.0.",
    tech: ["React", "Vite", "Python", "FastAPI", "Gemini API", "Vercel"],
    pinned: true,
    previewClass: "preview-guard",
    cover: "/project-covers/Cryptoguard.png",
    signal: "Risk scoring",
    status: "Prototype",
    github: "https://github.com/arjun-713/cryptoguard",
    liveUrl: "https://cryptoguard-mauve.vercel.app/",
  },
  {
    id: "devboard",
    index: "04",
    meta: "Developer workspace · Live",
    name: "DevBoard",
    description:
      "A developer-focused Kanban workspace for planning, shipping, and tracking engineering work.",
    contribution:
      "JWT authentication, drag-and-drop boards, and a demo-ready workflow for recruiter walkthroughs.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "GitHub Actions"],
    previewClass: "preview-devboard",
    cover: "/project-covers/DevBoard.png",
    signal: "Developer workspace",
    status: "Live",
    github: "https://github.com/arjun-713/devBoard",
    liveUrl: "https://dev-board-henna.vercel.app/",
  },
];
