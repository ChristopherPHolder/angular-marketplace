import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Auctions and events: the records of the market.
 * Only for people with `records.auctions.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'auctions',
  entries: [
    {
      kind: 'auction-sale',
      path: 'auction-sales',
      page: 'auction-sale-record',
      label: 'Auction',
      labelMany: 'Auctions',
    },
    {
      kind: 'consignment',
      path: 'consignments',
      page: 'consignment-record',
      label: 'Consignment',
      labelMany: 'Consignments',
    },
    {
      kind: 'lot',
      path: 'lots',
      page: 'lot-record',
      label: 'Lot',
      labelMany: 'Lots',
    },
    {
      kind: 'bidder',
      path: 'bidders',
      page: 'bidder-record',
      label: 'Bidder',
      labelMany: 'Bidders',
    },
    {
      kind: 'bid',
      path: 'bids',
      page: 'bid-record',
      label: 'Bid',
      labelMany: 'Bids',
    },
    {
      kind: 'live-show',
      path: 'live-shows',
      page: 'live-show-record',
      label: 'Live show',
      labelMany: 'Live shows',
    },
    {
      kind: 'venue',
      path: 'venues',
      page: 'venue-record',
      label: 'Hall',
      labelMany: 'Halls',
    },
    {
      kind: 'venue-event',
      path: 'venue-events',
      page: 'venue-event-record',
      label: 'Event',
      labelMany: 'Events',
    },
    {
      kind: 'season',
      path: 'seasons',
      page: 'season-record',
      label: 'Season ticket',
      labelMany: 'Season tickets',
    },
    {
      kind: 'ticket',
      path: 'tickets',
      page: 'ticket-record',
      label: 'Ticket',
      labelMany: 'Tickets',
    },
    {
      kind: 'plan',
      path: 'plans',
      page: 'plan-record',
      label: 'Plan',
      labelMany: 'Plans',
    },
  ],
});
