import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { unsavedGuard } from '@marketplace/core/editor/util';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What each place costs.
 * Only for people with `venues.price-plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('venues/price-plans'),
      permissionGuard('venues.price-plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Price plans',
        resolve: { page: pageLayout('venues/price-plans/price-plans') },
        loadComponent: async () =>
          (await import('@marketplace/venues/price-plans/feature-price-plans'))
            .PricePlansPage,
      },
      {
        path: 'price-plan-editor/:id',
        title: 'Price plan editor',
        canDeactivate: [unsavedGuard],
        resolve: { page: pageLayout('venues/price-plans/price-plan-editor') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/price-plans/feature-price-plan-editor'
            )
          ).PricePlanEditorPage,
      },
    ],
  },
];
