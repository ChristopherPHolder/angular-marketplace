import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who may use an offer, a service or a way to pay.
 * Only for people with `rules-engine.eligibility.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/eligibility'),
      permissionGuard('rules-engine.eligibility.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Eligibility rules',
        resolve: {
          page: pageLayout('rules-engine/eligibility/eligibility-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/eligibility/feature-eligibility-rules'
            )
          ).EligibilityRulesPage,
      },
      {
        path: 'eligibility-rule/:id',
        title: 'Eligibility rule',
        resolve: {
          page: pageLayout('rules-engine/eligibility/eligibility-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/eligibility/feature-eligibility-rule'
            )
          ).EligibilityRulePage,
      },
      {
        path: 'define-who-qualifies',
        title: 'Define who qualifies',
        resolve: {
          page: pageLayout('rules-engine/eligibility/define-who-qualifies'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/eligibility/feature-define-who-qualifies'
            )
          ).DefineWhoQualifiesPage,
      },
      {
        path: 'eligibility-hit-rate',
        title: 'Eligibility hit rate',
        resolve: {
          page: pageLayout('rules-engine/eligibility/eligibility-hit-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/eligibility/feature-eligibility-hit-rate'
            )
          ).EligibilityHitRatePage,
      },
      {
        path: 'check-one-customer',
        title: 'Check one customer',
        resolve: {
          page: pageLayout('rules-engine/eligibility/check-one-customer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/eligibility/feature-check-one-customer'
            )
          ).CheckOneCustomerPage,
      },
    ],
  },
];
