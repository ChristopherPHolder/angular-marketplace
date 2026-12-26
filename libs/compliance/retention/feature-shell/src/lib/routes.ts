import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RetentionStore } from '@marketplace/compliance/retention/data-access';

/** How long things are kept. */
export const routes = pagesOf(
  {
    domain: 'compliance/retention',
    access: 'permission',
    store: RetentionStore,
  },
  [
    {
      page: 'own-list',
      name: 'retention-rules',
      title: 'Retention rules',
      intro: 'How long each kind of record stays.',
      columns: [
        { name: 'what', label: 'What', type: 'text' },
        { name: 'years', label: 'Years', type: 'number' },
        { name: 'then', label: 'Then', type: 'text' },
        { name: 'active', label: 'Active', type: 'yes' },
      ],
    },
    {
      page: 'settings',
      name: 'edit-a-retention-rule',
      title: 'Edit a retention rule',
      intro: 'How long, and what happens then.',
      submit: 'Save the rule',
      done: 'Saved. It counts for new and old records.',
      steps: [
        {
          name: 'Rule',
          schema: {
            fields: [
              {
                name: 'about',
                label: 'What it is about',
                type: 'text',
                required: true,
              },
              {
                name: 'keepYears',
                label: 'Keep for years',
                type: 'number',
                required: true,
                min: 1,
                max: 30,
              },
            ],
          },
        },
        {
          name: 'Then',
          schema: {
            fields: [
              {
                name: 'afterThat',
                label: 'After that',
                type: 'choice',
                options: toOptions(['Delete', 'Archive', 'Ask somebody']),
              },
              { name: 'tellMeBefore', label: 'Tell me before', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
