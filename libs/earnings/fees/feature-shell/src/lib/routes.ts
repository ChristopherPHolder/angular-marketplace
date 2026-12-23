import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What selling here costs.
 * Only for people with `earnings.fees.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/fees'),
      permissionGuard('earnings.fees.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Fees',
        resolve: { page: pageLayout('earnings/fees/fees') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/fees/feature-fees')).FeesPage,
      },
      {
        path: 'fee-calculator',
        title: 'Fee calculator',
        resolve: { page: pageLayout('earnings/fees/fee-calculator') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/fees/feature-fee-calculator'))
            .FeeCalculatorPage,
      },
    ],
  },
];
