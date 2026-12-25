import { toOptions } from '@marketplace/core/forms/util';
import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Labels that bring parcels home. */
export const routes = pagesOf(
  {
    domain: 'returns-center/labels',
    access: 'permission',
    store: LabelsStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'return-labels',
      title: 'Return labels',
      intro: 'Labels issued and whether they were used.',
      always: { direction: 'return' },
    },
    {
      page: 'detail',
      name: 'return-label',
      title: 'Return label',
    },
    {
      page: 'ask',
      name: 'issue-a-return-label',
      title: 'Issue a return label',
      intro: 'A label by mail for somebody without a printer.',
      submit: 'Issue it',
      done: 'The label is sent to the buyer.',
      steps: [
        {
          name: 'Label',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'buyerEMail',
                label: 'Buyer e-mail',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Parcel',
          schema: {
            fields: [
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                required: true,
                min: 0,
                max: 40,
              },
              {
                name: 'carrier',
                label: 'Carrier',
                type: 'choice',
                options: toOptions([
                  'Cheapest',
                  'Nearest drop-off',
                  'Courier pickup',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'label-cost',
      title: 'Label cost',
      intro: 'What return postage costs, by carrier and weight.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'settings',
      name: 'set-label-rules',
      title: 'Set label rules',
      intro: 'Decide when the label is free.',
      submit: 'Save',
      done: 'New labels follow these rules.',
      steps: [
        {
          name: 'Free',
          schema: {
            fields: [
              {
                name: 'freeAboveOrder',
                label: 'Free above order value',
                type: 'number',
                min: 0,
                max: 10000,
              },
              {
                name: 'freeDamagedGoods',
                label: 'Free for damaged goods',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Carrier',
          schema: {
            fields: [
              {
                name: 'preferredCarrier',
                label: 'Preferred carrier',
                type: 'text',
                required: true,
              },
              {
                name: 'labelValidDays',
                label: 'Label valid for days',
                type: 'number',
                required: true,
                min: 7,
                max: 90,
              },
            ],
          },
        },
      ],
    },
  ],
);
