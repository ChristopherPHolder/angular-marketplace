import {
  DOCUMENT,
  EnvironmentProviders,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, Scroll } from '@angular/router';

/**
 * Lets a link to a part of a page, such as `#dates`, stop below what sticks to
 * the top. The router puts that part at the very top of the window and ignores
 * its `scroll-margin`, so this scrolls there again the way browsers do.
 */
export function provideAnchors(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const document = inject(DOCUMENT);
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        // With a position, somebody went back to where they were on the page.
        if (!(event instanceof Scroll) || !event.anchor || event.position) {
          return;
        }
        const part = document.getElementById(event.anchor);
        // The router hears of this event later, and what scrolls last counts.
        queueMicrotask(() => part?.scrollIntoView());
      });
  });
}
