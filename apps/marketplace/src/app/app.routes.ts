import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import {
  NOT_FOUND_PATH,
  marketGuard,
} from '@marketplace/core/configuration/data-access';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { allTexts } from '@marketplace/core/localization/data-access';
import {
  SELLER_AREAS,
  mountArea,
  mountAt,
  pageAtOnce,
} from '@marketplace/shell/areas';
import { MarketFrame, frameLayoutWithTools } from '@marketplace/shell/market';
import { NotFoundPage } from '@marketplace/shell/not-found';
import { leaveStaffLook } from '@marketplace/shell/staff-look';
import { areas } from './registry/areas';

/**
 * For what is around the pages of a few people. It has no address of its own, so
 * every link in a market would seem to lead there.
 */
const ONLY_WHEN_OPENED = { preload: false };

/** A market's own address shows its landing page. */
const landing = mountAt('', ['discovery', 'landing'], areas);

/** Not everything next to what staff works on is for staff. */
const isForStaff = (path: string, domain = '') =>
  areas.some(
    (area) =>
      area.isForStaff &&
      area.path === path &&
      !area.forVisitors?.includes(domain),
  );

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    // Whoever comes back from a market leaves its look and language behind.
    canActivate: [() => inject(MarketStore).use(mergeConfiguration()) ?? true],
    loadComponent: () =>
      import('@marketplace/shell/start').then((m) => m.StartPage),
  },
  // Agents send people to these two, whatever market they have in mind.
  {
    path: 'connect',
    canActivate: [() => inject(MarketStore).use(mergeConfiguration()) ?? true],
    loadComponent: () =>
      import('@marketplace/shell/start').then((m) => m.ConnectPage),
  },
  {
    path: 'add-picture',
    canActivate: [() => inject(MarketStore).use(mergeConfiguration()) ?? true],
    loadComponent: () =>
      import('@marketplace/shell/start').then((m) => m.AddPicturePage),
  },
  { path: NOT_FOUND_PATH, component: NotFoundPage },
  {
    path: ':market',
    canMatch: [marketGuard],
    children: [
      {
        path: '',
        canMatch: [
          (_route, [area, domain]) => isForStaff(area?.path, domain?.path),
        ],
        data: ONLY_WHEN_OPENED,
        loadChildren: () => import('./staff.routes').then((m) => m.staffRoutes),
      },
      {
        path: '',
        canMatch: [pageAtOnce],
        canActivate: [leaveStaffLook],
        canActivateChild: [allTexts],
        resolve: { frame: frameLayoutWithTools },
        component: MarketFrame,
        children: [
          ...landing,
          { path: 'sign-in', redirectTo: 'account/access' },
          {
            path: '',
            canMatch: [(_route, [area]) => SELLER_AREAS.includes(area?.path)],
            data: ONLY_WHEN_OPENED,
            loadComponent: () =>
              import('@marketplace/shell/seller').then((m) => m.SellerFrame),
            children: areas
              .filter(({ path }) => SELLER_AREAS.includes(path))
              .map(mountArea),
          },
          ...areas
            .filter(({ path }) => !SELLER_AREAS.includes(path))
            .filter(({ path, domains }) =>
              domains.some((domain) => !isForStaff(path, domain)),
            )
            .map(mountArea),
          { path: '**', component: NotFoundPage },
        ],
      },
    ],
  },
  { path: '**', component: NotFoundPage },
];
