import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Deciding which shop gets how much.
 * Only for people with `planning.allocation-planning.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/allocation-planning'),
      permissionGuard('planning.allocation-planning.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Store allocations',
        resolve: {
          page: pageLayout('planning/allocation-planning/store-allocations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/allocation-planning/feature-store-allocations'
            )
          ).StoreAllocationsPage,
      },
      {
        path: 'store-allocation/:id',
        title: 'Store allocation',
        resolve: {
          page: pageLayout('planning/allocation-planning/store-allocation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/allocation-planning/feature-store-allocation'
            )
          ).StoreAllocationPage,
      },
      {
        path: 'plan-a-store-allocation',
        title: 'Plan a store allocation',
        resolve: {
          page: pageLayout(
            'planning/allocation-planning/plan-a-store-allocation',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/allocation-planning/feature-plan-a-store-allocation'
            )
          ).PlanAStoreAllocationPage,
      },
      {
        path: 'allocation-balance',
        title: 'Allocation balance',
        resolve: {
          page: pageLayout('planning/allocation-planning/allocation-balance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/allocation-planning/feature-allocation-balance'
            )
          ).AllocationBalancePage,
      },
      {
        path: 'transfer-between-stores',
        title: 'Transfer between stores',
        resolve: {
          page: pageLayout(
            'planning/allocation-planning/transfer-between-stores',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/allocation-planning/feature-transfer-between-stores'
            )
          ).TransferBetweenStoresPage,
      },
    ],
  },
];
