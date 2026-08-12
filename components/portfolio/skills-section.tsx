import { SectionHeading } from "@/components/portfolio/section-heading";

const groups = [
  { label: "01", title: "Programming", skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "Java"] },
  { label: "02", title: "AI & LLM", skills: ["LLM applications", "RAG", "LangChain", "NetworkX", "Vector search", "LLM evaluation"] },
  { label: "03", title: "APIs & data", skills: ["FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "FAISS", "JSON"] },
  { label: "04", title: "Infrastructure", skills: ["Docker", "GitHub Actions", "Linux", "CI/CD", "Git", "Jenkins workflows"] },
];

export function SkillsSection() {
  return (
    <section className="section capability-section" id="skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <h2 id="skills-title">Technical skills</h2>
        <div className="section-heading-meta"><span>03 — Working toolkit</span></div>
      </div>
      <div className="capability-grid">
        {groups.map((group) => (
          <article key={group.title}>
            <p className="capability-label">{group.label}</p>
            <h3>{group.title}</h3>
            <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
