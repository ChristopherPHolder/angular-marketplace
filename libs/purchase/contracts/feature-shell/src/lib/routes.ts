import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What both sides put in writing.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('purchase/contracts'), signedInGuard],
    children: [
      {
        path: 'sign-a-contract',
        title: 'Sign a contract',
        resolve: { page: pageLayout('purchase/contracts/sign-a-contract') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/contracts/feature-sign-a-contract'
            )
          ).SignAContractPage,
      },
      {
        path: ':id',
        title: 'Sales contract',
        resolve: { page: pageLayout('purchase/contracts/sales-contract') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchase/contracts/feature-sales-contract'
            )
          ).SalesContractPage,
      },
    ],
  },
];
