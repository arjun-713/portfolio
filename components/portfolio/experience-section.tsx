import Image from "next/image";

export function ExperienceSection() {
  return (
    <section className="section dossier-frame experience-section" id="experience" aria-labelledby="experience-title">
      <header className="experience-header">
        <h2>Experience</h2>
      </header>

      <div className="experience-main">
        <div className="experience-copy">
          <p className="experience-date">May 2026 — Present</p>
          <h3 id="experience-title">Google Summer of<br />Code Contributor</h3>
          <p className="experience-organization">Jenkins</p>
          <p className="experience-summary">Working on Jenkins&apos; AI-powered resources chatbot to add an LLM-as-a-Judge evaluation CI pipeline, GraphRAG for relational retrieval, a diagnosis agent to analyze Jenkins build failures, and third-party LLM provider integrations with the existing setup.</p>
        </div>

        <div className="experience-lockup">
          <div className="experience-logos" aria-label="Google Summer of Code with Jenkins">
            <Image src="/icons/gsoc-icon-192.png" alt="Google Summer of Code" width={76} height={76} unoptimized />
            <span className="lockup-times" aria-hidden="true">×</span>
            <Image src="/icons/jenkins.png" alt="Jenkins" width={72} height={72} unoptimized />
          </div>
          <a className="experience-repository" href="https://github.com/jenkinsci/resources-ai-chatbot-plugin" target="_blank" rel="noreferrer">
            <Image src="/icons/github.svg" alt="" width={16} height={16} />
            <span>resources-ai-chatbot-plugin ↗</span>
          </a>
        </div>
      </div>

      <div className="experience-note">
        <p>Earlier contributions</p>
        <p>Before the coding period started, fixed setup and frontend crashes and cleaned up the contributor documentation, all through merged pull requests.</p>
      </div>
    </section>
  );
}
