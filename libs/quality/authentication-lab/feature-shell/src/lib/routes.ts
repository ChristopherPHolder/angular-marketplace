import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuthenticationLabStore } from '@marketplace/quality/authentication-lab/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Checking that goods are genuine. */
export const routes = pagesOf(
  {
    domain: 'quality/authentication-lab',
    access: 'permission',
    store: AuthenticationLabStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-authenticate',
      title: 'Items to authenticate',
      intro: 'Things waiting for an expert.',
    },
    {
      page: 'detail',
      name: 'authentication-result',
      title: 'Authentication result',
    },
    {
      page: 'ask',
      name: 'record-an-authentication',
      title: 'Record an authentication',
      intro: 'Say whether the piece is real, and how you know.',
      submit: 'Record the result',
      done: 'The verdict is recorded.',
      steps: [
        {
          name: 'Verdict',
          schema: {
            fields: [
              {
                name: 'itemReference',
                label: 'Item reference',
                type: 'text',
                required: true,
              },
              {
                name: 'result',
                label: 'Result',
                type: 'choice',
                required: true,
                options: toOptions(['Genuine', 'Not genuine', 'Cannot tell']),
              },
              {
                name: 'checked',
                label: 'What you checked',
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
      name: 'authenticity-rate',
      title: 'Authenticity rate',
      intro: 'How much of what arrives is genuine.',
      notes: [
        {
          heading: 'Two pairs of eyes',
          text: 'Let a second expert see anything costly.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'issue-an-authenticity-card',
      title: 'Issue an authenticity card',
      intro: 'A card that goes with a genuine piece.',
      submit: 'Issue it',
      done: 'The card is ready to print.',
      steps: [
        {
          name: 'Card',
          schema: {
            fields: [
              {
                name: 'genuineItem',
                label: 'Genuine item',
                type: 'text',
                required: true,
              },
              {
                name: 'nameExpert',
                label: 'Name of the expert',
                type: 'text',
                required: true,
              },
              {
                name: 'dateExamination',
                label: 'Date of examination',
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
