import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What selling costs.
 * Only for people with `selling.plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/plans'),
      permissionGuard('selling.plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller plans',
        resolve: { page: pageLayout('selling/plans/seller-plans') },
        loadComponent: async () =>
          (await import('@marketplace/selling/plans/feature-seller-plans'))
            .SellerPlansPage,
      },
      {
        path: 'change-plan',
        title: 'Change plan',
        resolve: { page: pageLayout('selling/plans/change-plan') },
        loadComponent: async () =>
          (await import('@marketplace/selling/plans/feature-change-plan'))
            .ChangePlanPage,
      },
    ],
  },
];
