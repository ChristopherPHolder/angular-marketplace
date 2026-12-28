import { isPlatformBrowser } from '@angular/common';
import {
  ApplicationRef,
  DOCUMENT,
  DestroyRef,
  EnvironmentProviders,
  PLATFORM_ID,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import {
  CHOSEN_MARKET,
  insideMarket,
} from '@marketplace/core/navigation/data-access';
import { Area } from '../mount-area';
import { AREAS, NextPages } from './next-pages';

/** How many kinds of pages are worth it before anybody shows an interest. */
const AHEAD = 5;
/** Milliseconds a mouse rests on a link of somebody who means it. */
const DWELL = 60;

/** What browsers other than Safari and Firefox say about the connection. */
interface Connection {
  readonly saveData?: boolean;
  readonly effectiveType?: string;
}

/**
 * Prepares the pages people will probably open next: the one behind a link they
 * point at, touch or reach with the keyboard, with what it is about, and once
 * nothing else is going on, those that the links of the page lead to most. What
 * the links on the screen are about is up to `[speculativeLink]`.
 */
export function provideNextPages(areas: readonly Area[]): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: AREAS, useValue: areas },
    NextPages,
    provideEnvironmentInitializer(() => {
      if (isPlatformBrowser(inject(PLATFORM_ID))) watchLinks();
    }),
  ]);
}

function watchLinks(): void {
  const document = inject(DOCUMENT);
  const pages = inject(NextPages);
  const market = inject(CHOSEN_MARKET);
  const view = document.defaultView;
  const { connection } = (view?.navigator ?? {}) as { connection?: Connection };
  // Somebody who counts every byte only pays for what they open.
  if (!view || connection?.saveData) return;

  let resting: ReturnType<typeof setTimeout> | undefined;
  const prepare = ({ target }: Event) => {
    const address = addressOf(target, market);
    if (address) void pages.expect(address);
  };
  const prepareSoon = (event: Event) => {
    clearTimeout(resting);
    resting = setTimeout(() => prepare(event), DWELL);
  };
  const options = { passive: true, capture: true };
  document.addEventListener('pointerover', prepareSoon, options);
  document.addEventListener('pointerdown', prepare, options);
  document.addEventListener('focusin', prepare, options);

  const app = inject(ApplicationRef);
  let navigations = 0;
  const lookAhead = async () => {
    const mine = ++navigations;
    await app.whenStable();
    await idle(view);
    for (const address of mostSeen(document, pages, market)) {
      // They went on, and see other links now.
      if (mine !== navigations) return;
      await pages.prepare(address);
      await idle(view);
    }
  };
  const isSlow = /2g/.test(connection?.effectiveType ?? '');
  const subscription = inject(Router).events.subscribe((event) => {
    if (event instanceof NavigationEnd && !isSlow) void lookAhead();
  });

  inject(DestroyRef).onDestroy(() => {
    navigations++;
    clearTimeout(resting);
    subscription.unsubscribe();
    document.removeEventListener('pointerover', prepareSoon, options);
    document.removeEventListener('pointerdown', prepare, options);
    document.removeEventListener('focusin', prepare, options);
  });
}

/** One address for each kind of page, those with the most links first. */
function mostSeen(
  document: Document,
  pages: NextPages,
  market: string | undefined,
): readonly string[] {
  const seen = new Map<string, { address: string; links: number }>();
  // What is in the footer is there for those who look for it.
  for (const link of document.querySelectorAll('a[href]:not(footer a)')) {
    const address = addressOf(link, market);
    const kind = address && pages.kindOf(address);
    if (!kind) continue;
    const { links } = seen.get(kind) ?? { links: 0 };
    seen.set(kind, { address, links: links + 1 });
  }
  return [...seen.values()]
    .sort((a, b) => b.links - a.links)
    .slice(0, AHEAD)
    .map(({ address }) => address);
}

/** Where a link in this app leads, if that is what somebody is at. */
function addressOf(
  target: EventTarget | null,
  market: string | undefined,
): string | undefined {
  if (!(target instanceof Element)) return undefined;
  const link = target.closest<HTMLAnchorElement>('a[href]');
  const isHere =
    link && link.origin === link.ownerDocument.defaultView?.location.origin;
  return isHere ? insideMarket(market, link.pathname + link.search) : undefined;
}

/** Safari has no idle callback, and only waits a moment. */
const idle = (view: Window): Promise<void> =>
  new Promise((resolve) => {
    if ('requestIdleCallback' in view)
      view.requestIdleCallback(() => resolve(), { timeout: 5000 });
    else setTimeout(resolve, 200);
  });
