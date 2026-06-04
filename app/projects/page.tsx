import { ThemeToggle } from "@/components/theme-toggle";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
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
          <p className="meta-line">Selected work</p>
          <h1 className="section-title">Projects built around real engineering problems.</h1>
        </div>
        <p className="body-copy">
          A growing archive of AI, DevOps, full-stack, and open-source work. The pinned projects on
          the home page are highlighted here with the rest of the portfolio.
        </p>
      </section>

      <section className="projects-catalog" aria-label="All projects">
        {projects.map((project) => (
          <article className="project-card catalog-project" key={project.name}>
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
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <p className="inline-meta">{project.tech.join(" · ")}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
