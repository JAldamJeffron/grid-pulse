import { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('theme') as Theme | null;
    if (saved) {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (t: Theme) => {
      if (t === 'system') {
        root.classList.toggle('dark', systemPrefersDark);
      } else {
        root.classList.toggle('dark', t === 'dark');
      }
      localStorage.setItem('theme', t);
    };

    applyTheme(theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (theme === 'system') {
        root.classList.toggle('dark', e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, mounted]);

  if (!mounted) {
    return (
      <button
        className="p-2 rounded-lg bg-mop-mist dark:bg-mop-card-bg border border-mop-border"
        aria-label="Loading theme..."
      >
        <Monitor className="w-5 h-5 text-mop-text-muted" />
      </button>
    );
  }

  const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'Light', icon: <Sun className="w-5 h-5" /> },
    { value: 'dark', label: 'Dark', icon: <Moon className="w-5 h-5" /> },
    { value: 'system', label: 'System', icon: <Monitor className="w-5 h-5" /> },
  ];

  return (
    <div className="relative inline-block">
      <button
        onClick={() => {
          const currentIndex = themes.findIndex(t => t.value === theme);
          const nextIndex = (currentIndex + 1) % themes.length;
          setTheme(themes[nextIndex].value);
        }}
        className="p-2 rounded-lg bg-mop-mist dark:bg-mop-card-bg border border-mop-border hover:bg-mop-hover-bg dark:hover:bg-mop-hover-bg transition-colors"
        aria-label={`Current theme: ${theme}. Click to cycle.`}
        title={`Theme: ${theme}`}
      >
        {themes.find(t => t.value === theme)?.icon}
      </button>

      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-mop-card-bg dark:bg-mop-offwhite border border-mop-border rounded-lg shadow-lg text-xs text-mop-text whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none">
        Theme: {themes.find(t => t.value === theme)?.label}
      </div>
    </div>
  );
}