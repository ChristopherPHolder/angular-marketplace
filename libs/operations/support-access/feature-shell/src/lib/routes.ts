import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupportAccessStore } from '@marketplace/operations/support-access/data-access';

/** Seeing what a person sees. */
export const routes = pagesOf(
  {
    domain: 'operations/support-access',
    access: 'permission',
    isAlwaysOn: true,
    store: SupportAccessStore,
  },
  [
    {
      page: 'ask',
      name: 'request-access-to-an-account',
      title: 'Request access to an account',
      intro: 'They see who looked, when and why.',
      submit: 'Ask for access',
      done: 'We asked them. You get a message once they agree.',
      about: 'user',
      steps: [
        {
          name: 'Whose',
          schema: {
            fields: [
              {
                name: 'theirEMail',
                label: 'Their e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'numberCase',
                label: 'Number of the case',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Why',
          schema: {
            fields: [
              {
                name: 'whyNeedLook',
                label: 'Why do you need to look?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'long',
                label: 'For how long',
                type: 'choice',
                required: true,
                options: toOptions(['15 minutes', 'An hour', 'A day']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'own-list',
      name: 'access-log',
      title: 'Access log',
      intro: 'Every look into somebody’s account.',
      columns: [
        { name: 'who', label: 'Who', type: 'text' },
        { name: 'whoseAccount', label: 'Whose account', type: 'text' },
        { name: 'when', label: 'When', type: 'date' },
        { name: 'why', label: 'Why', type: 'text' },
      ],
    },
  ],
);
