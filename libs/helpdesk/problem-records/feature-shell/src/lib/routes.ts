import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProblemRecordsStore } from '@marketplace/helpdesk/problem-records/data-access';
import { INCIDENT_VIEWS } from '@marketplace/entities/incident/ui';

/** One fault behind many tickets. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/problem-records',
    access: 'permission',
    store: ProblemRecordsStore,
    views: INCIDENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'known-problems',
      title: 'Known problems',
      intro: 'Faults under watch, and their workarounds.',
    },
    {
      page: 'detail',
      name: 'known-problem',
      title: 'Known problem',
    },
    {
      page: 'create',
      name: 'record-a-known-problem',
      title: 'Record a known problem',
      intro: 'Write it down once, so every agent answers the same.',
      submit: 'Record the problem',
      done: 'The problem is on record.',
    },
    {
      page: 'overview',
      name: 'problem-impact',
      title: 'Problem impact',
      intro: 'How many customers each fault touches.',
      notes: [
        {
          heading: 'Workaround first',
          text: 'Customers rarely need the cause. They need a way to carry on today.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'link-tickets-to-a-problem',
      title: 'Link tickets to a problem',
      intro: 'Tie tickets to their fault, and answer them together.',
      submit: 'Link them',
      done: 'The tickets are linked.',
      about: 'case',
      steps: [
        {
          name: 'Link',
          schema: {
            fields: [
              {
                name: 'problemTitle',
                label: 'Problem title',
                type: 'text',
                required: true,
              },
              {
                name: 'numbersTickets',
                label: 'Numbers of the tickets',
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
