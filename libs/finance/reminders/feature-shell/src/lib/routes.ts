import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RemindersStore } from '@marketplace/finance/reminders/data-access';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';

/** Asking kindly for money that is late. */
export const routes = pagesOf(
  {
    domain: 'finance/reminders',
    access: 'permission',
    store: RemindersStore,
    views: INVOICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payment-reminders',
      title: 'Payment reminders',
      intro: 'Invoices past their date, ready for a reminder.',
      always: { status: 'overdue' },
    },
    {
      page: 'ask',
      name: 'send-reminders',
      title: 'Send reminders',
      intro: 'Choose how friendly to be. Nobody gets two in one week.',
      submit: 'Send the reminders',
      done: 'They are on their way.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'lateLeastDays',
                label: 'Late for at least (days)',
                type: 'number',
                required: true,
                min: 1,
                max: 180,
              },
              {
                name: 'smallestAmount',
                label: 'Smallest amount',
                type: 'number',
                min: 0,
                max: 100000,
              },
            ],
          },
        },
        {
          name: 'How',
          schema: {
            fields: [
              {
                name: 'tone',
                label: 'Tone',
                type: 'choice',
                required: true,
                options: toOptions(['Friendly', 'Firm', 'Last notice']),
              },
              { name: 'addLateFees', label: 'Add late fees', type: 'yes-no' },
              {
                name: 'sentenceOwn',
                label: 'A sentence of your own',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
