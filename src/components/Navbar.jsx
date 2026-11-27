import { useState } from 'react';
import Icon from './Icons.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ profile, links, active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header"><nav className="navbar container" aria-label="Main navigation">
    <a className="navbar__brand" href="#home" onClick={close} aria-label={`${profile.name}, home`}><span className="brand-mark">{profile.initials}</span><span>{profile.name}</span></a>
    <button className="icon-button navbar__menu" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
    <div className={`navbar__links ${open ? 'is-open' : ''}`}>
      {links.map(link => <a key={link.id} className={active === link.id ? 'is-active' : ''} href={`#${link.id}`} onClick={close}>{link.label}</a>)}
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </div>
  </nav></header>;
}
