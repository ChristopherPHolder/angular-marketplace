import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the sourcing rules of a page show.
 * Only for people with `fulfilment.sourcing-rules.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('fulfilment/sourcing-rules'),
      permissionGuard('fulfilment.sourcing-rules.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sourcing rules',
        resolve: {
          page: pageLayout('fulfilment/sourcing-rules/sourcing-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/sourcing-rules/feature-sourcing-rules'
            )
          ).SourcingRulesPage,
      },
      {
        path: 'sourcing-rule/:id',
        title: 'Sourcing rule',
        resolve: {
          page: pageLayout('fulfilment/sourcing-rules/sourcing-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/sourcing-rules/feature-sourcing-rule'
            )
          ).SourcingRulePage,
      },
      {
        path: 'write-a-sourcing-rule',
        title: 'Write a sourcing rule',
        resolve: {
          page: pageLayout('fulfilment/sourcing-rules/write-a-sourcing-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/sourcing-rules/feature-write-a-sourcing-rule'
            )
          ).WriteASourcingRulePage,
      },
      {
        path: 'rule-outcomes',
        title: 'Rule outcomes',
        resolve: {
          page: pageLayout('fulfilment/sourcing-rules/rule-outcomes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/sourcing-rules/feature-rule-outcomes'
            )
          ).RuleOutcomesPage,
      },
      {
        path: 'simulate-sourcing',
        title: 'Simulate sourcing',
        resolve: {
          page: pageLayout('fulfilment/sourcing-rules/simulate-sourcing'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/fulfilment/sourcing-rules/feature-simulate-sourcing'
            )
          ).SimulateSourcingPage,
      },
    ],
  },
];
