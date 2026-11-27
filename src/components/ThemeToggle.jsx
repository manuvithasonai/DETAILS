import Icon from './Icons.jsx';

export default function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return <button className="icon-button theme-toggle" type="button" aria-label={`Switch to ${nextTheme} mode`} onClick={onToggle}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>;
}
