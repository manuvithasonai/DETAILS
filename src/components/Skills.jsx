import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

export default function Skills() {
  if (!profile.skills?.length) return null;
  return <section className="section section--tinted" id="skills"><div className="container"><SectionHeading eyebrow={profile.journey.skills} title="Skills & tools" description="The tools I use to bring ideas from interface to database."/><div className="skills__grid">{profile.skills.map((group, index) => <Reveal key={group.group} className={`skill-card skill-card--${index + 1}`}><h3>{group.group}</h3><div className="chip-list">{group.items.map(item => <span className="chip" key={item}>{item}</span>)}</div></Reveal>)}</div></div></section>;
}
