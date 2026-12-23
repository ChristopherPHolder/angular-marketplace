import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { section, widget } from './page-parts';

/**
 * What belongs on the pages people come back to: their orders, and what they
 * sell. They work the same in every market, so every preset starts with them.
 * Whatever is about something a market doesn’t do, it leaves out by itself.
 */
export const WORK_PAGES: ConfigurationLayer['pages'] = {
  'orders/overview/my-purchases': {
    slots: {
      main: [section('stack', ['orders/overview/spending-summary'])],
    },
  },
  'orders/history/orders': {
    slots: {
      summary: [section('stack', ['orders/overview/waiting-for-you'])],
    },
  },
  'orders/history/order': {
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
    slots: {
      main: [section('stack', ['orders/delivery/pickup-points'])],
    },
  },
};
