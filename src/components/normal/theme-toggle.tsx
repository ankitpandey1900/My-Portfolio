'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';

// Adds `.light` to the page root, which swaps the palette variables in globals.css.
export function ThemeToggle() {
  const [light, setLight] = React.useState(false);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read saved choice after mount to avoid SSR mismatch
    setLight(localStorage.getItem('normal-theme') === 'light');
  }, []);

  React.useEffect(() => {
    document.getElementById('normal-root')?.classList.toggle('light', light);
  }, [light]);

  return (
    <button
      type="button"
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-pressed={light}
      onClick={() => {
        localStorage.setItem('normal-theme', light ? 'dark' : 'light');
        setLight(!light);
      }}
      className="grid size-9 place-items-center rounded-md text-nfg/60 transition-colors duration-200 hover:bg-nfg/5 hover:text-nfg"
    >
      {light ? <Moon className="size-4" aria-hidden="true" /> : <Sun className="size-4" aria-hidden="true" />}
    </button>
  );
}
