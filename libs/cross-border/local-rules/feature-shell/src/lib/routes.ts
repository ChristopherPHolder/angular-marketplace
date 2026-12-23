import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Laws on selling that differ from place to place.
 * Only for people with `cross-border.local-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/local-rules'),
      permissionGuard('cross-border.local-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Local selling rules',
        resolve: {
          page: pageLayout('cross-border/local-rules/local-selling-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-rules/feature-local-selling-rules'
            )
          ).LocalSellingRulesPage,
      },
      {
        path: 'local-selling-rule/:id',
        title: 'Local selling rule',
        resolve: {
          page: pageLayout('cross-border/local-rules/local-selling-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-rules/feature-local-selling-rule'
            )
          ).LocalSellingRulePage,
      },
      {
        path: 'record-a-local-rule',
        title: 'Record a local rule',
        resolve: {
          page: pageLayout('cross-border/local-rules/record-a-local-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-rules/feature-record-a-local-rule'
            )
          ).RecordALocalRulePage,
      },
      {
        path: 'compliance-by-country',
        title: 'Compliance by country',
        resolve: {
          page: pageLayout('cross-border/local-rules/compliance-by-country'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-rules/feature-compliance-by-country'
            )
          ).ComplianceByCountryPage,
      },
      {
        path: 'assess-a-new-market',
        title: 'Assess a new market',
        resolve: {
          page: pageLayout('cross-border/local-rules/assess-a-new-market'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/local-rules/feature-assess-a-new-market'
            )
          ).AssessANewMarketPage,
      },
    ],
  },
];
