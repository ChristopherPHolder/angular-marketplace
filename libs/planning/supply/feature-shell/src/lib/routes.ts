import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplyStore } from '@marketplace/planning/supply/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** Getting goods in before they are needed. */
export const routes = pagesOf(
  {
    domain: 'planning/supply',
    access: 'permission',
    store: SupplyStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supply-plans',
      title: 'Supply plans',
      intro: 'Orders planned and on the way.',
    },
    {
      page: 'detail',
      name: 'supply-plan',
      title: 'Supply plan',
    },
    {
      page: 'ask',
      name: 'propose-purchases',
      title: 'Propose purchases',
      intro: 'Let the forecast suggest what to buy.',
      submit: 'Make a proposal',
      done: 'The proposal is ready to review.',
      steps: [
        {
          name: 'Proposal',
          schema: {
            fields: [
              {
                name: 'weeksCover',
                label: 'Weeks to cover',
                type: 'number',
                required: true,
                min: 1,
                max: 52,
              },
              {
                name: 'supplierInclude',
                label: 'Supplier to include',
                type: 'text',
              },
              {
                name: 'respectMinimumOrder',
                label: 'Respect minimum order',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'inbound-coverage',
      title: 'Inbound coverage',
      intro: 'Whether what is coming meets what is expected.',
      notes: [
        {
          heading: 'Late is normal',
          text: 'Plan with the real delivery time, not the promised one.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'expedite-supply',
      title: 'Expedite supply',
      intro: 'Push an order that will arrive too late.',
      submit: 'Ask to expedite',
      done: 'The supplier is asked to hurry.',
      steps: [
        {
          name: 'Urgency',
          schema: {
            fields: [
              {
                name: 'purchaseOrderNumber',
                label: 'Purchase order number',
                type: 'text',
                required: true,
              },
              {
                name: 'neededLatest',
                label: 'Needed at the latest',
                type: 'date',
                required: true,
              },
              {
                name: 'payExtraSpeed',
                label: 'Pay extra for speed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
