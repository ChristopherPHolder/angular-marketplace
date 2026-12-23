import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Money paid back when targets are reached.
 * Only for people with `contract-pricing.rebates.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/rebates'),
      permissionGuard('contract-pricing.rebates.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Rebate programs',
        resolve: {
          page: pageLayout('contract-pricing/rebates/rebate-programs'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/rebates/feature-rebate-programs'
            )
          ).RebateProgramsPage,
      },
      {
        path: 'rebate-program/:id',
        title: 'Rebate program',
        resolve: {
          page: pageLayout('contract-pricing/rebates/rebate-program'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/rebates/feature-rebate-program'
            )
          ).RebateProgramPage,
      },
      {
        path: 'set-up-a-rebate',
        title: 'Set up a rebate',
        resolve: {
          page: pageLayout('contract-pricing/rebates/set-up-a-rebate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/rebates/feature-set-up-a-rebate'
            )
          ).SetUpARebatePage,
      },
      {
        path: 'rebate-accruals',
        title: 'Rebate accruals',
        resolve: {
          page: pageLayout('contract-pricing/rebates/rebate-accruals'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/rebates/feature-rebate-accruals'
            )
          ).RebateAccrualsPage,
      },
      {
        path: 'settle-a-rebate',
        title: 'Settle a rebate',
        resolve: {
          page: pageLayout('contract-pricing/rebates/settle-a-rebate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/rebates/feature-settle-a-rebate'
            )
          ).SettleARebatePage,
      },
    ],
  },
];
