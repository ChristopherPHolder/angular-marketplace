// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'orders/overview',
      label: 'Overview',
      area: 'orders',
      about: 'Everything somebody bought, at a glance.',
    },
    {
      name: 'orders/protection',
      label: 'Protection',
      area: 'orders',
      about: 'What happens when something goes wrong.',
    },
    {
      name: 'orders/history',
      label: 'History',
      area: 'orders',
      about: 'What somebody ordered so far.',
    },
    {
      name: 'orders/delivery',
      label: 'Delivery',
      area: 'orders',
      about: 'Where a parcel is.',
    },
    {
      name: 'orders/returns',
      label: 'Returns',
      area: 'orders',
      about: 'Sending something back.',
    },
    {
      name: 'orders/refunds',
      label: 'Refunds',
      area: 'orders',
      about: 'Getting money back.',
    },
    {
      name: 'orders/claims',
      label: 'Claims',
      area: 'orders',
      about: "When buyer and seller can't agree.",
    },
    {
      name: 'orders/cancellations',
      label: 'Cancellations',
      area: 'orders',
      about: 'Stopping an order in time.',
      uses: ['orders/history'],
    },
    {
      name: 'orders/invoices',
      label: 'Invoices',
      area: 'orders',
      about: 'What belongs in the books.',
    },
    {
      name: 'orders/handover',
      label: 'Handover',
      area: 'orders',
      about: 'Handing over something large in person.',
      uses: ['orders/history'],
    },
    {
      name: 'orders/warranties',
      label: 'Warranties',
      area: 'orders',
      about: 'What is still covered.',
    },
  ],
  pages: [
    {
      name: 'orders/overview/my-purchases',
      label: 'My purchases',
      module: 'orders/overview',
      path: 'orders/overview',
      kind: 'personal',
    },
    {
      name: 'orders/protection/buyer-protection',
      label: 'Buyer protection',
      module: 'orders/protection',
      path: 'orders/protection',
      kind: 'personal',
    },
    {
      name: 'orders/history/orders',
      label: 'Orders',
      module: 'orders/history',
      path: 'orders/history',
      kind: 'personal',
    },
    {
      name: 'orders/history/order',
      label: 'Order',
      module: 'orders/history',
      path: 'orders/history/order',
      about: 'orders',
      kind: 'personal',
    },
    {
      name: 'orders/history/buy-again',
      label: 'Buy again',
      module: 'orders/history',
      path: 'orders/history/buy-again',
      kind: 'personal',
    },
    {
      name: 'orders/delivery/track-delivery',
      label: 'Track delivery',
      module: 'orders/delivery',
      path: 'orders/delivery',
      about: 'shipments',
      kind: 'personal',
    },
    {
      name: 'orders/delivery/delivery-preferences',
      label: 'Delivery preferences',
      module: 'orders/delivery',
      path: 'orders/delivery/delivery-preferences',
      kind: 'personal',
    },
    {
      name: 'orders/returns/start-a-return',
      label: 'Start a return',
      module: 'orders/returns',
      path: 'orders/returns',
      kind: 'personal',
    },
    {
      name: 'orders/returns/return-label',
      label: 'Return label',
      module: 'orders/returns',
      path: 'orders/returns/return-label',
      about: 'claims',
      kind: 'personal',
    },
    {
      name: 'orders/refunds/refunds',
      label: 'Refunds',
      module: 'orders/refunds',
      path: 'orders/refunds',
      kind: 'personal',
    },
    {
      name: 'orders/refunds/refund',
      label: 'Refund',
      module: 'orders/refunds',
      path: 'orders/refunds/refund',
      about: 'payments',
      kind: 'personal',
    },
    {
      name: 'orders/claims/claims',
      label: 'Claims',
      module: 'orders/claims',
      path: 'orders/claims',
      kind: 'personal',
    },
    {
      name: 'orders/claims/open-a-claim',
      label: 'Open a claim',
      module: 'orders/claims',
      path: 'orders/claims/open-a-claim',
      kind: 'personal',
    },
    {
      name: 'orders/claims/claim',
      label: 'Claim',
      module: 'orders/claims',
      path: 'orders/claims/claim',
      about: 'claims',
      kind: 'personal',
    },
    {
      name: 'orders/cancellations/cancel-an-order',
      label: 'Cancel an order',
      module: 'orders/cancellations',
      path: 'orders/cancellations',
      kind: 'personal',
    },
    {
      name: 'orders/invoices/invoices',
      label: 'Invoices',
      module: 'orders/invoices',
      path: 'orders/invoices',
      kind: 'personal',
    },
    {
      name: 'orders/invoices/invoice',
      label: 'Invoice',
      module: 'orders/invoices',
      path: 'orders/invoices/invoice',
      about: 'invoices',
      kind: 'personal',
    },
    {
      name: 'orders/handover/handover-checklist',
      label: 'Handover checklist',
      module: 'orders/handover',
      path: 'orders/handover',
      kind: 'personal',
    },
    {
      name: 'orders/handover/transfer-of-ownership',
      label: 'Transfer of ownership',
      module: 'orders/handover',
      path: 'orders/handover/transfer-of-ownership',
      kind: 'personal',
    },
    {
      name: 'orders/warranties/warranties',
      label: 'Warranties',
      module: 'orders/warranties',
      path: 'orders/warranties',
      kind: 'personal',
    },
  ],
  widgets: [
    {
      name: 'orders/overview/waiting-for-you',
      label: 'Waiting for you',
      module: 'orders/overview',
    },
    {
      name: 'orders/overview/spending-summary',
      label: 'Spending summary',
      module: 'orders/overview',
    },
    {
      name: 'orders/protection/protection-badge',
      label: 'Protection badge',
      module: 'orders/protection',
    },
    {
      name: 'orders/history/latest-order',
      label: 'Latest order',
      module: 'orders/history',
      designs: ['full', 'picture-card'],
    },
    {
      name: 'orders/history/buy-again',
      label: 'Buy again',
      module: 'orders/history',
    },
    {
      name: 'orders/delivery/delivery-estimate',
      label: 'Delivery estimate',
      module: 'orders/delivery',
    },
    {
      name: 'orders/delivery/pickup-points',
      label: 'Pickup points',
      module: 'orders/delivery',
    },
    {
      name: 'orders/returns/return-eligibility',
      label: 'Return eligibility',
      module: 'orders/returns',
    },
    {
      name: 'orders/refunds/refund-status',
      label: 'Refund status',
      module: 'orders/refunds',
    },
    {
      name: 'orders/claims/claim-status',
      label: 'Claim status',
      module: 'orders/claims',
    },
    {
      name: 'orders/cancellations/cancel-button',
      label: 'Cancel button',
      module: 'orders/cancellations',
    },
    {
      name: 'orders/handover/handover-status',
      label: 'Handover status',
      module: 'orders/handover',
    },
    {
      name: 'orders/warranties/warranty-status',
      label: 'Warranty status',
      module: 'orders/warranties',
    },
  ],
  widgetSettings: {
    'orders/overview/waiting-for-you': () =>
      import('@marketplace/orders/overview/widget-waiting-for-you').then(
        (m) => m.waitingForYouSettings,
      ),
    'orders/overview/spending-summary': () =>
      import('@marketplace/orders/overview/widget-spending-summary').then(
        (m) => m.spendingSummarySettings,
      ),
    'orders/protection/protection-badge': () =>
      import('@marketplace/orders/protection/widget-protection-badge').then(
        (m) => m.protectionBadgeSettings,
      ),
    'orders/history/buy-again': () =>
      import('@marketplace/orders/history/widget-buy-again').then(
        (m) => m.buyAgainSettings,
      ),
    'orders/delivery/delivery-estimate': () =>
      import('@marketplace/orders/delivery/widget-delivery-estimate').then(
        (m) => m.deliveryEstimateSettings,
      ),
    'orders/delivery/pickup-points': () =>
      import('@marketplace/orders/delivery/widget-pickup-points').then(
        (m) => m.pickupPointsSettings,
      ),
    'orders/returns/return-eligibility': () =>
      import('@marketplace/orders/returns/widget-return-eligibility').then(
        (m) => m.returnEligibilitySettings,
      ),
    'orders/refunds/refund-status': () =>
      import('@marketplace/orders/refunds/widget-refund-status').then(
        (m) => m.refundStatusSettings,
      ),
    'orders/claims/claim-status': () =>
      import('@marketplace/orders/claims/widget-claim-status').then(
        (m) => m.claimStatusSettings,
      ),
    'orders/cancellations/cancel-button': () =>
      import('@marketplace/orders/cancellations/widget-cancel-button').then(
        (m) => m.cancelButtonSettings,
      ),
    'orders/handover/handover-status': () =>
      import('@marketplace/orders/handover/widget-handover-status').then(
        (m) => m.handoverStatusSettings,
      ),
    'orders/warranties/warranty-status': () =>
      import('@marketplace/orders/warranties/widget-warranty-status').then(
        (m) => m.warrantyStatusSettings,
      ),
  },
};
