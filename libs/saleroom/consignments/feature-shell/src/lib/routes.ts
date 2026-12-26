import { pagesOf } from '@marketplace/core/kinds/feature';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import { CONSIGNMENT_VIEWS } from '@marketplace/entities/consignment/ui';

/** Things people bring to be sold. */
export const routes = pagesOf(
  {
    domain: 'saleroom/consignments',
    access: 'permission',
    store: ConsignmentsStore,
    views: CONSIGNMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'consignments',
      title: 'Consignments',
      intro: 'What was offered, and what still waits for an answer.',
    },
    {
      page: 'detail',
      name: 'consignment',
      title: 'Consignment',
    },
    {
      page: 'create',
      name: 'take-in-a-consignment',
      title: 'Take in a consignment',
      intro: 'What it is, what it may bring, and our share.',
      submit: 'Take it in',
      done: 'It is registered. The owner gets an answer soon.',
    },
  ],
);
