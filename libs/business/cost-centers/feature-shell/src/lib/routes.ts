import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Where costs belong.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('business/cost-centers'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Cost centers',
        resolve: { page: pageLayout('business/cost-centers/cost-centers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/cost-centers/feature-cost-centers'
            )
          ).CostCentersPage,
      },
      {
        path: 'edit-a-cost-center',
        title: 'Edit a cost center',
        resolve: {
          page: pageLayout('business/cost-centers/edit-a-cost-center'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/business/cost-centers/feature-edit-a-cost-center'
            )
          ).EditACostCenterPage,
      },
    ],
  },
];
