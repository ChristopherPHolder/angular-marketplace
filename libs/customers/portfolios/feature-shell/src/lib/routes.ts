import { pagesOf } from '@marketplace/core/kinds/feature';
import { PortfoliosStore } from '@marketplace/customers/portfolios/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** Who looks after whom. */
export const routes = pagesOf(
  {
    domain: 'customers/portfolios',
    access: 'permission',
    store: PortfoliosStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-customers',
      title: 'My customers',
      intro: 'Customers in your care, with the latest contact.',
    },
    {
      page: 'ask',
      name: 'hand-over-customers',
      title: 'Hand over customers',
      intro: 'Add what your colleague should know.',
      submit: 'Hand them over',
      done: 'Handed over. Your colleague has been told.',
      about: 'user',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'text', required: true },
              { name: 'to', label: 'To', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'whichCustomers',
                label: 'Which customers?',
                type: 'long-text',
                required: true,
              },
              { name: 'fromWhen', label: 'From when', type: 'date' },
              { name: 'know', label: 'What to know', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
