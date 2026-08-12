import { SectionHeading } from "@/components/portfolio/section-heading";

export function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div>
        <div className="section-heading">
          <h2 id="about-title">About</h2>
          <div className="section-heading-meta"><span>04 — Profile</span></div>
        </div>
      </div>
      <div className="about-copy">
        <p>I&apos;m a second-year B.E. Computer Science and Design student at Dayananda Sagar College of Engineering. Most of what I build sits somewhere between applied AI and plain software engineering — systems that retrieve the right thing, check whether they got it right, and hold up when someone other than me is using them.</p>
        <dl>
          <div><dt>Education</dt><dd>B.E. Computer Science and Design · DSCE</dd></div>
          <div><dt>CGPA</dt><dd className="education-facts"><strong>8.56 / 10</strong></dd></div>
          <div><dt>Duration</dt><dd>Aug 2024 — May 2028</dd></div>
          <div><dt>Based in</dt><dd>Bengaluru, India · IST (UTC +5:30)</dd></div>
        </dl>
      </div>
    </section>
  );
}
