import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The year of the marketing team, in time and in money.
 * Only for people with `marketing.plan.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/plan'),
      permissionGuard('marketing.plan.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Marketing calendar',
        resolve: { page: pageLayout('marketing/plan/marketing-calendar') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/plan/feature-marketing-calendar'
            )
          ).MarketingCalendarPage,
      },
      {
        path: 'marketing-budget',
        title: 'Marketing budget',
        resolve: { page: pageLayout('marketing/plan/marketing-budget') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/plan/feature-marketing-budget'))
            .MarketingBudgetPage,
      },
    ],
  },
];
