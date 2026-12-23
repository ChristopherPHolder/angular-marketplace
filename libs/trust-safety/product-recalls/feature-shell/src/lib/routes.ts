import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Dangerous products and the people who own them.
 * Only for people with `trust-safety.product-recalls.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/product-recalls'),
      permissionGuard('trust-safety.product-recalls.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Recall notices',
        resolve: {
          page: pageLayout('trust-safety/product-recalls/recall-notices'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/product-recalls/feature-recall-notices'
            )
          ).RecallNoticesPage,
      },
      {
        path: 'recall-match/:id',
        title: 'Recall match',
        resolve: {
          page: pageLayout('trust-safety/product-recalls/recall-match'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/product-recalls/feature-recall-match'
            )
          ).RecallMatchPage,
      },
      {
        path: 'publish-a-recall-warning',
        title: 'Publish a recall warning',
        resolve: {
          page: pageLayout(
            'trust-safety/product-recalls/publish-a-recall-warning',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/product-recalls/feature-publish-a-recall-warning'
            )
          ).PublishARecallWarningPage,
      },
      {
        path: 'recall-reach',
        title: 'Recall reach',
        resolve: {
          page: pageLayout('trust-safety/product-recalls/recall-reach'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/product-recalls/feature-recall-reach'
            )
          ).RecallReachPage,
      },
      {
        path: 'notify-affected-buyers',
        title: 'Notify affected buyers',
        resolve: {
          page: pageLayout(
            'trust-safety/product-recalls/notify-affected-buyers',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/product-recalls/feature-notify-affected-buyers'
            )
          ).NotifyAffectedBuyersPage,
      },
    ],
  },
];
