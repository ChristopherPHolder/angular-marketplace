import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Auctions and events: the records of the market.
 * Only for people with `records.auctions.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.auctions.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'auction-sales' },
      {
        path: 'auction-sales',
        title: 'Auctions',
        resolve: { page: pageLayout('records/auctions/auction-sales') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-auction-sales'))
            .AuctionSalesPage,
      },
      {
        path: 'auction-sales/:id',
        title: 'Auction',
        resolve: { page: pageLayout('records/auctions/auction-sale-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/auctions/feature-auction-sale-record'
            )
          ).AuctionSaleRecordPage,
      },
      {
        path: 'consignments',
        title: 'Consignments',
        resolve: { page: pageLayout('records/auctions/consignments') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-consignments'))
            .ConsignmentsPage,
      },
      {
        path: 'consignments/:id',
        title: 'Consignment',
        resolve: { page: pageLayout('records/auctions/consignment-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/auctions/feature-consignment-record'
            )
          ).ConsignmentRecordPage,
      },
      {
        path: 'lots',
        title: 'Lots',
        resolve: { page: pageLayout('records/auctions/lots') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-lots')).LotsPage,
      },
      {
        path: 'lots/:id',
        title: 'Lot',
        resolve: { page: pageLayout('records/auctions/lot-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-lot-record'))
            .LotRecordPage,
      },
      {
        path: 'bidders',
        title: 'Bidders',
        resolve: { page: pageLayout('records/auctions/bidders') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-bidders'))
            .BiddersPage,
      },
      {
        path: 'bidders/:id',
        title: 'Bidder',
        resolve: { page: pageLayout('records/auctions/bidder-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-bidder-record'))
            .BidderRecordPage,
      },
      {
        path: 'bids',
        title: 'Bids',
        resolve: { page: pageLayout('records/auctions/bids') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-bids')).BidsPage,
      },
      {
        path: 'bids/:id',
        title: 'Bid',
        resolve: { page: pageLayout('records/auctions/bid-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-bid-record'))
            .BidRecordPage,
      },
      {
        path: 'live-shows',
        title: 'Live shows',
        resolve: { page: pageLayout('records/auctions/live-shows') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-live-shows'))
            .LiveShowsPage,
      },
      {
        path: 'live-shows/:id',
        title: 'Live show',
        resolve: { page: pageLayout('records/auctions/live-show-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/auctions/feature-live-show-record'
            )
          ).LiveShowRecordPage,
      },
      {
        path: 'venues',
        title: 'Halls',
        resolve: { page: pageLayout('records/auctions/venues') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-venues'))
            .VenuesPage,
      },
      {
        path: 'venues/:id',
        title: 'Hall',
        resolve: { page: pageLayout('records/auctions/venue-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-venue-record'))
            .VenueRecordPage,
      },
      {
        path: 'venue-events',
        title: 'Events',
        resolve: { page: pageLayout('records/auctions/venue-events') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-venue-events'))
            .VenueEventsPage,
      },
      {
        path: 'venue-events/:id',
        title: 'Event',
        resolve: { page: pageLayout('records/auctions/venue-event-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/auctions/feature-venue-event-record'
            )
          ).VenueEventRecordPage,
      },
      {
        path: 'seasons',
        title: 'Season tickets',
        resolve: { page: pageLayout('records/auctions/seasons') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-seasons'))
            .SeasonsPage,
      },
      {
        path: 'seasons/:id',
        title: 'Season ticket',
        resolve: { page: pageLayout('records/auctions/season-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-season-record'))
            .SeasonRecordPage,
      },
      {
        path: 'tickets',
        title: 'Tickets',
        resolve: { page: pageLayout('records/auctions/tickets') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-tickets'))
            .TicketsPage,
      },
      {
        path: 'tickets/:id',
        title: 'Ticket',
        resolve: { page: pageLayout('records/auctions/ticket-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-ticket-record'))
            .TicketRecordPage,
      },
      {
        path: 'plans',
        title: 'Plans',
        resolve: { page: pageLayout('records/auctions/plans') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-plans'))
            .PlansPage,
      },
      {
        path: 'plans/:id',
        title: 'Plan',
        resolve: { page: pageLayout('records/auctions/plan-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/auctions/feature-plan-record'))
            .PlanRecordPage,
      },
    ],
  },
];
