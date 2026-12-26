import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { OffsetsStore } from '@marketplace/sustainability/offsets/data-access';
import { PAYMENT_VIEWS } from '@marketplace/entities/payment/ui';

/** Paying for reductions elsewhere, after our own. */
export const routes = pagesOf(
  {
    domain: 'sustainability/offsets',
    access: 'permission',
    store: OffsetsStore,
    views: PAYMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'offset-purchases',
      title: 'Offset purchases',
      intro: 'Offsets bought.',
    },
    {
      page: 'detail',
      name: 'offset-purchase',
      title: 'Offset purchase',
    },
    {
      page: 'ask',
      name: 'buy-offsets',
      title: 'Buy offsets',
      intro: 'Buy certificates for what we could not avoid.',
      submit: 'Order offsets',
      done: 'The order is placed.',
      steps: [
        {
          name: 'Purchase',
          schema: {
            fields: [
              {
                name: 'tonnesCo2',
                label: 'Tonnes of CO2',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'kindProject',
                label: 'Kind of project',
                type: 'choice',
                required: true,
                options: toOptions(['Forest', 'Renewables', 'Soil', 'Removal']),
              },
              {
                name: 'highestPricePer',
                label: 'Highest price per tonne',
                type: 'number',
                min: 1,
                max: 1000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'offset-balance',
      title: 'Offset balance',
      intro: 'Bought, retired and still held.',
      notes: [
        {
          heading: 'Cut first',
          text: 'An offset does not undo a habit. Reduce, then balance the rest.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'retire-offsets',
      title: 'Retire offsets',
      intro: 'Count certificates against a year, once and for good.',
      submit: 'Retire them',
      done: 'They are retired and cannot be used again.',
      steps: [
        {
          name: 'Retirement',
          schema: {
            fields: [
              {
                name: 'certificateSerial',
                label: 'Certificate serial',
                type: 'text',
                required: true,
              },
              {
                name: 'tonnesRetired',
                label: 'Tonnes retired',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              {
                name: 'againstWhichYear',
                label: 'Against which year',
                type: 'number',
                required: true,
                min: 2000,
                max: 2100,
              },
            ],
          },
        },
      ],
    },
  ],
);
