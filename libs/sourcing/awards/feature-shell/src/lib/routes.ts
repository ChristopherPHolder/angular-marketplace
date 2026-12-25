import { pagesOf } from '@marketplace/core/kinds/feature';
import { AwardsStore } from '@marketplace/sourcing/awards/data-access';
import { QUOTE_VIEWS } from '@marketplace/entities/quote/ui';

/** Deciding who gets the business. */
export const routes = pagesOf(
  {
    domain: 'sourcing/awards',
    access: 'permission',
    store: AwardsStore,
    views: QUOTE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'award-decisions',
      title: 'Award decisions',
      intro: 'Proposals waiting for a decision, and the ones made.',
    },
    {
      page: 'detail',
      name: 'award-decision',
      title: 'Award decision',
    },
    {
      page: 'ask',
      name: 'propose-an-award',
      title: 'Propose an award',
      intro: 'Recommend a winner and say why.',
      submit: 'Send for sign-off',
      done: 'Sent for sign-off. Nobody is told yet.',
      steps: [
        {
          name: 'Award',
          schema: {
            fields: [
              {
                name: 'eventName',
                label: 'Event name',
                type: 'text',
                required: true,
              },
              {
                name: 'winningSupplier',
                label: 'Winning supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'contractValue',
                label: 'Contract value',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
              {
                name: 'reasoning',
                label: 'Reasoning',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'award-savings',
      title: 'Award savings',
      intro: 'What the awards save compared with last year.',
      notes: [
        {
          heading: 'Tell everyone',
          text: 'Losing bidders deserve a short, honest answer.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'split-an-award',
      title: 'Split an award',
      intro: 'Share the volume between two suppliers to lower risk.',
      submit: 'Save the split',
      done: 'The split is saved for sign-off.',
      steps: [
        {
          name: 'Split',
          schema: {
            fields: [
              {
                name: 'eventName',
                label: 'Event name',
                type: 'text',
                required: true,
              },
              {
                name: 'firstSupplier',
                label: 'First supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'sharePercent',
                label: 'Share in percent',
                type: 'number',
                required: true,
                min: 1,
                max: 99,
              },
              {
                name: 'secondSupplier',
                label: 'Second supplier',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
