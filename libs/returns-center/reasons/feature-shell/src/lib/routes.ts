import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Why people send things back. */
export const routes = pagesOf(
  {
    domain: 'returns-center/reasons',
    access: 'permission',
    store: ReasonsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'return-reasons',
      title: 'Return reasons',
      intro: 'The choices a buyer picks from, and how often.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'detail',
      name: 'return-reason',
      title: 'Return reason',
    },
    {
      page: 'ask',
      name: 'add-a-return-reason',
      title: 'Add a return reason',
      intro: 'A good list of reasons tells what to fix.',
      submit: 'Add it',
      done: 'Buyers can choose it from now.',
      steps: [
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'wordingShownBuyers',
                label: 'Wording shown to buyers',
                type: 'text',
                required: true,
              },
              {
                name: 'group',
                label: 'Group',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Product',
                  'Delivery',
                  'Buyer’s choice',
                  'Seller’s mistake',
                ]),
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              { name: 'photoNeeded', label: 'Photo needed', type: 'yes-no' },
              {
                name: 'buyerPaysPostage',
                label: 'Buyer pays postage',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'reason-trends',
      title: 'Reason trends',
      intro: 'Which reasons grow, and on which goods.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'ask',
      name: 'merge-reasons',
      title: 'Merge reasons',
      intro: 'Two names for the same complaint confuse the figures.',
      submit: 'Merge them',
      done: 'Past returns count under the kept reason.',
      steps: [
        {
          name: 'Merge',
          schema: {
            fields: [
              {
                name: 'reasonKeep',
                label: 'Reason to keep',
                type: 'text',
                required: true,
              },
              {
                name: 'reasonRemove',
                label: 'Reason to remove',
                type: 'text',
                required: true,
              },
              {
                name: 'keepOldWording',
                label: 'Keep the old wording as a note',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
