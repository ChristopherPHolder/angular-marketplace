import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the abuse screening of a page show.
 * Only for people with `returns-center.abuse-screening.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('returns-center/abuse-screening'),
      permissionGuard('returns-center.abuse-screening.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Flagged returners',
        resolve: {
          page: pageLayout('returns-center/abuse-screening/flagged-returners'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/abuse-screening/feature-flagged-returners'
            )
          ).FlaggedReturnersPage,
      },
      {
        path: 'return-risk-case/:id',
        title: 'Return risk case',
        resolve: {
          page: pageLayout('returns-center/abuse-screening/return-risk-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/abuse-screening/feature-return-risk-case'
            )
          ).ReturnRiskCasePage,
      },
      {
        path: 'review-a-flagged-return',
        title: 'Review a flagged return',
        resolve: {
          page: pageLayout(
            'returns-center/abuse-screening/review-a-flagged-return',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/abuse-screening/feature-review-a-flagged-return'
            )
          ).ReviewAFlaggedReturnPage,
      },
      {
        path: 'abuse-patterns',
        title: 'Abuse patterns',
        resolve: {
          page: pageLayout('returns-center/abuse-screening/abuse-patterns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/abuse-screening/feature-abuse-patterns'
            )
          ).AbusePatternsPage,
      },
      {
        path: 'set-return-limits',
        title: 'Set return limits',
        resolve: {
          page: pageLayout('returns-center/abuse-screening/set-return-limits'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/returns-center/abuse-screening/feature-set-return-limits'
            )
          ).SetReturnLimitsPage,
      },
    ],
  },
];
