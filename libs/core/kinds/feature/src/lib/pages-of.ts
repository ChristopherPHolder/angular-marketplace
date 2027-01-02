import { Type, inject } from '@angular/core';
import { CanMatchFn, Route, Routes } from '@angular/router';
import type { PreResolveFn } from '@rx-angular/speculative-link';
import { MarketStore } from '@marketplace/core/configuration/util';
import { PageLoader, pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { PageLink } from '@marketplace/core/navigation/ui';
import { permissionGuard } from '@marketplace/core/permissions/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';
import { OpenPage } from './open-page';
import { DomainPages, LoadAhead, PageDescription, SharedPage } from './pages';

/**
 * The addresses of a domain. The first page is at the address of the domain, the
 * others are below it by their names:
 *
 * ```ts
 * export const routes = pagesOf(
 *   { domain: 'fleet/vehicles', access: 'permission', store: VehiclesStore, views: VEHICLE_VIEWS },
 *   [
 *     { page: 'list', name: 'vehicles', title: 'Vehicles', intro: 'Everything with wheels.' },
 *     { page: 'detail', name: 'vehicle', title: 'Vehicle' },
 *   ],
 * );
 * ```
 */
export function pagesOf(
  about: DomainPages,
  pages: readonly PageDescription[],
): Routes {
  const { domain, access, isAlwaysOn } = about;
  const routes = pages
    .map((page) => routeOf(about, page, pages))
    // An id fits everything, so words come first.
    .sort(
      (a, b) =>
        Number(a.path?.startsWith(':')) - Number(b.path?.startsWith(':')),
    );
  const guards: CanMatchFn[] = [
    ...(isAlwaysOn ? [] : [moduleGuard(domain)]),
    ...(access === 'permission'
      ? [permissionGuard(`${permissionsOf(domain)}.view`)]
      : []),
    ...(access === 'signed-in' ? [signedInGuard] : []),
  ];
  return guards.length
    ? [{ path: '', canMatch: guards, children: routes }]
    : routes;
}

const permissionsOf = (domain: string) => domain.replaceAll('/', '.');

function routeOf(
  about: DomainPages,
  page: PageDescription,
  pages: readonly PageDescription[],
): Route {
  const { domain, access } = about;
  const path = [page === pages[0] ? '' : page.name, needsId(page) ? ':id' : '']
    .filter(Boolean)
    .join('/');
  const loadComponent = () => loadPage(page);
  const configName = `${domain}/${page.name}`;
  const preResolve = inView(configName, page.page === 'own' && page.ahead);
  const route: Route = {
    path,
    ...(!path && { pathMatch: 'full' }),
    title: titleOf(page),
    ...(page.signedIn &&
      !access && {
        canMatch: [
          () => {
            const { signedIn } = page;
            const isNeeded = typeof signedIn !== 'function' || signedIn();
            return !isNeeded || signedInGuard();
          },
        ],
      }),
    resolve: {
      page: pageLayout(configName, undefined, loadComponent),
    },
    loadComponent,
  };
  if (page.page === 'own') {
    const { isAlone, isCalm = isAlone, ahead } = page;
    return { ...route, data: { isCalm, isAlone, ahead, preResolve } };
  }
  if (page.page === 'report')
    return { ...route, data: { report: page.report, preResolve } };
  return { ...route, data: { open: openPage(about, page, pages), preResolve } };
}

/**
 * What a page needs besides its own code, once somebody can see a link to it.
 * Its data only where the id says all about it: what else is in the address
 * isn't known here, so a search waits until somebody points at the link.
 */
const inView =
  (page: string, ahead: LoadAhead | false | undefined): PreResolveFn =>
  ({ params }) => {
    const { rendering } = inject(MarketStore).configuration();
    void inject(PageLoader).prepare(page);
    const id: string | undefined = params['id'];
    if (ahead && id && rendering?.ahead !== 'code') ahead({ id, params: {} });
  };

const titleOf = (page: PageDescription) =>
  page.page === 'report' ? page.report.title : page.title;

const introOf = (page: PageDescription) =>
  page.page === 'report'
    ? page.report.intro
    : 'intro' in page
      ? page.intro
      : undefined;

const needsId = (page: PageDescription) =>
  page.page === 'detail' ||
  page.page === 'change' ||
  ('needsId' in page && page.needsId);

function openPage(
  about: DomainPages,
  page: SharedPage,
  pages: readonly PageDescription[],
): OpenPage {
  const { domain, access } = about;
  const addressOf = (one: PageDescription) =>
    one === pages[0] ? domain : `${domain}/${one.name}`;
  const linkTo = (one: PageDescription | undefined): PageLink | undefined =>
    one && {
      path: addressOf(one),
      label: titleOf(one),
      hint: introOf(one),
    };
  const list = pages.find((one) => one.page === 'list');
  const parent =
    list ??
    pages.find((one) => one.page === 'overview') ??
    pages.find(({ page }) => page === 'own' || page === 'own-list');
  const isEnd = page.page === 'detail' && page.isEnd;
  return {
    about,
    page,
    configName: `${domain}/${page.name}`,
    permission:
      access === 'permission' ? `${permissionsOf(domain)}.manage` : undefined,
    back: linkTo(parent === page || isEnd ? undefined : parent),
    next: page === list ? undefined : linkTo(list),
    others: pages
      .filter((one) => one !== page && !needsId(one))
      .flatMap((one) => linkTo(one) ?? []),
    linkFor: ({ kind }) => {
      const own = pages.find(
        (one) =>
          one.page === 'detail' && (one.views ?? about.views)?.kind === kind,
      );
      return own ? addressOf(own) : kind.home;
    },
  };
}

async function loadPage(description: PageDescription): Promise<Type<unknown>> {
  switch (description.page) {
    case 'own':
      return description.load();
    case 'report':
      return (await import('./report/report-page/report-page')).ReportPage;
    case 'list':
      return (await import('./kind-list-page/kind-list-page')).KindListPage;
    case 'detail':
      return (await import('./kind-detail-page/kind-detail-page'))
        .KindDetailPage;
    case 'overview':
      return (await import('./kind-overview-page/kind-overview-page'))
        .KindOverviewPage;
    case 'own-list':
      return (await import('./own-list-page/own-list-page')).OwnListPage;
    case 'ask':
    case 'create':
      return (await import('./new-form-page/new-form-page')).NewFormPage;
    case 'settings':
    case 'change':
      return (await import('./kept-form-page/kept-form-page')).KeptFormPage;
  }
}
