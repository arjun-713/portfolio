import Image from "next/image";
import { ShaderBackground } from "@/components/ui/adisyon-shader";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <ShaderBackground className="hero-shader" />
      <div className="hero-copy">
        <p className="hero-identity">Mallikarjun G D · Bengaluru, India</p>
        <h1 id="hero-title">I build AI systems that retrieve the right answer, not just an answer.</h1>
        <p className="hero-intro">
          Second-year Computer Science and Design student, currently working as a Google Summer of Code contributor with Jenkins. I spend most of my time on retrieval, evaluation, and the parts of an AI system that decide whether it can actually be trusted.
        </p>
        <div className="action-row">
          <a className="button button-primary" href="#work">View projects</a>
          <a className="button button-quiet" href="/resume/Mallikarjun_GD_Resume_AI_ENGG.pdf" download>View résumé</a>
          <a className="hero-github" href="https://github.com/arjun-713" target="_blank" rel="noreferrer">
            <Image src="https://cdn.simpleicons.org/github/ffffff" alt="" width={18} height={18} unoptimized />
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
