// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/papers-to-sign': () =>
    import('@marketplace/documents/home/widget-papers-to-sign').then(
      (m) => m.PapersToSignWidget,
    ),
  'contracts/contracts-that-end-soon': () =>
    import(
      '@marketplace/documents/contracts/widget-contracts-that-end-soon'
    ).then((m) => m.ContractsThatEndSoonWidget),
  'signing/waiting-for-signature': () =>
    import('@marketplace/documents/signing/widget-waiting-for-signature').then(
      (m) => m.WaitingForSignatureWidget,
    ),
};
