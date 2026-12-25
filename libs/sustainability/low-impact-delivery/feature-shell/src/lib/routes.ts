import { pagesOf } from '@marketplace/core/kinds/feature';
import { LowImpactDeliveryStore } from '@marketplace/sustainability/low-impact-delivery/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Delivery choices that are easier on the air. */
export const routes = pagesOf(
  {
    domain: 'sustainability/low-impact-delivery',
    access: 'permission',
    store: LowImpactDeliveryStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'green-delivery-options',
      title: 'Green delivery options',
      intro: 'Options and the rules behind them.',
    },
    {
      page: 'detail',
      name: 'green-delivery-option',
      title: 'Green delivery option',
    },
    {
      page: 'create',
      name: 'add-a-green-option',
      title: 'Add a green option',
      intro: 'Offer a slower or cleaner way to deliver.',
      submit: 'Add it',
      done: 'The option is offered from now on.',
    },
    {
      page: 'overview',
      name: 'green-option-uptake',
      title: 'Green option uptake',
      intro: 'How often buyers choose it.',
      notes: [
        {
          heading: 'Default wins',
          text: 'People keep what is preselected. Choose it with care.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'reward-slower-delivery',
      title: 'Reward slower delivery',
      intro: 'Thank buyers who can wait.',
      submit: 'Save the reward',
      done: 'The reward is saved.',
      steps: [
        {
          name: 'Reward',
          schema: {
            fields: [
              {
                name: 'daysPatience',
                label: 'Days of patience',
                type: 'number',
                min: 1,
                max: 14,
              },
              {
                name: 'voucherValue',
                label: 'Voucher value',
                type: 'number',
                min: 0,
                max: 50,
              },
              {
                name: 'showSavingsCheckout',
                label: 'Show the savings at checkout',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
