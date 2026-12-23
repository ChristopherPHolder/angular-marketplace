import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the marketplace earns on each sale.
 * Only for people with `commissions.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/home'),
      permissionGuard('commissions.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Commission lines',
        resolve: { page: pageLayout('commissions/home/commission-lines') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/home/feature-commission-lines'
            )
          ).CommissionLinesPage,
      },
      {
        path: 'commission-line/:id',
        title: 'Commission line',
        resolve: { page: pageLayout('commissions/home/commission-line') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/home/feature-commission-line'
            )
          ).CommissionLinePage,
      },
      {
        path: 'adjust-a-commission',
        title: 'Adjust a commission',
        resolve: { page: pageLayout('commissions/home/adjust-a-commission') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/home/feature-adjust-a-commission'
            )
          ).AdjustACommissionPage,
      },
      {
        path: 'take-rate-overview',
        title: 'Take rate overview',
        resolve: { page: pageLayout('commissions/home/take-rate-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/home/feature-take-rate-overview'
            )
          ).TakeRateOverviewPage,
      },
      {
        path: 'correct-commissions-in-bulk',
        title: 'Correct commissions in bulk',
        resolve: {
          page: pageLayout('commissions/home/correct-commissions-in-bulk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/home/feature-correct-commissions-in-bulk'
            )
          ).CorrectCommissionsInBulkPage,
      },
    ],
  },
];
