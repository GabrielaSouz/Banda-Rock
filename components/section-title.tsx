type SectionTitleProps = {
  eyebrow?: string
  title: string
  id?: string
  description?: string
  className?: string
}

export function SectionTitle({ eyebrow, title, id, description, className = '' }: SectionTitleProps) {
  return (
    <div className={`section-title ${className}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
