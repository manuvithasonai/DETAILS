import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function Certifications() {
  if (!profile.certifications?.length && !profile.achievements?.length) return null;
  return <section className="section" id="achievements"><div className="container"><SectionHeading eyebrow={profile.journey.achievements} title="Credentials & achievements" description="Milestones that mark the learning along the way."/><div className="credentials__grid">{profile.certifications.map(item => <Reveal className="credential-card" key={`${item.name}-${item.issuer}-${item.status}`}><div className="credential-card__seal"><Icon name="check" size={22}/></div><div className="credential-card__content"><span className="credential-card__type">Certification</span><h3>{item.name}</h3><p>{item.issuer}</p>{item.url ? <a className="verified-link" href={item.url} target="_blank" rel="noreferrer"><span>{item.status}</span><Icon name="arrow" size={14}/></a> : <span className="credential-card__status">{item.status}</span>}</div></Reveal>)}{profile.achievements.map((item, index) => <Reveal className="credential-card" key={`${item.name}-${index}`}><div className="credential-card__seal credential-card__seal--teal">✦</div><div className="credential-card__content"><span className="credential-card__type">Achievement</span><h3>{item.name}</h3><p>{item.description || item.issuer}</p>{item.url && <a className="verified-link" href={item.url} target="_blank" rel="noreferrer">View details <Icon name="arrow" size={14}/></a>}</div></Reveal>)}</div></div></section>;
}
