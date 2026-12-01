export function SectionHeading({
  id,
  title,
  intro,
  label,
}: {
  id: string;
  title: string;
  intro?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
