import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, Routes } from '@angular/router';
import { AreaRegistration } from '@marketplace/core/areas/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Modules } from '@marketplace/core/modules/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';

/** Domains that were made to begin with, whatever comes first in the plan. */
const BEGINNINGS = ['overview', 'home'];

/**
 * The address of an area itself, such as `/market/orders`, leads to the first of
 * its domains that this market has and this person may open. Without one it
 * stays an address that doesn't exist.
 */
export const leadToFirstDomain =
  (
    { path: area }: Pick<AreaRegistration, 'path'>,
    domains: Routes,
  ): CanMatchFn =>
  async () => {
    const router = inject(Router);
    const { market } = inject(MarketStore).configuration();
    const modules = inject(Modules);
    const isRefused = refusals();
    const open = inFrontFirst(domains).filter(
      (domain) => modules.isOn(`${area}/${domain.path}`) && !isRefused(domain),
    );
    const { queryParams } = router.currentNavigation()?.extractedUrl ?? {};
    for (const { path, loadChildren } of open) {
      if (hasStart(((await loadChildren?.()) ?? []) as Routes)) {
        return router.createUrlTree(['/', market, area, path], { queryParams });
      }
    }
    return false;
  };

/** A visitor may still sign in, so only somebody we know is refused. */
function refusals(): (domain: Route) => boolean {
  const permissions = inject(Permissions);
  const isSignedIn = inject(Session).isSignedIn();
  return ({ data }) => {
    const needed: string | undefined = data?.['domainPermission'];
    return isSignedIn && needed !== undefined && !permissions.can(needed);
  };
}

const inFrontFirst = (domains: Routes): Routes => [
  ...domains.filter(({ path = '' }) => BEGINNINGS.includes(path)),
  ...domains.filter(({ path = '' }) => !BEGINNINGS.includes(path)),
];

/** Some domains only have pages about one thing, with its id in the address. */
const hasStart = (routes: Routes): boolean =>
  routes.some(
    ({ path, children }) => path === '' && (!children || hasStart(children)),
  );
