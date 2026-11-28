// Adapted from Uniquel Compact Card (component:cards/compact-card).
type CompactCardProps = {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  author: string;
  readTime: string;
  href: string;
  className?: string;
};
export default function CompactCard({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  author,
  readTime,
  href,
  className = "",
}: CompactCardProps) {
  const content = (
    <article className={["group", className].join(" ")}>
      <img src={image} alt={imageAlt} width="580" height="220" loading="lazy" />
      <div className="cardcopy">
        <p className="category">{eyebrow}</p>
        <h3>{title}</h3>
        <p className="summary">{description}</p>
        <div className="cardfoot">
          <span>{author}</span>
          <bdi>{readTime}</bdi>
        </div>
      </div>
    </article>
  );
  return (
    <a href={href} className="block">
      {content}
    </a>
  );
}
