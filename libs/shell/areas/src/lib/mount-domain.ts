import { inject } from '@angular/core';
import { CanMatchFn, Route, Routes } from '@angular/router';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import { NotFoundPage } from '../not-found/not-found-page/not-found-page';

/**
 * Gives a domain an end of its own. Once its routes are loaded, the router
 * doesn't look any further than them: without this, an address they don't know
 * or refuse shows an empty page.
 */
export function mountDomain({ loadChildren, ...domain }: Route): Route {
  return {
    ...domain,
    loadChildren: async () => {
      const routes = (await loadChildren?.()) as Routes;
      return [
        ...routes.map(closeGroup),
        {
          path: '**',
          canMatch: [mayNotEnter(domain.data?.['domainPermission'])],
          loadComponent: () =>
            import('../no-access/no-access-page/no-access-page').then(
              (m) => m.NoAccessPage,
            ),
        },
        { path: '**', component: NotFoundPage },
      ];
    },
  };
}

/**
 * A group is only there to share a guard. When all its pages need an id, its own
 * address matches it with nothing inside: the router is done, and the page empty.
 */
function closeGroup(route: Route): Route {
  const { children, component, loadComponent } = route;
  if (!children || component || loadComponent) return route;
  const hasStart = children.some(({ path }) => path === '');
  return {
    ...route,
    children: [
      ...children.map(closeGroup),
      ...(hasStart
        ? []
        : [{ path: '', pathMatch: 'full', component: NotFoundPage } as const]),
    ],
  };
}

/** Visitors never get here: a domain that needs a permission makes them sign in. */
const mayNotEnter =
  (permission: string | undefined): CanMatchFn =>
  () =>
    permission !== undefined &&
    inject(Session).isSignedIn() &&
    !inject(Permissions).can(permission);
