import { Service, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

interface OpenPage {
  readonly label: string;
  readonly path: string;
}

/** The domain somebody is at, for the menus around the pages. */
@Service()
export class OpenPlace {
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
  readonly area = computed(() => this.segments().at(0));
  readonly path = computed(() => this.segments().slice(0, 2).join('/'));
  /** What the domain itself has. Its routes know that, so there is no list to keep. */
  readonly pages = computed((): readonly OpenPage[] => {
    let route: ActivatedRouteSnapshot | null = this.route().root;
    let pages: readonly OpenPage[] = [];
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
