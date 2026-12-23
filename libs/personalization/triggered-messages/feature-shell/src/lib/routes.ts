import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Messages sent when something happens.
 * Only for people with `personalization.triggered-messages.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('personalization/triggered-messages'),
      permissionGuard('personalization.triggered-messages.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Triggered messages',
        resolve: {
          page: pageLayout(
            'personalization/triggered-messages/triggered-messages',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/triggered-messages/feature-triggered-messages'
            )
          ).TriggeredMessagesPage,
      },
      {
        path: 'triggered-message/:id',
        title: 'Triggered message',
        resolve: {
          page: pageLayout(
            'personalization/triggered-messages/triggered-message',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/triggered-messages/feature-triggered-message'
            )
          ).TriggeredMessagePage,
      },
      {
        path: 'set-up-a-trigger',
        title: 'Set up a trigger',
        resolve: {
          page: pageLayout(
            'personalization/triggered-messages/set-up-a-trigger',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/triggered-messages/feature-set-up-a-trigger'
            )
          ).SetUpATriggerPage,
      },
      {
        path: 'trigger-performance',
        title: 'Trigger performance',
        resolve: {
          page: pageLayout(
            'personalization/triggered-messages/trigger-performance',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/triggered-messages/feature-trigger-performance'
            )
          ).TriggerPerformancePage,
      },
      {
        path: 'set-sending-limits',
        title: 'Set sending limits',
        resolve: {
          page: pageLayout(
            'personalization/triggered-messages/set-sending-limits',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/personalization/triggered-messages/feature-set-sending-limits'
            )
          ).SetSendingLimitsPage,
      },
    ],
  },
];
