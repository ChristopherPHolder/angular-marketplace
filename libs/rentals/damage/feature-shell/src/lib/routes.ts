import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Damage found, what it costs, and who pays.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('rentals/damage'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Damage reports',
        resolve: { page: pageLayout('rentals/damage/damage-reports') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/damage/feature-damage-reports'))
            .DamageReportsPage,
      },
      {
        path: 'damage-report/:id',
        title: 'Damage report',
        resolve: { page: pageLayout('rentals/damage/damage-report') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/damage/feature-damage-report'))
            .DamageReportPage,
      },
      {
        path: 'report-damage',
        title: 'Report damage',
        resolve: { page: pageLayout('rentals/damage/report-damage') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/damage/feature-report-damage'))
            .ReportDamagePage,
      },
      {
        path: 'damage-cost',
        title: 'Damage cost',
        resolve: { page: pageLayout('rentals/damage/damage-cost') },
        loadComponent: async () =>
          (await import('@marketplace/rentals/damage/feature-damage-cost'))
            .DamageCostPage,
      },
      {
        path: 'charge-for-damage',
        title: 'Charge for damage',
        resolve: { page: pageLayout('rentals/damage/charge-for-damage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rentals/damage/feature-charge-for-damage'
            )
          ).ChargeForDamagePage,
      },
    ],
  },
];
