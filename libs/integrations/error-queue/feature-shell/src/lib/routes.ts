import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Messages that didn't get through.
 * Only for people with `integrations.error-queue.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('integrations/error-queue'),
      permissionGuard('integrations.error-queue.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Failed messages',
        resolve: {
          page: pageLayout('integrations/error-queue/failed-messages'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/error-queue/feature-failed-messages'
            )
          ).FailedMessagesPage,
      },
      {
        path: 'failed-message/:id',
        title: 'Failed message',
        resolve: {
          page: pageLayout('integrations/error-queue/failed-message'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/error-queue/feature-failed-message'
            )
          ).FailedMessagePage,
      },
      {
        path: 'repair-a-message',
        title: 'Repair a message',
        resolve: {
          page: pageLayout('integrations/error-queue/repair-a-message'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/error-queue/feature-repair-a-message'
            )
          ).RepairAMessagePage,
      },
      {
        path: 'error-patterns',
        title: 'Error patterns',
        resolve: {
          page: pageLayout('integrations/error-queue/error-patterns'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/error-queue/feature-error-patterns'
            )
          ).ErrorPatternsPage,
      },
      {
        path: 'set-retry-rules',
        title: 'Set retry rules',
        resolve: {
          page: pageLayout('integrations/error-queue/set-retry-rules'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/integrations/error-queue/feature-set-retry-rules'
            )
          ).SetRetryRulesPage,
      },
    ],
  },
];
