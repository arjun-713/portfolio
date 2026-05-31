import { ThemeToggle } from "@/components/theme-toggle";

const roles = ["Full Stack Engineer", "AI Engineer", "DevOps Engineer"];

const experience = [
  {
    year: "2026",
    title: "GSoC Contributor",
    org: "Jenkins",
    state: "Active",
  },
  {
    year: "2024 - Present",
    title: "Open Source Contributor",
    org: "Multiple Repositories",
    state: "Ongoing",
  },
  {
    year: "2023 - Present",
    title: "Personal Projects",
    org: "AI + DevOps + Full Stack",
    state: "Building",
  },
];

const projects = [
  {
    index: "01",
    name: "DevDocsAI",
    description:
      "A RAG chatbot that allows users to ask questions about any public repository documentation.",
    tech: ["Python", "LangChain", "RAG", "FastAPI", "React", "PostgreSQL"],
  },
  {
    index: "02",
    name: "CryptoGuard",
    description:
      "A cryptocurrency scam detection engine that analyzes wallet transactions and detects scams.",
    tech: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "Docker", "React"],
  },
];

const skillGroups = [
  {
    title: "AI / RAG",
    items: [
      "RAG Pipelines",
      "FAISS",
      "DeepEval",
      "LLM-as-a-Judge",
      "Ollama",
      "Mistral GGUF",
      "Presidio",
      "NetworkX",
    ],
  },
  {
    title: "Engineering",
    items: ["Python", "Java", "Jenkins Plugin API", "GitHub Actions", "Docker", "Linux"],
  },
  {
    title: "Web",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "VS Code", "Postman", "Figma", "Markdown", "Linux CLI"],
  },
];

const stats = [
  { label: "Roles", value: "03", width: "78%" },
  { label: "Featured Projects", value: "02", width: "56%" },
  { label: "Focus Areas", value: "04", width: "72%" },
  { label: "Contact Channels", value: "04", width: "64%" },
];

export default function Home() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#home">
          arjun713
        </a>
        <nav className="nav">
          <a href="#about">About Me</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="top-actions">
          <ThemeToggle />
          <a className="resume-link" href="#">
            Download Resume
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <p className="meta-line">AI ENGINEER &middot; OPEN SOURCE BUILDER &middot; BANGALORE</p>
        <div className="hero-grid">
          <div>
            <p className="eyebrow">AI Engineer & Open Source Builder</p>
            <h1 className="hero-title">
              Mallikarjun
              <span>G D</span>
            </h1>
            <p className="hero-lede">
              I&apos;m Mallikarjun GD, a 2nd year Computer Science and Design student at Dayananda
              Sagar College of Engineering. I build AI-powered applications, developer tools, and
              scalable cloud systems. Passionate about open-source and solving real-world problems
              through code.
            </p>
          </div>
          <div className="hero-side">
            <ol className="role-list">
              {roles.map((role, index) => (
                <li key={role}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{role}</strong>
                </li>
              ))}
            </ol>
            <div className="hero-actions">
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-header">
          <p className="section-label">About Me</p>
          <p className="section-meta">B.E. Computer Science and Design &middot; 2nd year</p>
        </div>
        <div className="essay-grid">
          <div>
            <h2 className="section-title">I engineer systems that think, learn, and scale.</h2>
            <p className="body-copy">
              I build AI-powered applications, developer tools, and scalable cloud systems.
              Passionate about open-source and solving real-world problems through code.
            </p>
          </div>
          <div className="detail-stack">
            <div>
              <p className="detail-label">Education</p>
              <p>Dayananda Sagar College of Engineering</p>
            </div>
            <div>
              <p className="detail-label">Focus Areas</p>
              <p>AI/ML Systems &middot; DevOps &middot; Full Stack Engineering &middot; Open Source</p>
            </div>
            <div>
              <p className="detail-label">Location</p>
              <p>India &middot; Bangalore &middot; IST (UTC +5:30)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section progress-section" aria-labelledby="current-progress">
        <div className="section-header">
          <p className="section-label" id="current-progress">
            Current Progress
          </p>
          <p className="section-meta">Portfolio snapshot</p>
        </div>
        <div className="stats-list">
          {stats.map((stat) => (
            <div className="stat-row" key={stat.label}>
              <div className="stat-copy">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
              <div className="stat-bar">
                <span style={{ width: stat.width }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-wide" id="projects">
        <div className="section-header">
          <p className="section-label">Projects</p>
          <p className="section-meta">Featured Projects</p>
        </div>
        <div className="list-block">
          {projects.map((project) => (
            <article className="list-item" key={project.name}>
              <div className="list-prefix">{project.index}</div>
              <div className="list-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p className="inline-meta">{project.tech.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-wide" id="experience">
        <div className="section-header">
          <p className="section-label">Experience</p>
          <p className="section-meta">GSoC 2026 @ Jenkins</p>
        </div>
        <p className="body-copy section-intro">
          Selected as a Google Summer of Code 2026 contributor for the Jenkins community, working
          on AI-powered developer tooling and plugin ecosystem intelligence.
        </p>
        <div className="list-block">
          {experience.map((item) => (
            <article className="list-item" key={`${item.year}-${item.title}`}>
              <div className="list-prefix">{item.year}</div>
              <div className="list-content">
                <h3>{item.title}</h3>
                <p>{item.org}</p>
                <p className="inline-meta">{item.state}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-header">
          <p className="section-label">Skills</p>
          <p className="section-meta">Tech Stack</p>
        </div>
        <div className="accordion-list">
          {skillGroups.map((group) => (
            <details className="accordion" key={group.title} open={group.title === "AI / RAG"}>
              <summary>
                <span>{group.title}</span>
                <span>{String(group.items.length).padStart(2, "0")}</span>
              </summary>
              <div className="accordion-panel">
                <p>{group.items.join(" · ")}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-header">
          <p className="section-label">Contact</p>
          <p className="section-meta">Let&apos;s Build Something Useful.</p>
        </div>
        <div className="essay-grid">
          <div>
            <h2 className="section-title">Open to practical AI engineering and open-source work.</h2>
            <p className="body-copy">
              Open to AI Engineering and MLOps internship opportunities, open-source
              collaborations, and practical developer tooling work.
            </p>
          </div>
          <div className="detail-stack">
            <div>
              <p className="detail-label">Email</p>
              <p>mallikarjungd.dn@gmail.com</p>
            </div>
            <div>
              <p className="detail-label">LinkedIn</p>
              <p>linkedin.com/in/mallikarjungd</p>
            </div>
            <div>
              <p className="detail-label">GitHub</p>
              <p>github.com/arjun-713</p>
            </div>
            <div>
              <p className="detail-label">Location</p>
              <p>Bengaluru, India</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>AI Engineering &middot; RAG Systems &middot; DevOps Tooling &middot; Open Source</p>
        <p>© 2026 Arjun. All rights reserved.</p>
      </footer>
    </main>
  );
}
