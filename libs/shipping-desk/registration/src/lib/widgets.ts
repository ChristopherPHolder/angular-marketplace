// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/in-transit': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'In transit',
    empty: 'Nothing is on the road',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'sent' }],
    link: 'shipping-desk/home/parcel-record',
    whenEmpty: 'say',
  }),
  'home/delivery-problems': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Delivery problems',
    empty: 'No problems',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'delayed' }],
    link: 'shipping-desk/home/parcel-record',
    whenEmpty: 'say',
  }),
  'home/labels-to-print': () =>
    import('@marketplace/shipping-desk/home/widget-labels-to-print').then(
      (m) => m.LabelsToPrintWidget,
    ),
  'carriers/best-carrier': () =>
    import('@marketplace/shipping-desk/carriers/widget-best-carrier').then(
      (m) => m.BestCarrierWidget,
    ),
  'carriers/contract-end': () =>
    import('@marketplace/shipping-desk/carriers/widget-contract-end').then(
      (m) => m.ContractEndWidget,
    ),
  'carriers/service-outages': () =>
    import('@marketplace/shipping-desk/carriers/widget-service-outages').then(
      (m) => m.ServiceOutagesWidget,
    ),
  'rate-cards/cheapest-lane': preset('records/explorer/record-list', {
    kind: 'rate-card',
    title: 'Cheapest lanes',
    empty: 'No rates yet',
    as: 'table',
    sort: 'base',
    filters: [{ name: 'status', value: 'active' }],
    link: 'shipping-desk/rate-cards/rate-card',
    whenEmpty: 'say',
  }),
  'rate-cards/rate-increase': () =>
    import('@marketplace/shipping-desk/rate-cards/widget-rate-increase').then(
      (m) => m.RateIncreaseWidget,
    ),
  'rate-cards/surcharges': preset('records/explorer/record-breakdown', {
    kind: 'rate-card',
    title: 'Surcharges by zone',
    empty: 'No surcharges',
    by: 'zone',
    sum: 'perKilo',
    partLabel: 'Zone',
    valueLabel: 'Per kilo',
    whenEmpty: 'say',
  }),
  'checkout-options/chosen-option': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-chosen-option'
    ).then((m) => m.ChosenOptionWidget),
  'checkout-options/promise-hit-rate': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-promise-hit-rate'
    ).then((m) => m.PromiseHitRateWidget),
  'checkout-options/free-shipping-gap': () =>
    import(
      '@marketplace/shipping-desk/checkout-options/widget-free-shipping-gap'
    ).then((m) => m.FreeShippingGapWidget),
  'zones/uncovered-regions': preset('records/explorer/record-list', {
    kind: 'delivery-area',
    title: 'Uncovered regions',
    empty: 'Every region is covered',
    as: 'table',
    sort: 'leadDays',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'shipping-desk/zones/shipping-zone',
    whenEmpty: 'say',
  }),
  'zones/zone-demand': () =>
    import('@marketplace/shipping-desk/zones/widget-zone-demand').then(
      (m) => m.ZoneDemandWidget,
    ),
  'zones/island-surcharges': preset('records/explorer/record-list', {
    kind: 'rate-card',
    title: 'Abroad and island rates',
    empty: 'No surcharges',
    as: 'grid',
    sort: '-base',
    filters: [{ name: 'status', value: 'active' }],
    whenEmpty: 'say',
  }),
  'packaging/void-space': () =>
    import('@marketplace/shipping-desk/packaging/widget-void-space').then(
      (m) => m.VoidSpaceWidget,
    ),
  'packaging/box-stock': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Box stock',
    empty: 'No boxes listed',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'approved' }],
    link: 'shipping-desk/packaging/package-type',
    whenEmpty: 'say',
  }),
  'packaging/dimension-gaps': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Missing dimensions',
    empty: 'Every item is measured',
    as: 'rows',
    sort: 'completeness',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'shipping-desk/packaging/package-type',
    whenEmpty: 'say',
  }),
  'tracking/stuck-parcels': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'Stuck parcels',
    empty: 'Nothing is stuck',
    as: 'table',
    sort: 'sentAt',
    filters: [{ name: 'status', value: 'delayed' }],
    link: 'shipping-desk/tracking/tracking-timeline',
    whenEmpty: 'say',
  }),
  'tracking/message-opens': () =>
    import('@marketplace/shipping-desk/tracking/widget-message-opens').then(
      (m) => m.MessageOpensWidget,
    ),
  'tracking/exception-feed': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Exception feed',
    empty: 'No exceptions',
    as: 'grid',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'unread' }],
    whenEmpty: 'say',
  }),
  'carrier-claims/claim-deadline': () =>
    import(
      '@marketplace/shipping-desk/carrier-claims/widget-claim-deadline'
    ).then((m) => m.ClaimDeadlineWidget),
  'carrier-claims/recovered-money': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'claim',
      title: 'Money claimed',
      empty: 'No claims yet',
      by: 'reason',
      sum: 'amount',
      partLabel: 'Reason',
      valueLabel: 'Amount',
      whenEmpty: 'say',
    },
  ),
  'carrier-claims/open-claims': preset('records/explorer/record-list', {
    kind: 'claim',
    title: 'Open claims',
    empty: 'No claims are open',
    as: 'rows',
    sort: 'openedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'shipping-desk/carrier-claims/carrier-claim',
    whenEmpty: 'say',
  }),
  'freight/awaiting-quotes': preset('records/explorer/record-list', {
    kind: 'quote',
    title: 'Awaiting quotes',
    empty: 'Every load has a price',
    as: 'rows',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'requested' }],
    whenEmpty: 'say',
  }),
  'freight/next-loading': () =>
    import('@marketplace/shipping-desk/freight/widget-next-loading').then(
      (m) => m.NextLoadingWidget,
    ),
  'freight/lane-cost': preset('records/explorer/record-breakdown', {
    kind: 'quote',
    title: 'Cost by provider',
    empty: 'No offers yet',
    by: 'provider',
    sum: 'total',
    partLabel: 'Provider',
    valueLabel: 'Price',
    whenEmpty: 'say',
  }),
  'freight-audit/overcharges-found': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Overcharges',
    empty: 'No overcharges found',
    as: 'table',
    sort: '-total',
    filters: [{ name: 'status', value: 'overdue' }],
    link: 'shipping-desk/freight-audit/carrier-invoice-check',
    whenEmpty: 'say',
  }),
  'freight-audit/credits-pending': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Credits pending',
    empty: 'No credit is pending',
    as: 'rows',
    sort: 'dueAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'shipping-desk/freight-audit/carrier-invoice-check',
    whenEmpty: 'say',
  }),
  'freight-audit/audit-coverage': () =>
    import(
      '@marketplace/shipping-desk/freight-audit/widget-audit-coverage'
    ).then((m) => m.AuditCoverageWidget),
  'pickups/next-pickup': () =>
    import('@marketplace/shipping-desk/pickups/widget-next-pickup').then(
      (m) => m.NextPickupWidget,
    ),
  'pickups/parcels-staged': () =>
    import('@marketplace/shipping-desk/pickups/widget-parcels-staged').then(
      (m) => m.ParcelsStagedWidget,
    ),
  'pickups/missed-today': preset('records/explorer/record-list', {
    kind: 'task',
    title: 'Missed pickups',
    empty: 'No pickup was missed',
    as: 'rows',
    sort: '-dueAt',
    filters: [{ name: 'status', value: 'cancelled' }],
    whenEmpty: 'say',
  }),
  'customs-papers/held-at-border': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Held at the border',
    empty: 'Nothing is held',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'review' }],
    link: 'shipping-desk/customs-papers/customs-declaration',
    whenEmpty: 'say',
  }),
  'customs-papers/missing-codes': () =>
    import(
      '@marketplace/shipping-desk/customs-papers/widget-missing-codes'
    ).then((m) => m.MissingCodesWidget),
  'customs-papers/duty-estimate': preset('records/explorer/record-breakdown', {
    kind: 'document',
    title: 'Estimated duty',
    empty: 'No estimates yet',
    by: 'kind',
    sum: 'amount',
    partLabel: 'Paper',
    valueLabel: 'Amount',
    whenEmpty: 'say',
  }),
};
