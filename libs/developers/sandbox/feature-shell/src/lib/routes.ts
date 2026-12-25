import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SandboxStore } from '@marketplace/developers/sandbox/data-access';
import { API_KEY_VIEWS } from '@marketplace/entities/api-key/ui';

/** A place to try things that breaks nothing. */
export const routes = pagesOf(
  {
    domain: 'developers/sandbox',
    access: 'signed-in',
    store: SandboxStore,
    views: API_KEY_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'sandbox',
      title: 'Sandbox',
      intro: 'Test keys and made-up data, apart from everything real.',
    },
    {
      page: 'ask',
      name: 'test-data',
      title: 'Test data',
      intro: 'Say what you want to try, and we make something to try it with.',
      submit: 'Make the data',
      done: 'The data is made. It disappears after a week.',
      steps: [
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'kindThing',
                label: 'Kind of thing',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Listings',
                  'Orders',
                  'Payments',
                  'Messages',
                ]),
              },
              {
                name: 'many',
                label: 'How many',
                type: 'number',
                min: 1,
                max: 500,
              },
            ],
          },
        },
        {
          name: 'How',
          schema: {
            fields: [
              {
                name: 'includeSomeThat',
                label: 'Include some that fail',
                type: 'yes-no',
              },
              {
                name: 'keepDays',
                label: 'Keep it for days',
                type: 'number',
                min: 1,
                max: 30,
              },
            ],
          },
        },
      ],
    },
  ],
);
