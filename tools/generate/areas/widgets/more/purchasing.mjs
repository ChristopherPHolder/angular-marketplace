/** What the widgets of purchasing show: what is ordered, what is late, and from whom. */
import { collection } from '../../families/collection.mjs';
import { ranking } from '../../families/numbers.mjs';
import { spotlight } from '../../families/telling.mjs';
import { each, only } from '../own/company.mjs';

export default {
  'today/open-purchase-orders': only(
    { status: 'ordered' },
    {
      entity: 'purchase-order',
      doc: 'Orders to suppliers that have not arrived.',
      title: 'Open purchase orders',
      empty: 'Nothing is on order',
      sort: '-createdAt',
      as: 'table',
    },
  ),
  'suppliers/supplier-card': spotlight({
    entity: 'supplier',
    doc: 'A supplier to work with, and what there is to know.',
    title: 'Supplier in focus',
    filters: "status: 'approved'",
    with: "status: 'approved'",
    sort: 'name',
    empty: 'No supplier is approved yet',
    path: 'purchasing/suppliers',
    linkLabel: 'All suppliers',
  }),
  'supplier-prices/price-changes': collection({
    entity: 'supplier-price',
    doc: 'What suppliers ask, for the things that are bought.',
    title: 'Supplier prices',
    empty: 'No prices were written down',
    as: 'compact rows',
  }),
  'purchase-orders/late-deliveries': only(
    { status: 'ordered' },
    {
      entity: 'purchase-order',
      doc: 'Orders that should be here by now.',
      title: 'Late deliveries',
      empty: 'Nothing is late',
      sort: 'expectedAt',
      where: '({ expectedAt }) => expectedAt < new Date().toISOString()',
      as: 'rows',
    },
  ),
  'reordering/reorder-suggestions': collection({
    entity: 'stock-item',
    doc: 'What is low enough to order again.',
    title: 'Worth reordering',
    empty: 'Nothing is in stock yet',
    sort: 'quantity',
    where:
      '({ quantity, onOrder, reorderAt }) => quantity + onOrder <= reorderAt',
    as: 'detailed rows',
  }),
  'approvals/purchases-to-approve': only(
    { status: 'waiting' },
    {
      entity: 'purchase-order',
      doc: 'Orders that need somebody to say yes.',
      title: 'Purchases to approve',
      empty: 'Nothing waits for you',
      sort: '-createdAt',
      as: 'detailed rows',
    },
  ),
  'supplier-bills/bills-to-check': only(
    { kind: 'purchase', status: 'open' },
    {
      entity: 'invoice',
      doc: 'Bills of suppliers that nobody has checked.',
      title: 'Bills to check',
      empty: 'Every bill is checked',
      sort: 'dueAt',
      as: 'list',
    },
  ),
  'agreements/agreements-that-end-soon': only(
    { kind: 'contract', status: 'final' },
    {
      entity: 'document',
      doc: 'Agreements to renew or end, the next first.',
      title: 'Agreements that end soon',
      empty: 'No agreement is about to end',
      sort: 'endsAt',
      as: 'rows',
    },
  ),
  'supplier-quality/supplier-score': ranking(
    each({
      entity: 'supplier',
      name: 'name',
      number: 'onTime',
      examples: [
        ['Alderway Wholesale', 98],
        ['Brightwater Parts', 91],
        ['Cinderford Textiles', 77],
      ],
      doc: 'Who delivers on time most often.',
      title: 'On time, by supplier',
      what: 'Supplier',
      measure: 'On time in percent',
      empty: 'No supplier has delivered yet',
    }),
  ),
};
