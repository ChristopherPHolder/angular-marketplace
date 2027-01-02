import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  EnvironmentProviders,
  Injector,
  afterNextRender,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  NavigationStart,
  Router,
  Scroll,
} from '@angular/router';
import { changesPage } from '@marketplace/core/navigation/util';

/** How long a page may still grow after somebody came back to it. In milliseconds. */
const SETTLES_IN = 4000;

/** Improves what the router does with the scroll position in three places. */
export function provideScrolling(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const document = inject(DOCUMENT);
    const viewport = inject(ViewportScroller);
    const router = inject(Router);
    const injector = inject(Injector);
    waitForThePage(document, viewport);
    let letGo: (() => void) | undefined;
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) letGo?.();
      if (event instanceof Scroll && event.position) {
        letGo = keepAt(event.position, document, viewport);
      }
      if (event instanceof NavigationEnd && opensAnotherPage(router)) {
        // The router waits a moment before it scrolls. Until then people see
        // the new page from wherever they were on the last one: its footer.
        afterNextRender(
          {
            read: () =>
              viewport.scrollToPosition([0, 0], { behavior: 'instant' }),
          },
          { injector },
        );
      }
      if (event instanceof Scroll && event.anchor && !event.position) {
        // The router puts the part at the very top of the window and ignores
        // its `scroll-margin`, so it ends up below what sticks to the top.
        const part = document.getElementById(event.anchor);
        // The router hears of this event later, and what scrolls last counts.
        queueMicrotask(() => part?.scrollIntoView());
      }
    });
  });
}

/**
 * While one page turns into the next, the browser still shows the old one, and
 * Safari would scroll that. So whoever scrolls, the router too, does it in the
 * moment the new page begins to show.
 */
function waitForThePage(document: Document, viewport: ViewportScroller): void {
  const scroll = viewport.scrollToPosition.bind(viewport);
  viewport.scrollToPosition = (position, options) => {
    const change = document.activeViewTransition;
    if (!change) return scroll(position, options);
    const now = () => scroll(position, options);
    // It isn't ready at all when something stopped it.
    change.ready.then(now, now);
  };
}

/**
 * On the way back the router goes to where people were, once. What loads later
 * above that would push them somewhere else, so they stay there until the page
 * has settled, or they move themselves.
 */
function keepAt(
  position: [number, number],
  document: Document,
  viewport: ViewportScroller,
): (() => void) | undefined {
  const view = document.defaultView;
  if (!view?.ResizeObserver) return undefined;
  const { style } = document.documentElement;
  const listening = new AbortController();
  const stay = new view.ResizeObserver(() =>
    viewport.scrollToPosition(position, { behavior: 'instant' }),
  );
  const letGo = () => {
    stay.disconnect();
    listening.abort();
    view.clearTimeout(settled);
    style.removeProperty('overflow-anchor');
  };
  const settled = view.setTimeout(letGo, SETTLES_IN);
  // The browser would hold on to what is in sight now, which is not what was.
  style.setProperty('overflow-anchor', 'none');
  stay.observe(document.body);
  for (const move of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    view.addEventListener(move, letGo, {
      passive: true,
      signal: listening.signal,
    });
  }
  return letGo;
}

/** Not on the way back, and not when only filters or a tab changed. */
function opensAnotherPage(router: Router): boolean {
  const navigation = router.currentNavigation();
  return (
    changesPage(navigation) &&
    navigation?.trigger !== 'popstate' &&
    navigation?.extras.scroll !== 'manual'
  );
}
