import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import { SEGMENT_VIEWS } from '@marketplace/entities/segment/ui';

/** Groups of visitors with something in common. */
export const routes = pagesOf(
  {
    domain: 'personalization/audiences',
    access: 'permission',
    store: AudiencesStore,
    views: SEGMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'audiences',
      title: 'Audiences',
      intro: 'Every group and its size.',
    },
    {
      page: 'detail',
      name: 'audience',
      title: 'Audience',
    },
    {
      page: 'create',
      name: 'define-an-audience',
      title: 'Define an audience',
      intro: 'Describe who belongs, in conditions.',
      submit: 'Save the audience',
      done: 'The audience is saved and being counted.',
    },
    {
      page: 'overview',
      name: 'audience-sizes',
      title: 'Audience sizes',
      intro: 'Which groups grow, shrink or stand empty.',
    },
    {
      page: 'ask',
      name: 'combine-audiences',
      title: 'Combine audiences',
      intro: 'Join, overlap or subtract two groups.',
      submit: 'Combine them',
      done: 'The new audience is being counted.',
      about: 'user',
      steps: [
        {
          name: 'Groups',
          schema: {
            fields: [
              {
                name: 'firstAudience',
                label: 'First audience',
                type: 'text',
                required: true,
              },
              {
                name: 'secondAudience',
                label: 'Second audience',
                type: 'text',
                required: true,
              },
              {
                name: 'how',
                label: 'How',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Either of them',
                  'Both of them',
                  'First without second',
                ]),
              },
            ],
          },
        },
        {
          name: 'Result',
          schema: {
            fields: [
              {
                name: 'nameNewAudience',
                label: 'Name of the new audience',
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
