import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import { ROLE_VIEWS } from '@marketplace/entities/role/ui';

/** Who takes which kind of question. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/queues',
    access: 'permission',
    store: QueuesStore,
    views: ROLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'support-queues',
      title: 'Support queues',
      intro: 'The queues, and how much waits in each.',
    },
    {
      page: 'detail',
      name: 'support-queue',
      title: 'Support queue',
    },
    {
      page: 'ask',
      name: 'create-a-queue',
      title: 'Create a queue',
      intro: 'Give a topic its own line and its own people.',
      submit: 'Create the queue',
      done: 'The queue is ready.',
      about: 'case',
      steps: [
        {
          name: 'Queue',
          schema: {
            fields: [
              {
                name: 'queueName',
                label: 'Queue name',
                type: 'text',
                required: true,
              },
              {
                name: 'topic',
                label: 'Topic',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Account',
                  'Order',
                  'Payment',
                  'Listing',
                  'Other',
                ]),
              },
              {
                name: 'longestWaitHours',
                label: 'Longest wait in hours',
                type: 'number',
                min: 1,
                max: 168,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'queue-balance',
      title: 'Queue balance',
      intro: 'Where work piles up and where hands are free.',
      notes: [
        {
          heading: 'Move people, not tickets',
          text: 'Lending an agent for an afternoon is faster than passing tickets on.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'route-by-skill',
      title: 'Route by skill',
      intro: 'Send each ticket to somebody who knows the subject.',
      submit: 'Save the routing',
      done: 'The routing is saved.',
      steps: [
        {
          name: 'Routing',
          schema: {
            fields: [
              {
                name: 'matchLanguageCustomer',
                label: 'Match the language of the customer',
                type: 'yes-no',
              },
              {
                name: 'ticketsPerAgent',
                label: 'Tickets per agent at once',
                type: 'number',
                min: 1,
                max: 50,
              },
              {
                name: 'ifNobodyFits',
                label: 'If nobody fits',
                type: 'choice',
                options: toOptions(['Wait', 'Give to anyone', 'Tell the lead']),
              },
            ],
          },
        },
      ],
    },
  ],
);
