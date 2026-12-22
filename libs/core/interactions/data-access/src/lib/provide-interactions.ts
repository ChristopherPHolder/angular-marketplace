import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, ActivationEnd, Router } from '@angular/router';
import { Interactions } from '@marketplace/core/interactions/util';

/**
 * Tells `Interactions` which page is open, so a page can respond differently
 * from the rest of the market. It reads `page` from the data of the route,
 * where `pageLayout()` puts it. `core/layout` can't tell us directly.
 */
export function provideInteractions(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      const interactions = inject(Interactions);
      const router = inject(Router);
      router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
        // The new page exists by now, but nothing of it was drawn yet.
        if (event instanceof ActivationEnd) {
          interactions.enter(pageOf(router.routerState.snapshot.root));
        }
      });
    }),
  ]);
}

/** The innermost route that says which page it is. */
function pageOf(route: ActivatedRouteSnapshot): string | undefined {
  const inner = route.firstChild && pageOf(route.firstChild);
  const page: unknown = route.data['page'];
  return inner ?? (typeof page === 'string' ? page : undefined);
}
