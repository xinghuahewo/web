import Link from 'next/link';

type SectionTitleProps = {
  title: string;
  href?: string;
  eyebrow?: string;
};

export function SectionTitle({ title, href, eyebrow }: SectionTitleProps) {
  return (
    <div className="section-title">
      <div>
        {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      {href ? (
        <Link className="section-link" href={href}>
          查看全部
        </Link>
      ) : null}
    </div>
  );
}
