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
import { restoreLanguage } from '@marketplace/core/localization/data-access';
import { mountArea } from './areas/mount-area';
import { MarketFrame } from './market/market-frame/market-frame';
import { frameLayoutWithTools } from './market/market-tools';
import { NotFoundPage } from './not-found/not-found-page/not-found-page';
import { areas as registered } from './registry/areas';

/** A market's own address shows its landing page. */
const LANDING = 'discovery/landing';
/** Signs people in, once it exists. Until then we do it ourselves. */
const ACCESS = 'account/access';

const areas = registered.map(mountArea);

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    // Whoever comes back from a market leaves its look and language behind.
    canActivate: [() => inject(MarketStore).use(mergeConfiguration()) ?? true],
    loadComponent: () =>
      import('./start/start-page/start-page').then((m) => m.StartPage),
  },
  { path: NOT_FOUND_PATH, component: NotFoundPage },
  {
    path: ':market',
    canMatch: [marketGuard],
    canActivate: [restoreLanguage],
    resolve: { frame: frameLayoutWithTools },
    component: MarketFrame,
    children: [
      ...areas
        .filter(({ path }) => path === LANDING)
        .map((area) => ({ ...area, path: '', pathMatch: 'full' as const })),
      areas.some(({ path }) => path === ACCESS)
        ? { path: 'sign-in', redirectTo: ACCESS }
        : {
            path: 'sign-in',
            loadComponent: () =>
              import('./sign-in/sign-in-page/sign-in-page').then(
                (m) => m.SignInPage,
              ),
          },
      ...areas,
      { path: '**', component: NotFoundPage },
    ],
  },
  { path: '**', component: NotFoundPage },
];
