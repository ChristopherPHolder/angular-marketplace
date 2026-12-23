import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the decision log of a page show.
 * Only for people with `rules-engine.decision-log.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rules-engine/decision-log'),
      permissionGuard('rules-engine.decision-log.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Decisions',
        resolve: { page: pageLayout('rules-engine/decision-log/decisions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/decision-log/feature-decisions'
            )
          ).DecisionsPage,
      },
      {
        path: 'decision-trace/:id',
        title: 'Decision trace',
        resolve: {
          page: pageLayout('rules-engine/decision-log/decision-trace'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/decision-log/feature-decision-trace'
            )
          ).DecisionTracePage,
      },
      {
        path: 'flag-a-wrong-decision',
        title: 'Flag a wrong decision',
        resolve: {
          page: pageLayout('rules-engine/decision-log/flag-a-wrong-decision'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/decision-log/feature-flag-a-wrong-decision'
            )
          ).FlagAWrongDecisionPage,
      },
      {
        path: 'decision-volume',
        title: 'Decision volume',
        resolve: {
          page: pageLayout('rules-engine/decision-log/decision-volume'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/decision-log/feature-decision-volume'
            )
          ).DecisionVolumePage,
      },
      {
        path: 'set-trace-retention',
        title: 'Set trace retention',
        resolve: {
          page: pageLayout('rules-engine/decision-log/set-trace-retention'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rules-engine/decision-log/feature-set-trace-retention'
            )
          ).SetTraceRetentionPage,
      },
    ],
  },
];
