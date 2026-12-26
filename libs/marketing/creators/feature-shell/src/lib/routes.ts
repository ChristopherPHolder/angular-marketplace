import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CreatorsStore } from '@marketplace/marketing/creators/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** People who make pictures and videos about what is sold here. */
export const routes = pagesOf(
  {
    domain: 'marketing/creators',
    access: 'permission',
    store: CreatorsStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'creators',
      title: 'Creators',
      intro: 'The creators who work with the market.',
      always: { kind: 'creator' },
    },
    {
      page: 'detail',
      name: 'creator',
      title: 'Creator',
    },
    {
      page: 'ask',
      name: 'creator-brief',
      title: 'Creator brief',
      intro: 'Say what you need, and leave the how to them.',
      submit: 'Send the brief',
      done: 'The brief is on its way.',
      steps: [
        {
          name: 'The job',
          schema: {
            fields: [
              {
                name: 'shouldBeShown',
                label: 'What should be shown?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'format',
                label: 'Format',
                type: 'choice',
                options: toOptions(['Short video', 'Pictures', 'Article']),
              },
              {
                name: 'neededBy',
                label: 'Needed by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'fee',
                label: 'Fee',
                type: 'number',
                min: 0,
                max: 100000,
              },
              {
                name: 'mayWeUse',
                label: 'May we use it in advertising?',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
