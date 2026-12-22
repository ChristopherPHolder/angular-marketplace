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
        ...routes,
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

/** Visitors never get here: a domain that needs a permission makes them sign in. */
const mayNotEnter =
  (permission: string | undefined): CanMatchFn =>
  () =>
    permission !== undefined &&
    inject(Session).isSignedIn() &&
    !inject(Permissions).can(permission);
