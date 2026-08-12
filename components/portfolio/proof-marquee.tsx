const signals = ["Google Summer of Code 2026 · Jenkins", "Open Source Contributor", "AI Engineering"];

export function ProofMarquee() {
  const items = [...signals, ...signals, ...signals, ...signals];
  return (
    <div className="proof-strip" aria-label={signals.join(", ")}>
      <div className="proof-track" aria-hidden="true">
        {items.map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
      </div>
    </div>
  );
}
