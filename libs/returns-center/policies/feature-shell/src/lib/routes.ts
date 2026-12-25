import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** What may come back, and for how long. */
export const routes = pagesOf(
  {
    domain: 'returns-center/policies',
    access: 'permission',
    store: PoliciesStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'return-policies',
      title: 'Return policies',
      intro: 'Rules for each category and market.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'detail',
      name: 'return-policy',
      title: 'Return policy',
    },
    {
      page: 'ask',
      name: 'write-a-return-policy',
      title: 'Write a return policy',
      intro: 'Say in plain words what a buyer can expect.',
      submit: 'Save the policy',
      done: 'The draft awaits approval.',
      steps: [
        {
          name: 'Policy',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'daysSendBack',
                label: 'Days to send back',
                type: 'number',
                required: true,
                min: 14,
                max: 365,
              },
              {
                name: 'whoPaysPostage',
                label: 'Who pays the postage',
                type: 'choice',
                required: true,
                options: toOptions(['Buyer', 'Seller', 'Market']),
              },
              {
                name: 'openedGoodsAccepted',
                label: 'Opened goods accepted',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'policy-effect',
      title: 'Policy effect',
      intro: 'How each policy moves return rates and sales.',
      views: CATEGORY_VIEWS,
      all: 'categories',
    },
    {
      page: 'ask',
      name: 'preview-a-policy',
      title: 'Preview a policy',
      intro: 'Read it as a buyer before it counts.',
      submit: 'Show the preview',
      done: 'This is what a buyer would read.',
      steps: [
        {
          name: 'Preview',
          schema: {
            fields: [
              {
                name: 'category',
                label: 'Category',
                type: 'text',
                required: true,
              },
              {
                name: 'country',
                label: 'Country',
                type: 'text',
                required: true,
              },
              { name: 'dayPurchase', label: 'Day of purchase', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
