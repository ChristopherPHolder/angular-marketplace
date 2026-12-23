import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Debts handed to a collector.
 * Only for people with `treasury.collections-agency.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('treasury/collections-agency'),
      permissionGuard('treasury.collections-agency.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Collection cases',
        resolve: {
          page: pageLayout('treasury/collections-agency/collection-cases'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/collections-agency/feature-collection-cases'
            )
          ).CollectionCasesPage,
      },
      {
        path: 'collection-case/:id',
        title: 'Collection case',
        resolve: {
          page: pageLayout('treasury/collections-agency/collection-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/collections-agency/feature-collection-case'
            )
          ).CollectionCasePage,
      },
      {
        path: 'hand-over-a-debt',
        title: 'Hand over a debt',
        resolve: {
          page: pageLayout('treasury/collections-agency/hand-over-a-debt'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/collections-agency/feature-hand-over-a-debt'
            )
          ).HandOverADebtPage,
      },
      {
        path: 'recovery-figures',
        title: 'Recovery figures',
        resolve: {
          page: pageLayout('treasury/collections-agency/recovery-figures'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/collections-agency/feature-recovery-figures'
            )
          ).RecoveryFiguresPage,
      },
      {
        path: 'record-a-repayment-plan',
        title: 'Record a repayment plan',
        resolve: {
          page: pageLayout(
            'treasury/collections-agency/record-a-repayment-plan',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/treasury/collections-agency/feature-record-a-repayment-plan'
            )
          ).RecordARepaymentPlanPage,
      },
    ],
  },
];
