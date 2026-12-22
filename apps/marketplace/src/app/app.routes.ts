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
import { mountArea, mountAt } from './areas/mount-area';
import { MarketFrame } from './market/market-frame/market-frame';
import { frameLayoutWithTools } from './market/market-tools';
import { NotFoundPage } from './not-found/not-found-page/not-found-page';
import { areas } from './registry/areas';

/** A market's own address shows its landing page. */
const landing = mountAt('', ['discovery', 'landing'], areas);
/** Signs people in, once it exists. Until then we do it ourselves. */
const access = areas.some(
  ({ path, domains }) => path === 'account' && domains.includes('access'),
);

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
      ...landing,
      access
        ? { path: 'sign-in', redirectTo: 'account/access' }
        : {
            path: 'sign-in',
            loadComponent: () =>
              import('./sign-in/sign-in-page/sign-in-page').then(
                (m) => m.SignInPage,
              ),
          },
      ...areas.map(mountArea),
      { path: '**', component: NotFoundPage },
    ],
  },
  { path: '**', component: NotFoundPage },
];
