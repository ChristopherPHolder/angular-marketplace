import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Promises to get back to somebody.
 * Only for people with `customers.follow-ups.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/follow-ups'),
      permissionGuard('customers.follow-ups.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Follow-ups',
        resolve: { page: pageLayout('customers/follow-ups/follow-ups') },
        loadComponent: async () =>
          (await import('@marketplace/customers/follow-ups/feature-follow-ups'))
            .FollowUpsPage,
      },
      {
        path: 'plan-a-follow-up',
        title: 'Plan a follow-up',
        resolve: { page: pageLayout('customers/follow-ups/plan-a-follow-up') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/follow-ups/feature-plan-a-follow-up'
            )
          ).PlanAFollowUpPage,
      },
    ],
  },
];
