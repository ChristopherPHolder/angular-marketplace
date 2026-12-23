import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How much stock each item should have.
 * Only for people with `planning.inventory-targets.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/inventory-targets'),
      permissionGuard('planning.inventory-targets.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Stock targets',
        resolve: {
          page: pageLayout('planning/inventory-targets/stock-targets'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/inventory-targets/feature-stock-targets'
            )
          ).StockTargetsPage,
      },
      {
        path: 'stock-target/:id',
        title: 'Stock target',
        resolve: {
          page: pageLayout('planning/inventory-targets/stock-target'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/inventory-targets/feature-stock-target'
            )
          ).StockTargetPage,
      },
      {
        path: 'set-a-stock-target',
        title: 'Set a stock target',
        resolve: {
          page: pageLayout('planning/inventory-targets/set-a-stock-target'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/inventory-targets/feature-set-a-stock-target'
            )
          ).SetAStockTargetPage,
      },
      {
        path: 'target-adherence',
        title: 'Target adherence',
        resolve: {
          page: pageLayout('planning/inventory-targets/target-adherence'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/inventory-targets/feature-target-adherence'
            )
          ).TargetAdherencePage,
      },
      {
        path: 'apply-targets-in-bulk',
        title: 'Apply targets in bulk',
        resolve: {
          page: pageLayout('planning/inventory-targets/apply-targets-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/inventory-targets/feature-apply-targets-in-bulk'
            )
          ).ApplyTargetsInBulkPage,
      },
    ],
  },
];
