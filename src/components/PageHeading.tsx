export default function PageHeading({
  eyebrow,
  title,
  accent,
  description,
  number,
}: {
  eyebrow: string
  title: string
  accent?: string
  description?: string
  number?: string
}) {
  return (
    <header className="page-heading">
      {number && <span className="page-index">{number}</span>}
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}{accent && <span>{accent.startsWith('.') ? accent : ` ${accent}`}</span>}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
    </header>
  )
}
