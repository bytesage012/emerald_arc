'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ThemeMode = 'light' | 'dark';

const THEME_KEY = 'ea_theme';
const THEME_EVENT = 'ea:theme-changed';

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot(): ThemeMode | 'pending' {
  return 'pending';
}

export function applyTheme(next: ThemeMode) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', next === 'dark');
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useTheme() {
  const mode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const mounted = mode !== 'pending';
  const current: ThemeMode = mode === 'dark' ? 'dark' : 'light';

  const toggleTheme = () => {
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  return { theme: current, mounted, toggleTheme, setTheme: applyTheme };
}

export function ThemeToggle({
  variant = 'icon',
  surface = 'dark',
  className,
}: {
  variant?: 'icon' | 'labelled';
  surface?: 'dark' | 'light';
  className?: string;
}) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = mounted
    ? isDark
      ? 'Switch to light mode'
      : 'Switch to dark mode'
    : 'Toggle colour theme';

  if (variant === 'labelled') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        className={cn(
          'inline-flex min-h-[44px] items-center justify-between gap-3 border px-4 py-2.5 text-sm font-medium transition-colors duration-200',
          surface === 'dark'
            ? 'border-[#E9E7DE]/24 text-[#E9E7DE] hover:border-[#C5A46D] hover:bg-[#E9E7DE]/8'
            : 'border-[#102A25]/24 text-[#102A25] hover:border-[#102A25] hover:bg-[#102A25]/5',
          className
        )}
      >
        <span className="inline-flex items-center gap-2.5">
          {mounted && isDark ? (
            <Sun className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
          )}
          <span>{mounted ? (isDark ? 'Dark mode' : 'Light mode') : 'Theme'}</span>
        </span>
        <span className="text-xs opacity-70">
          {mounted ? (isDark ? 'Light' : 'Dark') : ''}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-200 sm:h-11 sm:w-11',
        surface === 'dark'
          ? 'border-[#E9E7DE]/24 text-[#E9E7DE] hover:border-[#C5A46D] hover:bg-[#E9E7DE]/10'
          : 'border-[#102A25]/22 text-[#102A25] hover:border-[#102A25] hover:bg-[#102A25]/6',
        className
      )}
    >
      {mounted && isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
