import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who gets how much when there isn't enough.
 * Only for people with `wholesale.allocations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/allocations'),
      permissionGuard('wholesale.allocations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Allocations',
        resolve: { page: pageLayout('wholesale/allocations/allocations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/allocations/feature-allocations'
            )
          ).AllocationsPage,
      },
      {
        path: 'allocation/:id',
        title: 'Allocation',
        resolve: { page: pageLayout('wholesale/allocations/allocation') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/allocations/feature-allocation'
            )
          ).AllocationPage,
      },
      {
        path: 'allocate-scarce-stock',
        title: 'Allocate scarce stock',
        resolve: {
          page: pageLayout('wholesale/allocations/allocate-scarce-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/allocations/feature-allocate-scarce-stock'
            )
          ).AllocateScarceStockPage,
      },
      {
        path: 'allocation-fairness',
        title: 'Allocation fairness',
        resolve: {
          page: pageLayout('wholesale/allocations/allocation-fairness'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/allocations/feature-allocation-fairness'
            )
          ).AllocationFairnessPage,
      },
      {
        path: 'release-unused-stock',
        title: 'Release unused stock',
        resolve: {
          page: pageLayout('wholesale/allocations/release-unused-stock'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/allocations/feature-release-unused-stock'
            )
          ).ReleaseUnusedStockPage,
      },
    ],
  },
];
