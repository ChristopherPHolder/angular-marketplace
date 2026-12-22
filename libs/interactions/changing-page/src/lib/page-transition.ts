import { DOCUMENT, inject } from '@angular/core';
import { Router, ViewTransitionInfo } from '@angular/router';
import { Interactions } from '@marketplace/core/interactions/util';
import { changingPage } from './changing-page';

/**
 * Moves between pages the way the market chose. For the app's router:
 *
 * ```ts
 * provideRouter(
 *   routes,
 *   withViewTransitions({
 *     skipInitialTransition: true,
 *     onViewTransitionCreated: playPageTransition,
 *   }),
 * )
 * ```
 *
 * The app styles `::view-transition-old(root)` and `::view-transition-new(root)`
 * under `html[data-changing-page='slide']`, turned around with
 * `[data-direction='back']`. Browsers without view transitions change the page
 * at once.
 */
export function playPageTransition({ transition }: ViewTransitionInfo): void {
  const document = inject(DOCUMENT);
  const choice = inject(Interactions).choice(changingPage);
  const navigation = inject(Router).currentNavigation();
  const wantsLessMotion = document.defaultView?.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  // Only filters or a tab changed: the page itself is still the same one.
  const staysOnPage =
    navigation?.previousNavigation?.finalUrl
      ?.toString()
      .replace(/[?#].*/, '') ===
    navigation?.finalUrl?.toString().replace(/[?#].*/, '');

  if (choice === 'nothing' || wantsLessMotion || staysOnPage) {
    transition.skipTransition();
    return;
  }

  const { dataset } = document.documentElement;
  dataset['changingPage'] = choice;
  dataset['direction'] =
    navigation?.trigger === 'popstate' ? 'back' : 'forward';
  const cleanUp = () => {
    delete dataset['changingPage'];
    delete dataset['direction'];
  };
  // Also rejects when the next page comes in between, which is fine.
  transition.finished.then(cleanUp, cleanUp);
}
