import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Trying before paying.
 * Only for people with `recurring.trials.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/trials'),
      permissionGuard('recurring.trials.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Free trials',
        resolve: { page: pageLayout('recurring/trials/free-trials') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/trials/feature-free-trials'))
            .FreeTrialsPage,
      },
      {
        path: 'free-trial/:id',
        title: 'Free trial',
        resolve: { page: pageLayout('recurring/trials/free-trial') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/trials/feature-free-trial'))
            .FreeTrialPage,
      },
      {
        path: 'set-up-a-trial',
        title: 'Set up a trial',
        resolve: { page: pageLayout('recurring/trials/set-up-a-trial') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/trials/feature-set-up-a-trial'))
            .SetUpATrialPage,
      },
      {
        path: 'trial-funnel',
        title: 'Trial funnel',
        resolve: { page: pageLayout('recurring/trials/trial-funnel') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/trials/feature-trial-funnel'))
            .TrialFunnelPage,
      },
      {
        path: 'extend-a-trial',
        title: 'Extend a trial',
        resolve: { page: pageLayout('recurring/trials/extend-a-trial') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/trials/feature-extend-a-trial'))
            .ExtendATrialPage,
      },
    ],
  },
];
