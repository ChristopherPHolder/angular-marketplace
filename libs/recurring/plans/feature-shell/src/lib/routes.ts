import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The offers people subscribe to.
 * Only for people with `recurring.plans.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('recurring/plans'),
      permissionGuard('recurring.plans.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Subscription plans',
        resolve: { page: pageLayout('recurring/plans/subscription-plans') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/plans/feature-subscription-plans'
            )
          ).SubscriptionPlansPage,
      },
      {
        path: 'subscription-plan/:id',
        title: 'Subscription plan',
        resolve: { page: pageLayout('recurring/plans/subscription-plan') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/plans/feature-subscription-plan'
            )
          ).SubscriptionPlanPage,
      },
      {
        path: 'design-a-plan',
        title: 'Design a plan',
        resolve: { page: pageLayout('recurring/plans/design-a-plan') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/plans/feature-design-a-plan'))
            .DesignAPlanPage,
      },
      {
        path: 'plan-mix',
        title: 'Plan mix',
        resolve: { page: pageLayout('recurring/plans/plan-mix') },
        loadComponent: async () =>
          (await import('@marketplace/recurring/plans/feature-plan-mix'))
            .PlanMixPage,
      },
      {
        path: 'compare-plan-changes',
        title: 'Compare plan changes',
        resolve: { page: pageLayout('recurring/plans/compare-plan-changes') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/recurring/plans/feature-compare-plan-changes'
            )
          ).ComparePlanChangesPage,
      },
    ],
  },
];
