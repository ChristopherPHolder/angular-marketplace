import { DOCUMENT, inject } from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { Shared, SharingChoice, sharing } from './sharing';

/**
 * What happened, or what is left to do: `show-menu` asks for a menu with
 * `shareTargets()` and a way to copy the link.
 */
export type ShareResult = 'shared' | 'cancelled' | 'copied' | 'show-menu';

/**
 * Gives a function that shares the way the market chose. Call it directly in a
 * click handler, because browsers only allow sharing and copying right after one.
 *
 * ```ts
 * private readonly share = injectShare();
 * ```
 */
export function injectShare(): (
  shared: Shared,
  choice?: SharingChoice,
) => Promise<ShareResult> {
  const interactions = inject(Interactions);
  const browser = inject(DOCUMENT).defaultView?.navigator;

  return async (shared, choice = interactions.choice(sharing)) => {
    if (choice === 'own-menu' || !browser) return 'show-menu';
    if (choice === 'copy-link') return copy(browser, shared.url);

    const { title, text, url } = shared;
    // Many desktop browsers have no such menu.
    if (!browser.canShare?.({ title, text, url })) return 'show-menu';
    try {
      await browser.share({ title, text, url });
      return 'shared';
    } catch (error) {
      const changedTheirMind = (error as Error).name === 'AbortError';
      return changedTheirMind ? 'cancelled' : 'show-menu';
    }
  };
}

/** Browsers refuse without https, or when the page isn't in front. */
async function copy(browser: Navigator, url: string): Promise<ShareResult> {
  try {
    await browser.clipboard.writeText(url);
    return 'copied';
  } catch {
    return 'show-menu';
  }
}
