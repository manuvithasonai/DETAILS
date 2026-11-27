import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function About() {
  const facts = [
    { icon: 'pin', label: 'Location', value: profile.location },
    { icon: 'check', label: 'Languages', value: profile.languages.join(', ') },
    { icon: 'arrow', label: 'Availability', value: profile.availability },
    { icon: 'file', label: 'Postgraduate CGPA', value: profile.cgpa }
  ];
  return <section className="section section--tinted" id="about"><div className="container"><SectionHeading eyebrow={profile.journey.about} title="A little about me" description="Curious by nature, thoughtful in how I build."/><div className="about__grid"><Reveal><p className="about__copy">{profile.about}</p></Reveal><Reveal className="facts-card">{facts.map(fact => <div className="fact" key={fact.label}><span className="fact__icon"><Icon name={fact.icon} size={18}/></span><div><span className="fact__label">{fact.label}</span><strong>{fact.value}</strong></div></div>)}</Reveal></div></div></section>;
}
