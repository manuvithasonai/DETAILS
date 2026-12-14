import { profile } from '../data/profile.js';
import Icon from './Icons.jsx';
import Reveal from './Reveal.jsx';

export default function Hero() {
  const { name, title, badge, tagline, availability, links, initials, profileImage } = profile;
  return <section className="hero section" id="home"><div className="container hero__layout">
    <Reveal className="hero__content"><div className="availability"><span className="availability__dot" />{availability}</div>
      <p className="hero__badge"><span className="hero__badge-icon">✦</span>{badge}</p>
      <h1>{name}<span className="hero__period">.</span></h1><p className="hero__title">{title}</p><p className="hero__tagline">{tagline}</p>
      <div className="hero__actions"><a className="button button--primary" href="#projects">View Projects <Icon name="arrow" size={17} /></a><a className="button button--secondary" href={links.resume} download><Icon name="file" size={17} /> Download Resume</a></div>
      <div className="hero__socials" aria-label="Social links"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a><a href={links.careerEzi} target="_blank" rel="noreferrer" aria-label="CareerEzi profile"><Icon name="arrow" /></a></div>
    </Reveal>
    <Reveal className="hero__visual"><div className="hero__orbit hero__orbit--one"/><div className="hero__orbit hero__orbit--two"/><div className="profile-placeholder" role="img" aria-label={`${name} profile photo`}><img src={profileImage} alt={name}/>{!profileImage && <span>{initials}</span>}<i className="profile-placeholder__spark">✳</i></div><div className="hero__float-card"><span className="hero__float-icon"><Icon name="check" size={16}/></span><span><strong>Full stack</strong><small>In progress</small></span></div></Reveal>
  </div><div className="hero__scroll container"><span /> Scroll to explore</div></section>;
}
