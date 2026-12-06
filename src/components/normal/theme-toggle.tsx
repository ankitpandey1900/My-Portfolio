'use client';

import * as React from 'react';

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
      aria-label="Toggle light and dark mode"
      onClick={() => {
        localStorage.setItem('normal-theme', light ? 'dark' : 'light');
        setLight(!light);
      }}
      className="text-sm text-nfg/60 hover:text-nfg"
    >
      {light ? '☾' : '☀'}
    </button>
  );
}
