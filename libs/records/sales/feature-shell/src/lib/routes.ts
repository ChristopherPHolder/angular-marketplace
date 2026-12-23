import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sales: the records of the market.
 * Only for people with `records.sales.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('records.sales.view')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'offers' },
      {
        path: 'offers',
        title: 'Offers',
        resolve: { page: pageLayout('records/sales/offers') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-offers'))
            .OffersPage,
      },
      {
        path: 'offers/:id',
        title: 'Offer',
        resolve: { page: pageLayout('records/sales/offer-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-offer-record'))
            .OfferRecordPage,
      },
      {
        path: 'orders',
        title: 'Orders',
        resolve: { page: pageLayout('records/sales/orders') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-orders'))
            .OrdersPage,
      },
      {
        path: 'orders/:id',
        title: 'Order',
        resolve: { page: pageLayout('records/sales/order-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-order-record'))
            .OrderRecordPage,
      },
      {
        path: 'bookings',
        title: 'Bookings',
        resolve: { page: pageLayout('records/sales/bookings') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-bookings'))
            .BookingsPage,
      },
      {
        path: 'bookings/:id',
        title: 'Booking',
        resolve: { page: pageLayout('records/sales/booking-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-booking-record'))
            .BookingRecordPage,
      },
      {
        path: 'quotes',
        title: 'Quotes',
        resolve: { page: pageLayout('records/sales/quotes') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-quotes'))
            .QuotesPage,
      },
      {
        path: 'quotes/:id',
        title: 'Quote',
        resolve: { page: pageLayout('records/sales/quote-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-quote-record'))
            .QuoteRecordPage,
      },
      {
        path: 'invoices',
        title: 'Invoices',
        resolve: { page: pageLayout('records/sales/invoices') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-invoices'))
            .InvoicesPage,
      },
      {
        path: 'invoices/:id',
        title: 'Invoice',
        resolve: { page: pageLayout('records/sales/invoice-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-invoice-record'))
            .InvoiceRecordPage,
      },
      {
        path: 'claims',
        title: 'Claims',
        resolve: { page: pageLayout('records/sales/claims') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-claims'))
            .ClaimsPage,
      },
      {
        path: 'claims/:id',
        title: 'Claim',
        resolve: { page: pageLayout('records/sales/claim-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-claim-record'))
            .ClaimRecordPage,
      },
      {
        path: 'promotions',
        title: 'Promotions',
        resolve: { page: pageLayout('records/sales/promotions') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-promotions'))
            .PromotionsPage,
      },
      {
        path: 'promotions/:id',
        title: 'Promotion',
        resolve: { page: pageLayout('records/sales/promotion-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-promotion-record'))
            .PromotionRecordPage,
      },
      {
        path: 'subscriptions',
        title: 'Subscriptions',
        resolve: { page: pageLayout('records/sales/subscriptions') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-subscriptions'))
            .SubscriptionsPage,
      },
      {
        path: 'subscriptions/:id',
        title: 'Subscription',
        resolve: { page: pageLayout('records/sales/subscription-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/records/sales/feature-subscription-record'
            )
          ).SubscriptionRecordPage,
      },
      {
        path: 'contracts',
        title: 'Contracts',
        resolve: { page: pageLayout('records/sales/contracts') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-contracts'))
            .ContractsPage,
      },
      {
        path: 'contracts/:id',
        title: 'Contract',
        resolve: { page: pageLayout('records/sales/contract-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-contract-record'))
            .ContractRecordPage,
      },
      {
        path: 'price-lists',
        title: 'Price lists',
        resolve: { page: pageLayout('records/sales/price-lists') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-price-lists'))
            .PriceListsPage,
      },
      {
        path: 'price-lists/:id',
        title: 'Price list',
        resolve: { page: pageLayout('records/sales/price-list-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-price-list-record'))
            .PriceListRecordPage,
      },
      {
        path: 'rate-cards',
        title: 'Rate cards',
        resolve: { page: pageLayout('records/sales/rate-cards') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-rate-cards'))
            .RateCardsPage,
      },
      {
        path: 'rate-cards/:id',
        title: 'Rate card',
        resolve: { page: pageLayout('records/sales/rate-card-record') },
        loadComponent: async () =>
          (await import('@marketplace/records/sales/feature-rate-card-record'))
            .RateCardRecordPage,
      },
    ],
  },
];
