import { pagesOf } from '@marketplace/core/kinds/feature';
import { SettlementStore } from '@marketplace/saleroom/settlement/data-access';
import { LOT_VIEWS } from '@marketplace/entities/lot/ui';

/** After the hammer. */
export const routes = pagesOf(
  {
    domain: 'saleroom/settlement',
    access: 'permission',
    store: SettlementStore,
    views: LOT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'sale-results',
      title: 'Sale results',
      intro: 'What sold, for how much, and what still has to be paid.',
      notes: [
        {
          heading: 'Paying out',
          text: 'Consignors get their money after the buyer has paid.',
        },
      ],
    },
    {
      page: 'change',
      name: 'settle-a-lot',
      title: 'Settle a lot',
      intro: 'Put down what it brought.',
      submit: 'Save the result',
      done: 'The lot is settled.',
    },
  ],
);
