import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, Routes } from '@angular/router';
import { AreaRegistration } from '@marketplace/core/areas/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Modules } from '@marketplace/core/modules/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';

/** Domains that were made to begin with, whatever comes first in the plan. */
const BEGINS = ({ path = '' }: Route) => ['overview', 'home'].includes(path);

/** Leads straight back to the market when somebody has done it already. */
const SIGNING_IN = 'access';

/**
 * The address of an area itself, such as `/market/orders`, leads to the first of
 * its domains that this market has and this person may open. Whoever may open
 * none of them is told so by the first one. Without any, it stays an address
 * that doesn't exist.
 */
export const leadToFirstDomain =
  (
    { path: area }: Pick<AreaRegistration, 'path'>,
    domains: Routes,
  ): CanMatchFn =>
  async () => {
    const router = inject(Router);
    const { market } = inject(MarketStore).configuration();
    const { queryParams } = router.currentNavigation()?.extractedUrl ?? {};
    const modules = inject(Modules);
    const isAllowed = allowances();
    const open = first(BEGINS, domains).filter(
      ({ path, canMatch }) => !canMatch || modules.isOn(`${area}/${path}`),
    );
    for (const { path, loadChildren } of first(isAllowed, open)) {
      if (hasStart(((await loadChildren?.()) ?? []) as Routes)) {
        return router.createUrlTree(['/', market, area, path], { queryParams });
      }
    }
    return false;
  };

/** A visitor may still sign in, so only somebody we know is refused something. */
function allowances(): (domain: Route) => boolean {
  const permissions = inject(Permissions);
  const isSignedIn = inject(Session).isSignedIn();
  return ({ path, data }) => {
    if (!isSignedIn) return true;
    const needed: string | undefined = data?.['domainPermission'];
    return path !== SIGNING_IN && (!needed || permissions.can(needed));
  };
}

/** Those that are like this come first. The others keep their order. */
const first = (isLikeThis: (domain: Route) => boolean, domains: Routes) => [
  ...domains.filter(isLikeThis),
  ...domains.filter((domain) => !isLikeThis(domain)),
];

/** Some domains only have pages about one thing, with its id in the address. */
const hasStart = (routes: Routes): boolean =>
  routes.some(
    ({ path, children, component, loadComponent }) =>
      path === '' &&
      (!children || component || loadComponent || hasStart(children)),
  );
