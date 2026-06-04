import { ThemeToggle } from "@/components/theme-toggle";
import { projects } from "@/data/projects";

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

const pinnedProjects = projects.filter((project) => project.pinned).slice(0, 2);

const contactLinks = [
  {
    href: "mailto:mallikarjungd.dn@gmail.com",
    iconUrl: "https://api.iconify.design/pixelarticons/mail.svg",
    label: "Email",
    value: "mallikarjungd.dn@gmail.com",
  },
  {
    href: "https://github.com/arjun-713",
    iconUrl: "https://api.iconify.design/pixelarticons/github.svg",
    label: "GitHub",
    value: "github.com/arjun-713",
  },
  {
    href: "https://linkedin.com/in/mallikarjungd",
    iconUrl: "/icons/linkedin-pixel.svg",
    label: "LinkedIn",
    value: "linkedin.com/in/mallikarjungd",
  },
  {
    href: "https://twitter.com/arjun713",
    iconUrl: "https://api.iconify.design/pixelarticons/message-text.svg",
    label: "Twitter",
    value: "@arjun713",
  },
];

export default function Home() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#home">
          arjun713
        </a>
        <nav className="nav">
          <a href="#about">
            <span>About Me</span>
          </a>
          <a href="#projects">
            <span>Projects</span>
          </a>
          <a href="#experience">
            <span>Experience</span>
          </a>
          <a href="#skills">
            <span>Skills</span>
          </a>
          <a href="#contact">
            <span>Contact</span>
          </a>
        </nav>
        <div className="top-actions">
          <ThemeToggle />
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="meta-line">2nd year CSD student &middot; DSCE</p>
            <h1 className="hero-title">
              Mallikarjun
              <span>G D</span>
            </h1>
            <ol className="role-list">
              {roles.map((role, index) => (
                <li key={role}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{role}</strong>
                </li>
              ))}
            </ol>
            <p className="hero-lede">
              I build AI-powered applications, developer tools, and scalable cloud systems with a
              practical open-source focus.
            </p>
            <div className="hero-actions">
              <a className="cta-button cta-secondary" href="#projects">
                View Projects
              </a>
              <a className="cta-button cta-primary" href="#">
                Download Resume
              </a>
            </div>
          </div>
          <div className="hero-empty" aria-hidden="true" />
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-header">
          <p className="section-label">About Me</p>
          <p className="section-meta">B.E. Computer Science and Design &middot; 2nd year &middot; 8.56 CGPA</p>
        </div>
        <div className="essay-grid">
          <div>
            <h2 className="section-title">Building practical AI systems and developer tools.</h2>
            <p className="body-copy">
              I focus on AI applications, RAG workflows, DevOps automation, and full-stack products
              that solve clear engineering problems.
            </p>
          </div>
          <div className="detail-stack">
            <div>
              <p className="detail-label">Education</p>
              <p>Dayananda Sagar College of Engineering &middot; 8.56 CGPA</p>
            </div>
            <div>
              <p className="detail-label">Focus Areas</p>
              <p>RAG systems &middot; DevOps tooling &middot; Full-stack engineering &middot; Open source</p>
            </div>
            <div>
              <p className="detail-label">Location</p>
              <p>Bengaluru, India &middot; IST (UTC +5:30)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-wide" id="projects">
        <div className="section-header">
          <p className="section-label">Projects</p>
          <p className="section-meta">Pinned builds with preview thumbnails</p>
        </div>
        <div className="pinned-projects">
          {pinnedProjects.map((project) => (
            <article className="project-card pinned-project" key={project.name}>
              <div className={`project-thumb ${project.previewClass}`} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="project-card-copy">
                <p className="inline-meta">
                  {project.index} &middot; {project.status}
                </p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p className="inline-meta">{project.tech.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="section-actions">
          <a className="cta-button cta-secondary" href="/projects">
            View More Projects
          </a>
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
          <p className="section-meta">Work requests and collaboration notes</p>
        </div>
        <div className="contact-grid">
          <div>
            <h2 className="section-title">Send a practical work request.</h2>
            <p className="body-copy">
              Available for AI engineering, MLOps internships, open-source collaboration, and
              developer tooling work.
            </p>
            <div className="contact-link-grid">
              {contactLinks.map((link) => (
                <a
                  className="contact-link"
                  href={link.href}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="pixel-icon-box">
                    <img alt="" className="pixel-social-icon" src={link.iconUrl} />
                  </span>
                  <span>
                    <span className="detail-label">{link.label}</span>
                    <span>{link.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <form
            action="mailto:mallikarjungd.dn@gmail.com"
            className="work-request-form"
            encType="text/plain"
            method="post"
          >
            <label>
              <span>Name</span>
              <input name="name" placeholder="Your name" required type="text" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" placeholder="you@example.com" required type="email" />
            </label>
            <label>
              <span>Work request</span>
              <textarea name="request" placeholder="Project scope, timeline, and context" required />
            </label>
            <button className="cta-button cta-primary" type="submit">
              Send Request
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>AI Engineering &middot; RAG Systems &middot; DevOps Tooling &middot; Open Source</p>
        <p>© 2026 Arjun. All rights reserved.</p>
      </footer>
    </main>
  );
}
