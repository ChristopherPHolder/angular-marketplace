import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Bringing something new into the market.
 * Only for people with `marketing.launches.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/launches'),
      permissionGuard('marketing.launches.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product launches',
        resolve: { page: pageLayout('marketing/launches/product-launches') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/launches/feature-product-launches'
            )
          ).ProductLaunchesPage,
      },
      {
        path: 'launch-room/:id',
        title: 'Launch room',
        resolve: { page: pageLayout('marketing/launches/launch-room') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/launches/feature-launch-room'))
            .LaunchRoomPage,
      },
      {
        path: 'plan-a-launch',
        title: 'Plan a launch',
        resolve: { page: pageLayout('marketing/launches/plan-a-launch') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/launches/feature-plan-a-launch'
            )
          ).PlanALaunchPage,
      },
    ],
  },
];
