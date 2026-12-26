import { DOCUMENT, inject } from '@angular/core';
import {
  Router,
  ViewTransitionInfo,
  ViewTransitionsFeature,
  withViewTransitions,
} from '@angular/router';
import { changesPage } from '@marketplace/core/navigation/util';
import { Interactions } from '@marketplace/core/interactions/util';
import { changingPage } from '../changing-page';
import { SharedParts } from '../shared-parts/shared-parts';

/**
 * Moves between pages the way the market chose. A feature of the app's router:
 *
 * ```ts
 * provideRouter(routes, withPageTransitions())
 * ```
 *
 * Browsers without view transitions change the page at once. So do people who
 * asked for less movement.
 */
export function withPageTransitions(): ViewTransitionsFeature {
  return withViewTransitions({
    skipInitialTransition: true,
    onViewTransitionCreated: playPageTransition,
  });
}

/** What moves, and how, is in `interactions.scss` of the app. */
function playPageTransition({ transition }: ViewTransitionInfo): void {
  const view = inject(DOCUMENT).defaultView;
  const choice = inject(Interactions).choice(changingPage);
  const navigation = inject(Router).currentNavigation();
  const wantsLessMotion = view?.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (choice === 'nothing' || wantsLessMotion || !changesPage(navigation)) {
    transition.skipTransition();
    return;
  }
  inject(SharedParts).moveDuring(transition.finished);
  // Browsers that don't know types fade.
  transition.types?.add(choice);
  if (navigation?.trigger === 'popstate') transition.types?.add('back');
}
