import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Covering what somebody buys.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/insurance')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Insurance quote',
        resolve: { page: pageLayout('services/insurance/insurance-quote') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/services/insurance/feature-insurance-quote'
            )
          ).InsuranceQuotePage,
      },
      {
        path: 'my-policy/:id',
        title: 'My policy',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/insurance/my-policy') },
        loadComponent: async () =>
          (await import('@marketplace/services/insurance/feature-my-policy'))
            .MyPolicyPage,
      },
    ],
  },
];
