import { DestroyRef, inject, Signal, signal } from '@angular/core';

/** Un signal qui suit la taille de l'écran, par exemple mediaQuery('(max-width: 40rem)'). */
export function mediaQuery(query: string): Signal<boolean> {
  // matchMedia n'existe pas dans jsdom, le faux navigateur des tests.
  const list = window.matchMedia?.(query);
  const matches = signal(list?.matches ?? false);
  const update = (event: MediaQueryListEvent) => matches.set(event.matches);
  list?.addEventListener('change', update);
  inject(DestroyRef).onDestroy(() => list?.removeEventListener('change', update));
  return matches.asReadonly();
}
