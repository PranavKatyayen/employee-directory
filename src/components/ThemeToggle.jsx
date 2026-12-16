// Small reusable button that switches between light and dark mode.
// The current theme lives in the parent; this component only displays it
// and calls onToggle when clicked.

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span>
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

export default ThemeToggle;
