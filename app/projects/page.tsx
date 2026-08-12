import { SiteHeader } from "@/components/site-header";
import { projects } from "@/data/projects";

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
            <div className="project-diagram project-cover-frame">
              <img className="project-cover" src={project.cover} alt={`${project.name} project cover`} />
            </div>
            <div>
              <p className="project-meta">{project.index} / {project.meta}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <p className="project-contribution">{project.contribution}</p>
              {project.evidence ? <p className="project-evidence">{project.evidence}</p> : null}
              <small>{project.tech.join(" · ")}</small>
              <div className="archive-actions">
                {project.github ? <a className="project-link" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
                {project.liveUrl ? <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a> : null}
              </div>
              <strong className="archive-status">{project.status}</strong>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
