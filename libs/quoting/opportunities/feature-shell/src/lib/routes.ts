import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Possible sales before there is a quote.
 * Only for people with `quoting.opportunities.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/opportunities'),
      permissionGuard('quoting.opportunities.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales opportunities',
        resolve: {
          page: pageLayout('quoting/opportunities/sales-opportunities'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/opportunities/feature-sales-opportunities'
            )
          ).SalesOpportunitiesPage,
      },
      {
        path: 'sales-opportunity/:id',
        title: 'Sales opportunity',
        resolve: {
          page: pageLayout('quoting/opportunities/sales-opportunity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/opportunities/feature-sales-opportunity'
            )
          ).SalesOpportunityPage,
      },
      {
        path: 'log-an-opportunity',
        title: 'Log an opportunity',
        resolve: {
          page: pageLayout('quoting/opportunities/log-an-opportunity'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/opportunities/feature-log-an-opportunity'
            )
          ).LogAnOpportunityPage,
      },
      {
        path: 'sales-forecast',
        title: 'Sales forecast',
        resolve: { page: pageLayout('quoting/opportunities/sales-forecast') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/opportunities/feature-sales-forecast'
            )
          ).SalesForecastPage,
      },
      {
        path: 'plan-next-steps',
        title: 'Plan next steps',
        resolve: { page: pageLayout('quoting/opportunities/plan-next-steps') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/opportunities/feature-plan-next-steps'
            )
          ).PlanNextStepsPage,
      },
    ],
  },
];
