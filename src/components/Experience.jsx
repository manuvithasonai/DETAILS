import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Experience() {
  if (!profile.experience?.length && !profile.showEmptyExperience) return null;
  return <section className="section section--tinted" id="experience"><div className="container container--narrow"><SectionHeading eyebrow="Hands-on learning" title={profile.experienceHeading} description={profile.experienceDescription}/>{profile.experience.length ? <div className="timeline">{profile.experience.map((item, index) => <Reveal className="timeline__item" key={`${item.role}-${index}`}><span className="timeline__marker"/><article className="timeline-card"><div className="timeline-card__top"><h3>{item.role}</h3><span className="timeline-card__date">{item.period}</span></div><p>{item.organization}</p><p>{item.description}</p></article></Reveal>)}</div> : <Reveal className="empty-card"><span className="empty-card__icon">✦</span><p>{profile.experienceEmpty}</p></Reveal>}</div></section>;
}
