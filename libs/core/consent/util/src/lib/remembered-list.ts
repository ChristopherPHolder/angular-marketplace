import { DOCUMENT } from '@angular/common';
import { Signal, afterNextRender, effect, inject, signal } from '@angular/core';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { Consent } from './consent';

/** What somebody looked at or searched for, the last one first. */
export interface RememberedList {
  readonly items: Signal<readonly string[]>;
  /** As above, with what was added in other tabs. */
  latest(): readonly string[];
  keep(items: readonly string[]): void;
}

/**
 * A list that suggestions are made from. It stays in this browser, and outlives
 * the visit only for somebody who agreed to `suggestions`. Taking that back
 * forgets it.
 */
export function rememberedList(key: string): RememberedList {
  const storage = inject(BrowserStorage);
  const consent = inject(Consent);
  const items = signal<readonly string[]>([]);
  const stored = () =>
    consent.isAllowed('suggestions')
      ? storage.get<readonly string[]>(key)
      : undefined;

  const { documentElement } = inject(DOCUMENT);

  // The server can't know this. Both start empty, so nothing jumps while hydrating.
  afterNextRender(() => {
    const known = stored();
    if (known) items.set(known);
  });
  effect(() => {
    // For the frame of the page. After a visit before, `index.html` said it already.
    if (items().length) documentElement.classList.add('core-remembers');
  });
  effect(() => {
    if (!consent.isAllowed('suggestions')) storage.remove(key);
    // Agreed just now. An empty list may only mean that nothing was read yet.
    else if (items().length) storage.set(key, items());
  });

  return {
    items: items.asReadonly(),
    latest: () => stored() ?? items(),
    keep: (next) => {
      items.set(next);
      if (consent.isAllowed('suggestions')) storage.set(key, next);
    },
  };
}
