import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Price changes planned, approved and applied.
 * Only for people with `contract-pricing.price-changes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/price-changes'),
      permissionGuard('contract-pricing.price-changes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Planned price changes',
        resolve: {
          page: pageLayout(
            'contract-pricing/price-changes/planned-price-changes',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-changes/feature-planned-price-changes'
            )
          ).PlannedPriceChangesPage,
      },
      {
        path: 'price-change/:id',
        title: 'Price change',
        resolve: {
          page: pageLayout('contract-pricing/price-changes/price-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-changes/feature-price-change'
            )
          ).PriceChangePage,
      },
      {
        path: 'schedule-a-price-change',
        title: 'Schedule a price change',
        resolve: {
          page: pageLayout(
            'contract-pricing/price-changes/schedule-a-price-change',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-changes/feature-schedule-a-price-change'
            )
          ).ScheduleAPriceChangePage,
      },
      {
        path: 'change-impact',
        title: 'Change impact',
        resolve: {
          page: pageLayout('contract-pricing/price-changes/change-impact'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-changes/feature-change-impact'
            )
          ).ChangeImpactPage,
      },
      {
        path: 'approve-a-price-change',
        title: 'Approve a price change',
        resolve: {
          page: pageLayout(
            'contract-pricing/price-changes/approve-a-price-change',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/price-changes/feature-approve-a-price-change'
            )
          ).ApproveAPriceChangePage,
      },
    ],
  },
];
