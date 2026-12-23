import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Telling other programs what happened.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('developers/webhooks'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Webhooks',
        resolve: { page: pageLayout('developers/webhooks/webhooks') },
        loadComponent: async () =>
          (await import('@marketplace/developers/webhooks/feature-webhooks'))
            .WebhooksPage,
      },
      {
        path: 'webhook/:id',
        title: 'Webhook',
        resolve: { page: pageLayout('developers/webhooks/webhook') },
        loadComponent: async () =>
          (await import('@marketplace/developers/webhooks/feature-webhook'))
            .WebhookPage,
      },
      {
        path: 'add-a-webhook',
        title: 'Add a webhook',
        resolve: { page: pageLayout('developers/webhooks/add-a-webhook') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/developers/webhooks/feature-add-a-webhook'
            )
          ).AddAWebhookPage,
      },
    ],
  },
];
