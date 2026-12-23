import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who looks after which customers.
 * Only for people with `quoting.territories.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/territories'),
      permissionGuard('quoting.territories.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sales territories',
        resolve: { page: pageLayout('quoting/territories/sales-territories') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/territories/feature-sales-territories'
            )
          ).SalesTerritoriesPage,
      },
      {
        path: 'sales-territory/:id',
        title: 'Sales territory',
        resolve: { page: pageLayout('quoting/territories/sales-territory') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/territories/feature-sales-territory'
            )
          ).SalesTerritoryPage,
      },
      {
        path: 'draw-a-territory',
        title: 'Draw a territory',
        resolve: { page: pageLayout('quoting/territories/draw-a-territory') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/territories/feature-draw-a-territory'
            )
          ).DrawATerritoryPage,
      },
      {
        path: 'territory-balance',
        title: 'Territory balance',
        resolve: { page: pageLayout('quoting/territories/territory-balance') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/territories/feature-territory-balance'
            )
          ).TerritoryBalancePage,
      },
      {
        path: 'reassign-accounts',
        title: 'Reassign accounts',
        resolve: { page: pageLayout('quoting/territories/reassign-accounts') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/territories/feature-reassign-accounts'
            )
          ).ReassignAccountsPage,
      },
    ],
  },
];
