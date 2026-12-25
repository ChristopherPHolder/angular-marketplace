import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/helpdesk/home/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Every question customers ask, until it is answered. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/home',
    access: 'permission',
    store: HomeStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ticket-queue',
      title: 'Ticket queue',
      intro: 'Tickets that wait for an answer, most urgent first.',
    },
    {
      page: 'detail',
      name: 'ticket-file',
      title: 'Ticket file',
    },
    {
      page: 'create',
      name: 'log-a-ticket',
      title: 'Log a ticket',
      intro: 'Write down a request that came by phone or in person.',
      submit: 'Log the ticket',
      done: 'The ticket is in the queue.',
    },
    {
      page: 'overview',
      name: 'desk-today',
      title: 'Desk today',
      intro: 'How the desk stands this morning.',
      notes: [
        {
          heading: 'First things first',
          text: 'Answer what is close to breaking its promise, then what is oldest.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'change-tickets-in-bulk',
      title: 'Change tickets in bulk',
      intro: 'Move many tickets at once after an outage or a campaign.',
      submit: 'Apply to all',
      done: 'The tickets are changed.',
      about: 'case',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'ticketNumbers',
                label: 'Ticket numbers',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'newState',
                label: 'New state',
                type: 'choice',
                required: true,
                options: toOptions(['Open', 'Waiting', 'Solved']),
              },
              {
                name: 'noteHistory',
                label: 'Note for the history',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
