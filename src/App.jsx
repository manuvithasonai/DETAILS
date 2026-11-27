import { useMemo } from 'react';
import { profile } from './data/profile.js';
import { useTheme } from './hooks/useTheme.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const navLinks = useMemo(() => [
    { id: 'about', label: 'About' }, { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' }, { id: 'achievements', label: 'Credentials' },
    { id: 'contact', label: 'Contact' }
  ], []);
  const ids = useMemo(() => ['home', 'about', 'education', 'skills', 'projects', 'experience', 'achievements', 'contact'], []);
  const active = useActiveSection(ids);
  const { theme, toggleTheme } = useTheme();
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar profile={profile} links={navLinks} active={active} theme={theme} onToggleTheme={toggleTheme}/><main id="main-content"><Hero/><About/><Education/><Skills/><Projects/><Experience/><Certifications/><Contact/></main><Footer/></>;
}
