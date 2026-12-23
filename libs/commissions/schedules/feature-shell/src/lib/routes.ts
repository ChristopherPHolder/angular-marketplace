import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Rates by category.
 * Only for people with `commissions.schedules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/schedules'),
      permissionGuard('commissions.schedules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Commission schedules',
        resolve: {
          page: pageLayout('commissions/schedules/commission-schedules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/schedules/feature-commission-schedules'
            )
          ).CommissionSchedulesPage,
      },
      {
        path: 'commission-schedule/:id',
        title: 'Commission schedule',
        resolve: {
          page: pageLayout('commissions/schedules/commission-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/schedules/feature-commission-schedule'
            )
          ).CommissionSchedulePage,
      },
      {
        path: 'create-a-commission-schedule',
        title: 'Create a commission schedule',
        resolve: {
          page: pageLayout(
            'commissions/schedules/create-a-commission-schedule',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/schedules/feature-create-a-commission-schedule'
            )
          ).CreateACommissionSchedulePage,
      },
      {
        path: 'rate-coverage',
        title: 'Rate coverage',
        resolve: { page: pageLayout('commissions/schedules/rate-coverage') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/schedules/feature-rate-coverage'
            )
          ).RateCoveragePage,
      },
      {
        path: 'simulate-a-schedule',
        title: 'Simulate a schedule',
        resolve: {
          page: pageLayout('commissions/schedules/simulate-a-schedule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/schedules/feature-simulate-a-schedule'
            )
          ).SimulateASchedulePage,
      },
    ],
  },
];
