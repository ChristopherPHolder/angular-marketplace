import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Saying the price before the work.
 * Only for people with `repairs.estimates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/estimates'),
      permissionGuard('repairs.estimates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Repair estimates',
        resolve: { page: pageLayout('repairs/estimates/repair-estimates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/estimates/feature-repair-estimates'
            )
          ).RepairEstimatesPage,
      },
      {
        path: 'estimate-a-repair',
        title: 'Estimate a repair',
        resolve: { page: pageLayout('repairs/estimates/estimate-a-repair') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/estimates/feature-estimate-a-repair'
            )
          ).EstimateARepairPage,
      },
    ],
  },
];
