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
      "A voice assistant you can interrupt mid-sentence — it walks you through troubleshooting steps pulled from the actual product manuals, and shows where each answer comes from.",
    contribution:
      "Built the full-duplex audio pipeline and a PDF parser that reads manuals directly, so the assistant retrieves from the real document instead of an OCR guess.",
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
      "Point it at a GitHub repo and ask questions about the codebase. Answers stream in with citations back to the actual source files.",
    contribution:
      "You can switch between repositories mid-conversation, and there's a live progress bar while a new one gets indexed.",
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
      "Flags suspicious Ethereum-style transactions and explains why, so a reviewer can decide whether to hold, monitor, or approve them.",
    contribution:
      "Won the Web3 Security track and placed top 10 of 1,500 teams at Aegis Sandbox v2.0.",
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
      "A Kanban board built around how developers actually plan and ship work.",
    contribution:
      "JWT-based auth and drag-and-drop boards, deployed live so you can click through it instead of taking my word for it.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "GitHub Actions"],
    previewClass: "preview-devboard",
    cover: "/project-covers/DevBoard.png",
    signal: "Developer workspace",
    status: "Live",
    github: "https://github.com/arjun-713/devBoard",
    liveUrl: "https://dev-board-henna.vercel.app/",
  },
];
