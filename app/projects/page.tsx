import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/data/projects";
import { site, siteUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "AI Engineering Projects",
  description: "AI engineering, RAG, developer tooling, and full-stack projects by Mallikarjun G D, including DevDocs AI, CryptoGuard, DevBoard, and Friday.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const baseUrl = siteUrl();
  const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AI engineering projects by Mallikarjun G D",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.description,
        url: `${baseUrl}/projects#${project.id}`,
        codeRepository: project.github,
        programmingLanguage: project.tech,
        author: { "@type": "Person", name: site.name },
      },
    })),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }} />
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
              <Image className="project-cover-image" src={project.cover} alt={`${project.name} project cover`} fill priority={project.index === "01"} sizes="(max-width: 700px) 100vw, 40vw" />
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
