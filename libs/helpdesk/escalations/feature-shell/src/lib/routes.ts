import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EscalationsStore } from '@marketplace/helpdesk/escalations/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Tickets that need more than the desk can give. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/escalations',
    access: 'permission',
    store: EscalationsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'escalations',
      title: 'Escalations',
      intro: 'Tickets passed up, with their owners.',
    },
    {
      page: 'detail',
      name: 'escalation',
      title: 'Escalation',
    },
    {
      page: 'ask',
      name: 'escalate-a-ticket',
      title: 'Escalate a ticket',
      intro: 'Hand a ticket to somebody with more say.',
      submit: 'Escalate',
      done: 'It is passed on. The owner is told.',
      about: 'case',
      steps: [
        {
          name: 'Escalation',
          schema: {
            fields: [
              {
                name: 'ticketEscalate',
                label: 'Ticket to escalate',
                type: 'text',
                required: true,
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Legal',
                  'Money',
                  'Repeated contact',
                  'Angry customer',
                  'Technical',
                ]),
              },
              { name: 'tried', label: 'What you tried', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'escalation-causes',
      title: 'Escalation causes',
      intro: 'Why tickets climb, and how often.',
      notes: [
        {
          heading: 'Fix the source',
          text: 'The same cause three weeks in a row belongs to the team that makes it.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-an-owner',
      title: 'Assign an owner',
      intro: 'Every raised ticket needs one name.',
      submit: 'Assign',
      done: 'The escalation has an owner.',
      about: 'case',
      steps: [
        {
          name: 'Owner',
          schema: {
            fields: [
              {
                name: 'escalatedTicketNumber',
                label: 'Escalated ticket number',
                type: 'text',
                required: true,
              },
              {
                name: 'personResponsible',
                label: 'Person responsible',
                type: 'text',
                required: true,
              },
              {
                name: 'updateCustomerBy',
                label: 'Update the customer by',
                type: 'date',
              },
            ],
          },
        },
      ],
    },
  ],
);
