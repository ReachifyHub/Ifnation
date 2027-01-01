import { useEffect, useState } from 'react';
import { continueRender, delayRender } from 'remotion';

/**
 * Waits briefly for system/web fonts with a strict timeout fallback so
 * headless Linux CPU workers (URC) never hang during rendering.
 */
export function useFontsReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const handle = delayRender('Waiting for fonts');
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      setReady(true);
      continueRender(handle);
    };

    const timer = setTimeout(finish, 1200);

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          clearTimeout(timer);
          finish();
        })
        .catch(() => {
          clearTimeout(timer);
          finish();
        });
    } else {
      clearTimeout(timer);
      finish();
    }

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return ready;
}
