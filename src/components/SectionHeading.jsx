import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, description }) {
  return <Reveal className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="section-heading__description">{description}</p>}</Reveal>;
}
