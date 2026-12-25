import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GoodwillStore } from '@marketplace/customers/goodwill/data-access';

/** Making up for what went wrong. */
export const routes = pagesOf(
  { domain: 'customers/goodwill', access: 'permission', store: GoodwillStore },
  [
    {
      page: 'own-list',
      name: 'goodwill',
      title: 'Goodwill',
      intro: 'What was given, and why it was worth it.',
      columns: [
        { name: 'customer', label: 'Customer', type: 'text' },
        { name: 'what', label: 'What', type: 'text' },
        { name: 'value', label: 'Value', type: 'number' },
        { name: 'given', label: 'Given', type: 'date' },
        { name: 'by', label: 'By', type: 'text' },
      ],
    },
    {
      page: 'ask',
      name: 'offer-goodwill',
      title: 'Offer goodwill',
      intro: 'Say sorry first. The voucher comes second.',
      submit: 'Offer it',
      done: 'Offered. They get a message now.',
      about: 'user',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'wentWrong',
                label: 'What went wrong?',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Gift',
          schema: {
            fields: [
              {
                name: 'give',
                label: 'What do you give?',
                type: 'choice',
                required: true,
                options: toOptions(['Voucher', 'Free delivery', 'Money back']),
              },
              {
                name: 'value',
                label: 'Value',
                type: 'number',
                required: true,
                min: 1,
                max: 500,
              },
            ],
          },
        },
      ],
    },
  ],
);
