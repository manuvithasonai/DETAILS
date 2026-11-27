import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Education() {
  if (!profile.education?.length) return null;
  return <section className="section" id="education"><div className="container container--narrow"><SectionHeading eyebrow={profile.journey.education} title="Education" description="A foundation in computer science and a habit of learning."/><div className="timeline">{profile.education.map((item, index) => <Reveal key={`${item.degree}-${index}`} className="timeline__item"><span className={`timeline__marker ${index === 0 ? 'timeline__marker--current' : ''}`} /><article className="timeline-card"><div className="timeline-card__top"><h3>{item.degree}</h3><span className="timeline-card__date">{item.period}</span></div>{item.level && <p className="timeline-card__level">{item.level}</p>}<p>{item.institution}</p><span className="score-pill">{item.score}</span></article></Reveal>)}</div></div></section>;
}
