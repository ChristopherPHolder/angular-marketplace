// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/waiting-for-me': preset('records/explorer/record-list', {
    kind: 'requisition',
    title: 'Waiting for you',
    empty: 'Nothing waits for you',
    as: 'rows',
    sort: 'neededBy',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'procurement/home/buying-task',
    whenEmpty: 'say',
  }),
  'home/my-open-purchases': preset('records/explorer/record-list', {
    kind: 'order',
    title: 'My open purchases',
    empty: 'You have no open purchase',
    as: 'rows',
    count: 5,
    sort: '-placedAt',
    filters: [{ name: 'status', value: 'shipped' }],
    mine: 'buyerId',
    whenEmpty: 'say',
  }),
  'home/buying-shortcuts': () =>
    import('@marketplace/procurement/home/widget-buying-shortcuts').then(
      (m) => m.BuyingShortcutsWidget,
    ),
  'guided-buying/preferred-choice': preset('records/explorer/record-list', {
    kind: 'catalog',
    title: 'Preferred catalogs',
    empty: 'No catalog is published yet',
    as: 'grid',
    count: 4,
    sort: 'name',
    filters: [{ name: 'status', value: 'published' }],
    link: 'procurement/guided-buying/buying-guide',
    whenEmpty: 'say',
  }),
  'guided-buying/off-contract-warning': () =>
    import(
      '@marketplace/procurement/guided-buying/widget-off-contract-warning'
    ).then((m) => m.OffContractWarningWidget),
  'guided-buying/guide-finder': () =>
    import('@marketplace/procurement/guided-buying/widget-guide-finder').then(
      (m) => m.GuideFinderWidget,
    ),
  'punchout/failed-transfers': preset('records/explorer/record-list', {
    kind: 'source-connection',
    title: 'Failed transfers',
    empty: 'Every connection works',
    as: 'table',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'failing' }],
    link: 'procurement/punchout/punchout-session',
    whenEmpty: 'say',
  }),
  'punchout/connected-buyers': preset('records/explorer/record-breakdown', {
    kind: 'source-connection',
    title: 'Connections by how they run',
    empty: 'No system is connected yet',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Connections',
    whenEmpty: 'say',
  }),
  'punchout/last-session': () =>
    import('@marketplace/procurement/punchout/widget-last-session').then(
      (m) => m.LastSessionWidget,
    ),
  'hosted-catalogs/catalogs-to-renew': preset('records/explorer/record-list', {
    kind: 'catalog',
    title: 'Catalogs to renew',
    empty: 'No catalog is about to run out',
    as: 'rows',
    sort: 'validUntil',
    filters: [{ name: 'status', value: 'published' }],
    link: 'procurement/hosted-catalogs/hosted-catalog',
    whenEmpty: 'say',
  }),
  'hosted-catalogs/price-changes': preset('records/explorer/record-list', {
    kind: 'item',
    title: 'Recently changed items',
    empty: 'Nothing changed lately',
    as: 'table',
    count: 8,
    sort: '-updatedAt',
    filters: [],
    whenEmpty: 'say',
  }),
  'hosted-catalogs/upload-state': preset('records/explorer/record-breakdown', {
    kind: 'catalog',
    title: 'Uploads by state',
    empty: 'No catalog was uploaded',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Catalogs',
    whenEmpty: 'say',
  }),
  'purchase-lists/my-usual-items': () =>
    import(
      '@marketplace/procurement/purchase-lists/widget-my-usual-items'
    ).then((m) => m.MyUsualItemsWidget),
  'purchase-lists/list-total': () =>
    import('@marketplace/procurement/purchase-lists/widget-list-total').then(
      (m) => m.ListTotalWidget,
    ),
  'purchase-lists/unavailable-entries': () =>
    import(
      '@marketplace/procurement/purchase-lists/widget-unavailable-entries'
    ).then((m) => m.UnavailableEntriesWidget),
  'blanket-orders/quantity-left': () =>
    import('@marketplace/procurement/blanket-orders/widget-quantity-left').then(
      (m) => m.QuantityLeftWidget,
    ),
  'blanket-orders/next-call-off': () =>
    import('@marketplace/procurement/blanket-orders/widget-next-call-off').then(
      (m) => m.NextCallOffWidget,
    ),
  'blanket-orders/expiring-blankets': preset('records/explorer/record-list', {
    kind: 'contract',
    title: 'Blanket orders that end soon',
    empty: 'No blanket order is about to end',
    as: 'rows',
    sort: 'endsAt',
    filters: [{ name: 'status', value: 'signed' }],
    whenEmpty: 'say',
  }),
  'goods-receipt/arriving-today': preset('records/explorer/record-list', {
    kind: 'shipment',
    title: 'On its way in',
    empty: 'Nothing is on its way',
    as: 'rows',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'out-for-delivery' }],
    link: 'procurement/goods-receipt/goods-receipt',
    whenEmpty: 'say',
  }),
  'goods-receipt/unconfirmed-receipts': preset('records/explorer/record-list', {
    kind: 'purchase-order',
    title: 'Receipts to confirm',
    empty: 'Every receipt is confirmed',
    as: 'table',
    sort: 'expectedAt',
    filters: [{ name: 'status', value: 'partly-received' }],
    whenEmpty: 'say',
  }),
  'goods-receipt/damaged-goods': () =>
    import('@marketplace/procurement/goods-receipt/widget-damaged-goods').then(
      (m) => m.DamagedGoodsWidget,
    ),
  'invoice-matching/mismatch-count': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'invoice',
      title: 'Bills by state',
      empty: 'There are no bills',
      by: 'status',
      partLabel: 'State',
      valueLabel: 'Bills',
      whenEmpty: 'say',
    },
  ),
  'invoice-matching/discount-deadlines': () =>
    import(
      '@marketplace/procurement/invoice-matching/widget-discount-deadlines'
    ).then((m) => m.DiscountDeadlinesWidget),
  'invoice-matching/blocked-value': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'invoice',
      title: 'Money held up',
      empty: 'No money is held up',
      by: 'status',
      sum: 'total',
      partLabel: 'State',
      valueLabel: 'Value',
      whenEmpty: 'say',
    },
  ),
  'purchase-cards/card-balance': () =>
    import('@marketplace/procurement/purchase-cards/widget-card-balance').then(
      (m) => m.CardBalanceWidget,
    ),
  'purchase-cards/missing-receipts': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Missing receipts',
    empty: 'Every receipt is there',
    as: 'table',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'authorized' }],
    link: 'procurement/purchase-cards/purchase-card',
    whenEmpty: 'say',
  }),
  'purchase-cards/declined-payments': preset('records/explorer/record-list', {
    kind: 'payment',
    title: 'Declined payments',
    empty: 'No card was declined',
    as: 'rows',
    sort: '-createdAt',
    filters: [{ name: 'status', value: 'failed' }],
    link: 'procurement/purchase-cards/purchase-card',
    whenEmpty: 'say',
  }),
  'delivery-points/my-delivery-point': preset('records/explorer/record-list', {
    kind: 'address',
    title: 'My delivery point',
    empty: 'You have no delivery point yet',
    as: 'rows',
    count: 1,
    sort: 'label',
    filters: [],
    mine: 'userId',
    link: 'procurement/delivery-points/delivery-point',
    whenEmpty: 'say',
  }),
  'delivery-points/gate-instructions': () =>
    import(
      '@marketplace/procurement/delivery-points/widget-gate-instructions'
    ).then((m) => m.GateInstructionsWidget),
  'delivery-points/next-arrivals': preset('records/explorer/record-breakdown', {
    kind: 'address',
    title: 'Where the next deliveries go',
    empty: 'No delivery point is set up',
    by: 'city',
    partLabel: 'Town',
    valueLabel: 'Delivery points',
    whenEmpty: 'say',
  }),
  'buyer-intake/request-status': preset('records/explorer/record-list', {
    kind: 'requisition',
    title: 'My requests',
    empty: 'You asked for nothing yet',
    as: 'rows',
    count: 6,
    sort: '-createdAt',
    filters: [],
    mine: 'requesterId',
    link: 'procurement/buyer-intake/intake-request',
    whenEmpty: 'say',
  }),
  'buyer-intake/stuck-requests': preset('records/explorer/record-list', {
    kind: 'requisition',
    title: 'Stuck requests',
    empty: 'No request is stuck',
    as: 'table',
    sort: 'createdAt',
    filters: [{ name: 'status', value: 'waiting' }],
    link: 'procurement/buyer-intake/intake-request',
    whenEmpty: 'say',
  }),
  'buyer-intake/request-types': () =>
    import('@marketplace/procurement/buyer-intake/widget-request-types').then(
      (m) => m.RequestTypesWidget,
    ),
  'savings/savings-this-year': () =>
    import('@marketplace/procurement/savings/widget-savings-this-year').then(
      (m) => m.SavingsThisYearWidget,
    ),
  'savings/target-gap': () =>
    import('@marketplace/procurement/savings/widget-target-gap').then(
      (m) => m.TargetGapWidget,
    ),
  'savings/top-categories': preset('records/explorer/record-breakdown', {
    kind: 'metric',
    title: 'Savings by area',
    empty: 'Nothing was saved yet',
    by: 'label',
    sum: 'value',
    partLabel: 'Area',
    valueLabel: 'Saved',
    whenEmpty: 'say',
  }),
};
