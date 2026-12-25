import { pagesOf } from '@marketplace/core/kinds/feature';

/** Handing over something large in person. */
export const routes = pagesOf(
  { domain: 'orders/handover', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'handover-checklist',
      title: 'Handover checklist',
      load: async () =>
        (
          await import(
            '@marketplace/orders/handover/feature-handover-checklist'
          )
        ).HandoverChecklistPage,
    },
    {
      page: 'own',
      name: 'transfer-of-ownership',
      title: 'Transfer of ownership',
      load: async () =>
        (
          await import(
            '@marketplace/orders/handover/feature-transfer-of-ownership'
          )
        ).TransferOfOwnershipPage,
    },
  ],
);
