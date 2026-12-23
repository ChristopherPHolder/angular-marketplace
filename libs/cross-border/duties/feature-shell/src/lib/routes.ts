import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Charges at the border, and the price after them.
 * Only for people with `cross-border.duties.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/duties'),
      permissionGuard('cross-border.duties.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Duty rates',
        resolve: { page: pageLayout('cross-border/duties/duty-rates') },
        loadComponent: async () =>
          (await import('@marketplace/cross-border/duties/feature-duty-rates'))
            .DutyRatesPage,
      },
      {
        path: 'duty-rate/:id',
        title: 'Duty rate',
        resolve: { page: pageLayout('cross-border/duties/duty-rate') },
        loadComponent: async () =>
          (await import('@marketplace/cross-border/duties/feature-duty-rate'))
            .DutyRatePage,
      },
      {
        path: 'add-a-duty-rate',
        title: 'Add a duty rate',
        resolve: { page: pageLayout('cross-border/duties/add-a-duty-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/duties/feature-add-a-duty-rate'
            )
          ).AddADutyRatePage,
      },
      {
        path: 'landed-cost',
        title: 'Landed cost',
        resolve: { page: pageLayout('cross-border/duties/landed-cost') },
        loadComponent: async () =>
          (await import('@marketplace/cross-border/duties/feature-landed-cost'))
            .LandedCostPage,
      },
      {
        path: 'simulate-a-landed-cost',
        title: 'Simulate a landed cost',
        resolve: {
          page: pageLayout('cross-border/duties/simulate-a-landed-cost'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/duties/feature-simulate-a-landed-cost'
            )
          ).SimulateALandedCostPage,
      },
    ],
  },
];
