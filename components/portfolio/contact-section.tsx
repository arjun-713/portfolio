import Image from "next/image";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

const links = [
  { label: "Email", value: "mallik713arjun@gmail.com", href: "mailto:mallik713arjun@gmail.com" },
  { label: "GitHub", value: "github.com/arjun-713", href: "https://github.com/arjun-713", icon: "/icons/github.svg" },
  { label: "LinkedIn", value: "linkedin.com/in/mallikarjungd", href: "https://www.linkedin.com/in/mallikarjun-g-d-97ab8020a/", icon: "/icons/linkedin-pixel.svg" },
];

export function ContactSection() {
  return (
    <section className="section dossier-frame contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-heading">
        <h2 id="contact-title">Contact</h2>
        <div className="section-heading-meta"><p>Open to AI/ML and software engineering internships, open-source collaboration, and developer-tooling work.</p></div>
      </div>
      <div className="contact-links">
        {links.map((link) => <a href={link.href} key={link.label} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
          <span className="contact-label">{link.icon ? <Image src={link.icon} alt="" width={16} height={16} /> : <EnvelopeIcon aria-hidden="true" />}{link.label}</span><strong>{link.value}</strong><i aria-hidden="true">↗</i>
        </a>)}
      </div>
    </section>
  );
}
