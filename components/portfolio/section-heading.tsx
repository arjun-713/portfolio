type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <div className="section-heading-meta" aria-hidden="true">
        <span>{eyebrow}</span>
      </div>
    </div>
  );
}
