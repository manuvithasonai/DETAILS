import { profile } from '../data/profile.js';
import Icon from './Icons.jsx';

export default function Footer() {
  return <footer className="site-footer"><div className="container site-footer__inner"><a className="site-footer__name" href="#home">{profile.name}<span>.</span></a><p>© {new Date().getFullYear()} {profile.name}. Built with care.</p><a className="back-to-top" href="#home">Back to top <Icon name="arrow" size={15}/></a></div></footer>;
}
