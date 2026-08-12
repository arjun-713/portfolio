import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function ProjectsSection() {
  return (
    <section className="section work-section" id="work" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projects</h2>
        <div className="section-heading-meta"><span>01 — Selected work</span></div>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-entry" key={project.id}>
            <div className="project-diagram project-cover-frame">
              <Image className="project-cover-image" src={project.cover} alt={`${project.name} project interface`} fill sizes="(max-width: 700px) 100vw, (max-width: 980px) 45vw, 25vw" />
            </div>
            <div className="project-content">
              <p className="project-meta">{project.index} · {project.meta}</p>
              <h3>{project.name}</h3>
              <p className="project-contribution">{project.description}</p>
              <p className="project-evidence">{project.contribution}</p>
              <div className="project-links">
                {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">Repository ↗</a>}
                {project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">Live project ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <Link className="archive-cta" href="/projects">View all projects →</Link>
    </section>
  );
}
