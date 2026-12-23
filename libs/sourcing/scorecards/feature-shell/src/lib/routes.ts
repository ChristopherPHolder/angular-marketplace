import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * How well suppliers keep their promises.
 * Only for people with `sourcing.scorecards.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/scorecards'),
      permissionGuard('sourcing.scorecards.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supplier scorecards',
        resolve: {
          page: pageLayout('sourcing/scorecards/supplier-scorecards'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/scorecards/feature-supplier-scorecards'
            )
          ).SupplierScorecardsPage,
      },
      {
        path: 'supplier-scorecard/:id',
        title: 'Supplier scorecard',
        resolve: { page: pageLayout('sourcing/scorecards/supplier-scorecard') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/scorecards/feature-supplier-scorecard'
            )
          ).SupplierScorecardPage,
      },
      {
        path: 'rate-a-supplier',
        title: 'Rate a supplier',
        resolve: { page: pageLayout('sourcing/scorecards/rate-a-supplier') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/scorecards/feature-rate-a-supplier'
            )
          ).RateASupplierPage,
      },
      {
        path: 'scorecard-trends',
        title: 'Scorecard trends',
        resolve: { page: pageLayout('sourcing/scorecards/scorecard-trends') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/scorecards/feature-scorecard-trends'
            )
          ).ScorecardTrendsPage,
      },
      {
        path: 'plan-an-improvement',
        title: 'Plan an improvement',
        resolve: {
          page: pageLayout('sourcing/scorecards/plan-an-improvement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/scorecards/feature-plan-an-improvement'
            )
          ).PlanAnImprovementPage,
      },
    ],
  },
];
