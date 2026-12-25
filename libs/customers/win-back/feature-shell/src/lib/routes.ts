import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { WinBackStore } from '@marketplace/customers/win-back/data-access';

/** Customers who stopped coming. */
export const routes = pagesOf(
  { domain: 'customers/win-back', access: 'permission', store: WinBackStore },
  [
    {
      page: 'own-list',
      name: 'customers-at-risk',
      title: 'Customers at risk',
      intro: 'Once regulars, quiet for a while.',
      columns: [
        { name: 'customer', label: 'Customer', type: 'text' },
        { name: 'lastOrder', label: 'Last order', type: 'date' },
        { name: 'orders', label: 'Orders', type: 'number' },
        { name: 'value', label: 'Value', type: 'number' },
        { name: 'contacted', label: 'Contacted', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'win-a-customer-back',
      title: 'Win a customer back',
      intro: 'Say something true and personal, not a mass offer.',
      submit: 'Send it',
      done: 'Sent. We tell you if they come back.',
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
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'offer',
                label: 'What do you offer?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'A voucher',
                  'Free delivery',
                  'Just hello',
                ]),
              },
              {
                name: 'message',
                label: 'Your message',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
