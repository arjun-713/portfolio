import Image from "next/image";

import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section className="section work-section" id="work" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projects</h2>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-entry" key={project.id}>
            <div className="project-diagram project-cover-frame">
              <Image className="project-cover-image" src={project.cover} alt={`${project.name} project interface`} fill priority={project.index === "01"} sizes="(max-width: 700px) 100vw, (max-width: 980px) 45vw, 25vw" />
            </div>
            <div className="project-content">
              <p className="project-meta">{project.index} · {project.meta}</p>
              <h3>{project.name}</h3>
              <div className="project-summary">
                <p>{project.description}</p>
                <p>{project.contribution}</p>
              </div>
              <div className="project-stack" aria-label={`${project.name} core technology stack`}>
                <span>Core stack</span>
                <ul>{project.tech.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </div>
              <div className="project-links">
                {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">GitHub Repo ↗</a>}
                {project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
