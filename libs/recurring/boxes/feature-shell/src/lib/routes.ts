import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Curated boxes sent regularly.
 * Only for people with `recurring.boxes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/boxes'),
      permissionGuard('recurring.boxes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Subscription boxes',
        resolve: { page: pageLayout('recurring/boxes/subscription-boxes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/boxes/feature-subscription-boxes'
            )
          ).SubscriptionBoxesPage,
      },
      {
        path: 'box-edition/:id',
        title: 'Box edition',
        resolve: { page: pageLayout('recurring/boxes/box-edition') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/boxes/feature-box-edition'))
            .BoxEditionPage,
      },
      {
        path: 'plan-a-box-edition',
        title: 'Plan a box edition',
        resolve: { page: pageLayout('recurring/boxes/plan-a-box-edition') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/boxes/feature-plan-a-box-edition'
            )
          ).PlanABoxEditionPage,
      },
      {
        path: 'box-satisfaction',
        title: 'Box satisfaction',
        resolve: { page: pageLayout('recurring/boxes/box-satisfaction') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/boxes/feature-box-satisfaction'
            )
          ).BoxSatisfactionPage,
      },
      {
        path: 'choose-box-contents',
        title: 'Choose box contents',
        resolve: { page: pageLayout('recurring/boxes/choose-box-contents') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/boxes/feature-choose-box-contents'
            )
          ).ChooseBoxContentsPage,
      },
    ],
  },
];
