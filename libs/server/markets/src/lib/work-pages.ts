import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { section, widget } from './page-parts';

/**
 * What belongs on the pages people come back to: their orders, and what they
 * sell. They work the same in every market, so every preset starts with them.
 * Whatever is about something a market doesn’t do, it leaves out by itself.
 */
export const WORK_PAGES = {
  'orders/overview/my-purchases': {
    template: 'tabs',
    slots: {
      navigation: [
        section('stack', [
          widget('account/profile/account-menu', { look: 'row' }),
        ]),
      ],
      main: [section('stack', ['orders/overview/spending-summary'])],
    },
  },
  'orders/history/orders': {
    template: 'tabs',
    slots: {
      navigation: [
        section('stack', [
          widget('account/profile/account-menu', { look: 'row' }),
        ]),
      ],
      header: [section('stack', ['orders/overview/waiting-for-you'])],
    },
  },
  'orders/history/order': {
    template: 'tabs',
    slots: {
      main: [
        section('stack', [
          'orders/delivery/delivery-estimate',
          'orders/claims/claim-status',
          'orders/refunds/refund-status',
          'orders/returns/return-eligibility',
          widget('orders/warranties/warranty-status', { whenEmpty: 'hide' }),
        ]),
      ],
      side: [section('stack', ['orders/protection/protection-badge'])],
    },
  },
  'orders/delivery/track-delivery': {
    template: 'tabs',
    slots: {
      main: [section('stack', ['orders/delivery/pickup-points'])],
    },
  },
  'selling/overview/seller-home': {
    template: 'tabs',
    slots: {
      side: [
        section('stack', [
          'selling/sales/sales-chart',
          widget('selling/repricing/price-suggestion', { whenEmpty: 'hide' }),
        ]),
      ],
    },
  },
  'selling/sales/sales': {
    template: 'tabs',
    slots: {
      side: [
        section('stack', [
          widget('selling/shipping/labels-to-print', { whenEmpty: 'hide' }),
          widget('selling/returns-received/open-returns', {
            whenEmpty: 'hide',
          }),
          widget('selling/offers-received/new-offers', { whenEmpty: 'hide' }),
        ]),
      ],
    },
  },
} satisfies ConfigurationLayer['pages'];
