import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who may sell where.
 * Only for people with `wholesale.territory-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('wholesale/territory-rules'),
      permissionGuard('wholesale.territory-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Dealer territories',
        resolve: {
          page: pageLayout('wholesale/territory-rules/dealer-territories'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/territory-rules/feature-dealer-territories'
            )
          ).DealerTerritoriesPage,
      },
      {
        path: 'dealer-territory/:id',
        title: 'Dealer territory',
        resolve: {
          page: pageLayout('wholesale/territory-rules/dealer-territory'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/territory-rules/feature-dealer-territory'
            )
          ).DealerTerritoryPage,
      },
      {
        path: 'grant-a-territory',
        title: 'Grant a territory',
        resolve: {
          page: pageLayout('wholesale/territory-rules/grant-a-territory'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/territory-rules/feature-grant-a-territory'
            )
          ).GrantATerritoryPage,
      },
      {
        path: 'territory-overlap',
        title: 'Territory overlap',
        resolve: {
          page: pageLayout('wholesale/territory-rules/territory-overlap'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/territory-rules/feature-territory-overlap'
            )
          ).TerritoryOverlapPage,
      },
      {
        path: 'request-an-exclusive-area',
        title: 'Request an exclusive area',
        resolve: {
          page: pageLayout(
            'wholesale/territory-rules/request-an-exclusive-area',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/wholesale/territory-rules/feature-request-an-exclusive-area'
            )
          ).RequestAnExclusiveAreaPage,
      },
    ],
  },
];
