import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Tickets from one visitor to the next, at a fair price.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('venues/resale'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tickets for resale',
        resolve: { page: pageLayout('venues/resale/tickets-for-resale') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/venues/resale/feature-tickets-for-resale'
            )
          ).TicketsForResalePage,
      },
      {
        path: 'offer-my-ticket',
        title: 'Offer my ticket',
        resolve: { page: pageLayout('venues/resale/offer-my-ticket') },
        loadComponent: async () =>
          (await import('@marketplace/venues/resale/feature-offer-my-ticket'))
            .OfferMyTicketPage,
      },
    ],
  },
];
