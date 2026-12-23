// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/papers-to-sign': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Papers to sign',
    empty: 'Nothing waits for your signature',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'review' }],
    whenEmpty: 'say',
  }),
  'contracts/contracts-that-end-soon': () =>
    import(
      '@marketplace/documents/contracts/widget-contracts-that-end-soon'
    ).then((m) => m.ContractsThatEndSoonWidget),
  'signing/waiting-for-signature': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Waiting for signature',
    empty: 'Everything is signed',
    as: 'table',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'review' }],
    link: 'documents/signing/signing-status',
    whenEmpty: 'say',
  }),
};
