import {
  EnvironmentInjector,
  inject,
  runInInjectionContext,
} from '@angular/core';
import { CanActivateFn, Routes } from '@angular/router';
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
import { isForStaff } from './staff/staff-areas';
import { StaffLook } from './staff/staff-look';

/** A market's own address shows its landing page. */
const landing = mountAt('', ['discovery', 'landing'], areas);

/** Whoever comes back from working on a market sees it like everybody else. */
const showMarket: CanActivateFn = async (...route) => {
  const look = inject(StaffLook);
  const injector = inject(EnvironmentInjector);
  await look.leave();
  await runInInjectionContext(injector, () => restoreLanguage(...route));
  return true;
};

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
    children: [
      {
        path: '',
        canMatch: [
          (_route, [area, domain]) => isForStaff(area?.path, domain?.path),
        ],
        loadChildren: () =>
          import('./staff/staff.routes').then((m) => m.staffRoutes),
      },
      {
        path: '',
        canActivate: [showMarket],
        resolve: { frame: frameLayoutWithTools },
        component: MarketFrame,
        children: [
          ...landing,
          { path: 'sign-in', redirectTo: 'account/access' },
          ...areas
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
