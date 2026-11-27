import { useState } from 'react';
import { profile } from '../data/profile.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icons.jsx';

const isEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const emailReady = !profile.links.email.startsWith('TODO:');
  const submit = event => {
    event.preventDefault();
    if (!form.name.trim() || !isEmail(form.email) || !form.message.trim()) { setError('Please enter your name, a valid email, and a message.'); setSent(false); return; }
    if (!emailReady) { setError('Add your email address in src/data/profile.js to enable the contact form.'); setSent(false); return; }
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
    setError(''); setSent(true);
  };
  return <section className="section section--tinted contact" id="contact"><div className="container"><SectionHeading eyebrow={profile.journey.contact} title="Let's connect" description={profile.contactIntro}/><div className="contact__grid"><Reveal className="contact__details"><p className="contact__prompt">Find me around the web</p>{emailReady ? <a className="contact-link" href={`mailto:${profile.links.email}`}><span className="contact-link__icon"><Icon name="mail"/></span><span><small>Email</small><strong>{profile.links.email}</strong></span><Icon name="arrow" size={16}/></a> : <div className="contact-link contact-link--muted"><span className="contact-link__icon"><Icon name="mail"/></span><span><small>Email</small><strong>{profile.links.email}</strong></span></div>}<a className="contact-link" href={profile.links.github} target="_blank" rel="noreferrer"><span className="contact-link__icon"><Icon name="github"/></span><span><small>GitHub</small><strong>github.com/manuvithasonai</strong></span><Icon name="arrow" size={16}/></a><a className="contact-link" href={profile.links.linkedin} target="_blank" rel="noreferrer"><span className="contact-link__icon"><Icon name="linkedin"/></span><span><small>LinkedIn</small><strong>Connect professionally</strong></span><Icon name="arrow" size={16}/></a><a className="contact-link" href={profile.links.careerEzi} target="_blank" rel="noreferrer"><span className="contact-link__icon"><Icon name="arrow"/></span><span><small>CareerEzi</small><strong>View public profile</strong></span><Icon name="arrow" size={16}/></a></Reveal>
    <Reveal><form className="contact-form" onSubmit={submit} noValidate><h3>Send a message</h3><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required /><label htmlFor="contact-email">Email</label><input id="contact-email" type="email" name="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} required /><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} required /><button className="button button--primary" type="submit">Open email <Icon name="send" size={16}/></button><p className={`form-status ${error ? 'form-status--error' : ''}`} aria-live="polite">{error || (sent ? 'Your email app should open with the message ready.' : 'Your message opens in your email app.')}</p></form></Reveal></div></div></section>;
}
