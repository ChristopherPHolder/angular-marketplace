import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Getting goods in before they are needed.
 * Only for people with `planning.supply.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('planning/supply'),
      permissionGuard('planning.supply.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supply plans',
        resolve: { page: pageLayout('planning/supply/supply-plans') },
        loadComponent: async () =>
          (await import('@marketplace/planning/supply/feature-supply-plans'))
            .SupplyPlansPage,
      },
      {
        path: 'supply-plan/:id',
        title: 'Supply plan',
        resolve: { page: pageLayout('planning/supply/supply-plan') },
        loadComponent: async () =>
          (await import('@marketplace/planning/supply/feature-supply-plan'))
            .SupplyPlanPage,
      },
      {
        path: 'propose-purchases',
        title: 'Propose purchases',
        resolve: { page: pageLayout('planning/supply/propose-purchases') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supply/feature-propose-purchases'
            )
          ).ProposePurchasesPage,
      },
      {
        path: 'inbound-coverage',
        title: 'Inbound coverage',
        resolve: { page: pageLayout('planning/supply/inbound-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/planning/supply/feature-inbound-coverage'
            )
          ).InboundCoveragePage,
      },
      {
        path: 'expedite-supply',
        title: 'Expedite supply',
        resolve: { page: pageLayout('planning/supply/expedite-supply') },
        loadComponent: async () =>
          (await import('@marketplace/planning/supply/feature-expedite-supply'))
            .ExpediteSupplyPage,
      },
    ],
  },
];
