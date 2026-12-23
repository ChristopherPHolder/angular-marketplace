import { Service, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { Navigation } from '@marketplace/core/navigation/data-access';
import type { MenuPlace } from '@marketplace/core/navigation/ui';
import { filter, map } from 'rxjs';
import { STAFF_AREAS, sectionsOf } from './staff-areas';

/** Where somebody works right now, and where else they could go. */
@Service()
export class StaffPlace {
  private readonly navigation = inject(Navigation);
  private readonly router = inject(Router);
  private readonly route = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.routerState.snapshot),
    ),
    { initialValue: this.router.routerState.snapshot },
  );

  /** What is below the market in the address, such as `studio/texts`. */
  private readonly segments = computed(() => {
    const url = this.router.currentNavigation()?.finalUrl ?? this.route().url;
    const [, , ...segments] = url.toString().split(/[?#]/)[0].split('/');
    return segments;
  });
  /** Every domain this person may open. */
  readonly places = this.navigation.items;
  readonly areas = computed(() =>
    STAFF_AREAS.filter(({ path: area }) =>
      this.places().some(({ path }) => path.startsWith(`${area}/`)),
    ),
  );
  readonly area = computed(() =>
    this.areas().find(({ path }) => path === this.segments()[0]),
  );
  readonly path = computed(() => this.segments().slice(0, 2).join('/'));
  readonly sections = computed(() => {
    const area = this.area();
    if (!area) return [];
    const inside = this.places().filter(({ path }) =>
      path.startsWith(`${area.path}/`),
    );
    return sectionsOf(area, inside);
  });
  /** What the domain itself has. Its routes know that, so there is no list to keep. */
  readonly pages = computed((): readonly MenuPlace[] => {
    let route: ActivatedRouteSnapshot | null = this.route().root;
    let pages: readonly MenuPlace[] = [];
    while (route) {
      const found = (route.routeConfig?.children ?? []).flatMap(
        ({ path = '', title }) =>
          typeof title === 'string' && !path.includes(':')
            ? [
                {
                  label: title,
                  path: [this.path(), path].filter(Boolean).join('/'),
                },
              ]
            : [],
      );
      if (found.length) pages = found;
      route = route.firstChild;
    }
    return pages;
  });
}
