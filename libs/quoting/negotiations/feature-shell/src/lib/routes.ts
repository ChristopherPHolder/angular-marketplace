import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The back and forth until both agree.
 * Only for people with `quoting.negotiations.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quoting/negotiations'),
      permissionGuard('quoting.negotiations.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Negotiations',
        resolve: { page: pageLayout('quoting/negotiations/negotiations') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/negotiations/feature-negotiations'
            )
          ).NegotiationsPage,
      },
      {
        path: 'negotiation-thread/:id',
        title: 'Negotiation thread',
        resolve: {
          page: pageLayout('quoting/negotiations/negotiation-thread'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/negotiations/feature-negotiation-thread'
            )
          ).NegotiationThreadPage,
      },
      {
        path: 'send-a-counter-offer',
        title: 'Send a counter offer',
        resolve: {
          page: pageLayout('quoting/negotiations/send-a-counter-offer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/negotiations/feature-send-a-counter-offer'
            )
          ).SendACounterOfferPage,
      },
      {
        path: 'negotiation-outcomes',
        title: 'Negotiation outcomes',
        resolve: {
          page: pageLayout('quoting/negotiations/negotiation-outcomes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/negotiations/feature-negotiation-outcomes'
            )
          ).NegotiationOutcomesPage,
      },
      {
        path: 'set-walk-away-terms',
        title: 'Set walk-away terms',
        resolve: {
          page: pageLayout('quoting/negotiations/set-walk-away-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quoting/negotiations/feature-set-walk-away-terms'
            )
          ).SetWalkAwayTermsPage,
      },
    ],
  },
];
