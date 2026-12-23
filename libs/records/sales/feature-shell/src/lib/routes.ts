import { Routes } from '@angular/router';
import { recordRoutes } from '@marketplace/records/parts/feature-record';

/**
 * Sales: the records of the market.
 * Only for people with `records.sales.view`.
 */
export const routes: Routes = recordRoutes({
  domain: 'sales',
  entries: [
    {
      kind: 'offer',
      path: 'offers',
      page: 'offer-record',
      label: 'Offer',
      labelMany: 'Offers',
    },
    {
      kind: 'order',
      path: 'orders',
      page: 'order-record',
      label: 'Order',
      labelMany: 'Orders',
    },
    {
      kind: 'booking',
      path: 'bookings',
      page: 'booking-record',
      label: 'Booking',
      labelMany: 'Bookings',
    },
    {
      kind: 'quote',
      path: 'quotes',
      page: 'quote-record',
      label: 'Quote',
      labelMany: 'Quotes',
    },
    {
      kind: 'invoice',
      path: 'invoices',
      page: 'invoice-record',
      label: 'Invoice',
      labelMany: 'Invoices',
    },
    {
      kind: 'claim',
      path: 'claims',
      page: 'claim-record',
      label: 'Claim',
      labelMany: 'Claims',
    },
    {
      kind: 'promotion',
      path: 'promotions',
      page: 'promotion-record',
      label: 'Promotion',
      labelMany: 'Promotions',
    },
    {
      kind: 'subscription',
      path: 'subscriptions',
      page: 'subscription-record',
      label: 'Subscription',
      labelMany: 'Subscriptions',
    },
    {
      kind: 'contract',
      path: 'contracts',
      page: 'contract-record',
      label: 'Contract',
      labelMany: 'Contracts',
    },
    {
      kind: 'price-list',
      path: 'price-lists',
      page: 'price-list-record',
      label: 'Price list',
      labelMany: 'Price lists',
    },
    {
      kind: 'rate-card',
      path: 'rate-cards',
      page: 'rate-card-record',
      label: 'Rate card',
      labelMany: 'Rate cards',
    },
  ],
});
