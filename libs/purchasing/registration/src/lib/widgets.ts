// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'today/open-purchase-orders': () =>
    import('@marketplace/purchasing/today/widget-open-purchase-orders').then(
      (m) => m.OpenPurchaseOrdersWidget,
    ),
  'suppliers/supplier-card': () =>
    import('@marketplace/purchasing/suppliers/widget-supplier-card').then(
      (m) => m.SupplierCardWidget,
    ),
  'supplier-prices/price-changes': () =>
    import('@marketplace/purchasing/supplier-prices/widget-price-changes').then(
      (m) => m.PriceChangesWidget,
    ),
  'purchase-orders/late-deliveries': () =>
    import(
      '@marketplace/purchasing/purchase-orders/widget-late-deliveries'
    ).then((m) => m.LateDeliveriesWidget),
  'reordering/reorder-suggestions': () =>
    import(
      '@marketplace/purchasing/reordering/widget-reorder-suggestions'
    ).then((m) => m.ReorderSuggestionsWidget),
  'approvals/purchases-to-approve': () =>
    import(
      '@marketplace/purchasing/approvals/widget-purchases-to-approve'
    ).then((m) => m.PurchasesToApproveWidget),
  'supplier-bills/bills-to-check': preset('records/explorer/record-list', {
    kind: 'invoice',
    title: 'Bills to check',
    empty: 'Every bill is checked',
    as: 'rows',
    sort: 'dueAt',
    filters: [
      { name: 'kind', value: 'purchase' },
      { name: 'status', value: 'open' },
    ],
    whenEmpty: 'say',
  }),
  'agreements/agreements-that-end-soon': preset(
    'records/explorer/record-list',
    {
      kind: 'document',
      title: 'Agreements that end soon',
      empty: 'No agreement is about to end',
      as: 'rows',
      sort: 'endsAt',
      filters: [
        { name: 'kind', value: 'contract' },
        { name: 'status', value: 'final' },
      ],
      link: 'purchasing/agreements/supply-agreement',
      whenEmpty: 'say',
    },
  ),
  'supplier-quality/supplier-score': () =>
    import(
      '@marketplace/purchasing/supplier-quality/widget-supplier-score'
    ).then((m) => m.SupplierScoreWidget),
};
