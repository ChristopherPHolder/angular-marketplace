import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  EnvironmentProviders,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, Scroll } from '@angular/router';
import { changesPage } from '@marketplace/core/navigation/util';

/** Improves what the router does with the scroll position in two places. */
export function provideScrolling(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const document = inject(DOCUMENT);
    const viewport = inject(ViewportScroller);
    const router = inject(Router);
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationEnd && opensAnotherPage(router)) {
        // The router waits a moment before it scrolls. Until then people see
        // the new page from wherever they were on the last one: its footer.
        viewport.scrollToPosition([0, 0], { behavior: 'instant' });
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

/** Not on the way back, and not when only filters or a tab changed. */
function opensAnotherPage(router: Router): boolean {
  const navigation = router.currentNavigation();
  return (
    changesPage(navigation) &&
    navigation?.trigger !== 'popstate' &&
    navigation?.extras.scroll !== 'manual'
  );
}
