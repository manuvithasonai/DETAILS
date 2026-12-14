import { useMemo, useState } from 'react';
import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filters = useMemo(() => ['All', ...new Set(profile.projects.flatMap(project => project.tags || []))], []);
  const projects = profile.projects.filter(project => filter === 'All' || project.tags?.includes(filter));
  if (!profile.projects?.length) return null;
  return <section className="section" id="projects"><div className="container"><SectionHeading eyebrow={profile.journey.projects} title="Selected projects" description="Small steps, real builds, and plenty of room to grow."/><div className="project-filters" aria-label="Filter projects by technology">{filters.map(tag => <button type="button" className={`filter-chip ${filter === tag ? 'is-selected' : ''}`} key={tag} onClick={() => setFilter(tag)}>{tag}</button>)}</div><div className="projects__grid">{projects.map((project, index) => <Reveal key={project.name} className="project-card"><div className="project-card__visual"><span className="project-card__number">0{index + 1}</span><div className="project-card__graphic"><span /><span /><span /></div><span className="project-card__kind">{project.kind || 'Full stack'}</span></div><div className="project-card__body"><div className="project-card__meta"><span>{project.role}</span><span>{project.period}</span></div><h3>{project.name}</h3><p className="project-card__subtitle">{project.subtitle}</p><p className="project-card__description">{project.description}</p><div className="chip-list chip-list--compact">{project.technologies.map(tech => <span className="chip chip--small" key={tech}>{tech}</span>)}</div><div className="project-card__links"><a href={project.code} target="_blank" rel="noreferrer">Code <Icon name="arrow" size={15}/></a>{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <Icon name="arrow" size={15}/></a> : <span className="project-card__demo-pending">Live demo · TODO</span>}</div></div></Reveal>)}</div></div></section>;
}
