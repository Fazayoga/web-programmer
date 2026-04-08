import { useDarkMode } from '../hooks/useDarkMode';

export default function DarkModeToggle() {
  const [dark, setDark] = useDarkMode();

  return (
    <button
      className="theme-toggle"
      onClick={() => setDark(!dark)}
      aria-label="Toggle dark mode"
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? '☀️' : '🌙'}
    </button>
  );
}
