import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CallsStore } from '@marketplace/customers/calls/data-access';

/** Phoning customers. */
export const routes = pagesOf(
  { domain: 'customers/calls', access: 'permission', store: CallsStore },
  [
    {
      page: 'own-list',
      name: 'call-list',
      title: 'Call list',
      intro: 'Who to phone, and what about.',
      columns: [
        { name: 'customer', label: 'Customer', type: 'text' },
        { name: 'phone', label: 'Phone', type: 'text' },
        { name: 'why', label: 'Why', type: 'text' },
        { name: 'bestTime', label: 'Best time', type: 'text' },
        { name: 'done', label: 'Done', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'log-a-call',
      title: 'Log a call',
      intro: 'Write it down while you still remember.',
      submit: 'Save the call',
      done: 'Saved to their history.',
      about: 'user',
      steps: [
        {
          name: 'Call',
          schema: {
            fields: [
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              {
                name: 'didGo',
                label: 'How did it go?',
                type: 'choice',
                required: true,
                options: toOptions(['Reached', 'No answer', 'Call back later']),
              },
            ],
          },
        },
        {
          name: 'Notes',
          schema: {
            fields: [
              { name: 'wasSaid', label: 'What was said', type: 'long-text' },
              {
                name: 'planFollowUp',
                label: 'Plan a follow-up',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
