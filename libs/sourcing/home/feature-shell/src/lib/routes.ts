import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/sourcing/home/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Events where suppliers compete for business. */
export const routes = pagesOf(
  {
    domain: 'sourcing/home',
    access: 'permission',
    store: HomeStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sourcing-events',
      title: 'Sourcing events',
      intro: 'Every running and planned event, with its closing date.',
    },
    {
      page: 'detail',
      name: 'sourcing-event',
      title: 'Sourcing event',
    },
    {
      page: 'ask',
      name: 'start-a-sourcing-event',
      title: 'Start a sourcing event',
      intro: 'Set up a round in which suppliers answer the same question.',
      submit: 'Start it',
      done: 'The event is drafted. Invite suppliers next.',
      steps: [
        {
          name: 'Event',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'type',
                label: 'Type',
                type: 'choice',
                required: true,
                options: toOptions(['Information', 'Proposal', 'Auction']),
              },
              { name: 'category', label: 'Category', type: 'text' },
            ],
          },
        },
        {
          name: 'Timing',
          schema: {
            fields: [
              { name: 'opens', label: 'Opens', type: 'date', required: true },
              { name: 'closes', label: 'Closes', type: 'date', required: true },
              {
                name: 'expectedSpend',
                label: 'Expected spend',
                type: 'number',
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'sourcing-overview',
      title: 'Sourcing overview',
      intro: 'How busy sourcing is, and what it has delivered.',
      notes: [
        {
          heading: 'Invite widely',
          text: 'Three answers or more usually get a better result.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'clone-a-sourcing-event',
      title: 'Clone a sourcing event',
      intro: 'Reuse the questions and suppliers from an earlier round.',
      submit: 'Make a copy',
      done: 'The copy is ready to edit.',
      steps: [
        {
          name: 'Copy',
          schema: {
            fields: [
              {
                name: 'eventCopy',
                label: 'Event to copy',
                type: 'text',
                required: true,
              },
              {
                name: 'newTitle',
                label: 'New title',
                type: 'text',
                required: true,
              },
              {
                name: 'keepSameSuppliers',
                label: 'Keep the same suppliers',
                type: 'yes-no',
              },
              {
                name: 'newClosingDate',
                label: 'New closing date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
