import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What behaviour tells us.
 * Only for people with `personalization.signals.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/signals'),
      permissionGuard('personalization.signals.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Behavior signals',
        resolve: {
          page: pageLayout('personalization/signals/behavior-signals'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/signals/feature-behavior-signals'
            )
          ).BehaviorSignalsPage,
      },
      {
        path: 'behavior-signal/:id',
        title: 'Behavior signal',
        resolve: {
          page: pageLayout('personalization/signals/behavior-signal'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/signals/feature-behavior-signal'
            )
          ).BehaviorSignalPage,
      },
      {
        path: 'add-a-signal',
        title: 'Add a signal',
        resolve: { page: pageLayout('personalization/signals/add-a-signal') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/signals/feature-add-a-signal'
            )
          ).AddASignalPage,
      },
      {
        path: 'signal-coverage',
        title: 'Signal coverage',
        resolve: {
          page: pageLayout('personalization/signals/signal-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/signals/feature-signal-coverage'
            )
          ).SignalCoveragePage,
      },
      {
        path: 'weigh-signals',
        title: 'Weigh signals',
        resolve: { page: pageLayout('personalization/signals/weigh-signals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/signals/feature-weigh-signals'
            )
          ).WeighSignalsPage,
      },
    ],
  },
];
