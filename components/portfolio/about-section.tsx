export function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div>
        <div className="section-heading">
          <h2 id="about-title">About</h2>
        </div>
      </div>
      <div className="about-copy">
        <p>I&apos;m a second-year B.E. Computer Science and Design student at Dayananda Sagar College of Engineering. I learn fast, build faster, and like turning new ideas into something real. New technology excites me, creativity keeps me curious, and I don&apos;t like leaving things half-finished.</p>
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
