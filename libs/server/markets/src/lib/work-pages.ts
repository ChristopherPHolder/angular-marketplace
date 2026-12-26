import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { section, widget } from './page-parts';

/**
 * What belongs on the pages people come back to: one of their orders, and
 * what they sell. They work the same in every market, so every preset starts with them.
 * Whatever is about something a market doesn’t do, it leaves out by itself.
 */
export const WORK_PAGES = {
  'orders/history/order': {
    template: '',
    slots: {
      main: [
        section('stack', [
          widget('orders/delivery/delivery-estimate', { title: 'Your parcel' }),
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
    template: '',
    slots: {
      main: [section('stack', ['orders/delivery/pickup-points'])],
    },
  },
  'selling/overview/seller-home': {
    template: 'personal/tabs',
    slots: {
      main: [
        section('stack', [
          'selling/sales/sales-chart',
          widget('selling/repricing/price-suggestion', { whenEmpty: 'hide' }),
        ]),
      ],
    },
  },
} satisfies ConfigurationLayer['pages'];
