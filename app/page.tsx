import { TerminalPanel } from "@/components/terminal-panel";

const roles = ["FULL STACK ENGINEER", "AI ENGINEER", "DEVOPS ENGINEER"];

const projects = [
  {
    index: "01",
    name: "DEVDOCSAI",
    description:
      "A RAG chatbot that allows users to ask questions about any public repository documentation.",
    tech: ["PYTHON", "LANGCHAIN", "RAG", "FASTAPI", "REACT", "POSTGRESQL"],
  },
  {
    index: "02",
    name: "CRYPTOGUARD",
    description:
      "A cryptocurrency scam detection engine that analyzes wallet transactions and detects scams.",
    tech: ["PYTHON", "ML", "FASTAPI", "POSTGRESQL", "DOCKER", "REACT"],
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

export default function Home() {
  return (
    <main className="site-shell">
      <nav className="topbar">
        <a className="brand" href="#hero">
          arjun713
        </a>
        <div className="nav-links">
          <a href="#about">About Me</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a className="cta-link" href="#contact">
            Contact
          </a>
        </div>
      </nav>

      <section className="hero section-frame" id="hero">
        <div className="hero-copy">
          <p className="eyebrow">&gt; AI ENGINEER &amp; OPEN SOURCE BUILDER</p>
          <h1 className="hero-title">
            MALLIKARJUN
            <span>GD_</span>
          </h1>
          <ol className="role-list">
            {roles.map((role, index) => (
              <li key={role}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{role}</strong>
              </li>
            ))}
          </ol>
          <div className="hero-actions">
            <a className="button-primary" href="#contact">
              OPEN TO WORK
            </a>
            <a className="button-ghost" href="#">
              DOWNLOAD RESUME
            </a>
          </div>
          <p className="terminal-prompt">root@mallikarjun:~$ _</p>
        </div>
        <TerminalPanel />
      </section>

      <section className="section-frame section-grid" id="about">
        <div>
          <p className="section-kicker">01</p>
          <h2 className="section-title">ABOUT ME_</h2>
          <h3 className="section-headline">
            I ENGINEER SYSTEMS THAT <span>THINK, LEARN,</span> AND SCALE.
          </h3>
          <p className="section-copy">
            I&apos;m Mallikarjun GD, a 2nd year Computer Science and Design student at Dayananda
            Sagar College of Engineering. I build AI-powered applications, developer tools, and
            scalable cloud systems. Passionate about open-source and solving real-world problems
            through code.
          </p>

          <div className="info-grid">
            <article className="info-card">
              <p className="card-label">EDUCATION</p>
              <p>B.E. Computer Science and Design</p>
              <p>2nd year</p>
              <p>Dayananda Sagar College of Engineering</p>
            </article>
            <article className="info-card">
              <p className="card-label">FOCUS AREAS</p>
              <p>AI/ML Systems</p>
              <p>DevOps</p>
              <p>Full Stack Engineering</p>
              <p>Open Source</p>
            </article>
            <article className="info-card">
              <p className="card-label">LOCATION</p>
              <p>India</p>
              <p>Bangalore</p>
              <p className="card-label top-space">TIMEZONE</p>
              <p>IST (UTC +5:30)</p>
            </article>
          </div>
        </div>

        <div className="blueprint">
          <div className="blueprint-node node-a">AI SYSTEMS</div>
          <div className="blueprint-node node-b">CLOUD INFRA</div>
          <div className="blueprint-node node-c">DATA PIPELINES</div>
          <div className="blueprint-node node-d">USER INTERFACE</div>
          <div className="brain-sketch" aria-hidden="true" />
          <div className="blueprint-ring" />
          <svg className="blueprint-lines" viewBox="0 0 420 320" aria-hidden="true">
            <path d="M48 64 H180 V110 H250" />
            <path d="M92 140 H200 V208 H330" />
            <path d="M138 230 H290 V268 H360" />
            <circle cx="180" cy="64" r="5" />
            <circle cx="200" cy="140" r="5" />
            <circle cx="290" cy="230" r="5" />
          </svg>
        </div>
      </section>

      <section className="section-frame" id="projects">
        <div className="section-header">
          <div>
            <p className="section-kicker">02</p>
            <h2 className="section-title">FEATURED PROJECTS_</h2>
          </div>
          <a className="section-link" href="#contact">
            VIEW ALL PROJECTS
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-topline">
                <p className="project-index">{project.index}</p>
                <span className="project-dot" />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-preview" aria-hidden="true" />
              <div className="tag-row">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <a href="#contact">VIEW PROJECT</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section-frame experience-grid" id="experience">
        <div>
          <p className="section-kicker">03</p>
          <h2 className="section-title">EXPERIENCE_</h2>
          <div className="experience-header">
            <div>
              <h3 className="experience-title">GSoC 2026 @ JENKINS</h3>
              <p className="section-copy">
                Selected as a Google Summer of Code 2026 contributor for the Jenkins community,
                working on AI-powered developer tooling and plugin ecosystem intelligence.
              </p>
            </div>
            <div className="experience-mark">
              <span className="jenkins-orbit" />
              <strong>Jenkins</strong>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-line" />
            <div className="timeline-point">
              <span>2026</span>
              <strong>GSoC Contributor</strong>
              <small>Jenkins</small>
              <em>ACTIVE</em>
            </div>
            <div className="timeline-point">
              <span>2024 - Present</span>
              <strong>Open Source Contributor</strong>
              <small>Multiple repositories</small>
              <em>ONGOING</em>
            </div>
            <div className="timeline-point">
              <span>2023 - Present</span>
              <strong>Personal Projects</strong>
              <small>AI + DevOps + Full Stack</small>
              <em>BUILDING</em>
            </div>
          </div>
        </div>
        <TerminalPanel variant="career" />
      </section>

      <section className="section-frame" id="skills">
        <div className="section-header">
          <div>
            <p className="section-kicker">04</p>
            <h2 className="section-title">TECH STACK_</h2>
          </div>
          <p className="section-note">ALWAYS EXPLORING. ALWAYS BUILDING.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <p className="card-label">{group.title}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="skills-meter">
          <span />
        </div>
      </section>

      <section className="section-frame contact-grid" id="contact">
        <div>
          <p className="section-kicker">05</p>
          <h2 className="section-title">LET&apos;S BUILD SOMETHING USEFUL_</h2>
          <p className="section-copy">
            Open to AI Engineering and MLOps internship opportunities, open-source
            collaborations, and practical developer tooling work.
          </p>
          <ul className="contact-list">
            <li>mallikarjungd.dn@gmail.com</li>
            <li>linkedin.com/in/mallikarjungd</li>
            <li>github.com/arjun-713</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>

        <form className="contact-card">
          <p className="card-label">DROP A MESSAGE</p>
          <label>
            Name
            <input placeholder="Your name" type="text" />
          </label>
          <label>
            Email
            <input placeholder="you@example.com" type="email" />
          </label>
          <label>
            Message
            <textarea placeholder="Your message..." rows={5} />
          </label>
          <button type="button">SEND MESSAGE</button>
        </form>
        <div className="contact-orbit" aria-hidden="true" />
      </section>

      <footer className="footer">
        <div>
          <p className="footer-brand">arjun713</p>
          <p>
            Building RAG systems, LLM evaluation pipelines, and developer tools for real-world
            engineering workflows.
          </p>
        </div>
        <div className="footer-columns">
          <div>
            <p className="card-label">NAVIGATION</p>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <p className="card-label">CONNECT</p>
            <a href="https://github.com/arjun-713">GitHub</a>
            <a href="https://linkedin.com/in/mallikarjungd">LinkedIn</a>
            <a href="mailto:mallikarjungd.dn@gmail.com">Email</a>
          </div>
          <div className="footer-terminal">
            <p>&gt; stay_hungry</p>
            <p>&gt; keep_building</p>
            <p>&gt; make_impact</p>
            <p>&gt; repeat</p>
          </div>
        </div>
        <p className="footer-bottom">© 2026 Arjun. Built with Next.js and deployed for focus.</p>
      </footer>
    </main>
  );
}
