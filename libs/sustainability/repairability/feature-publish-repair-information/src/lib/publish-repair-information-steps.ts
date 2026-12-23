import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Publish repair information” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Publish repair information',
    schema: {
      fields: [
        {
          name: 'productName',
          label: 'Product name',
          type: 'text',
          required: true,
        },
        {
          name: 'linkManual',
          label: 'Link to the manual',
          type: 'link',
          required: true,
        },
        {
          name: 'skillNeeded',
          label: 'Skill needed',
          type: 'choice',
          options: toOptions(['Anyone', 'Handy', 'Professional']),
        },
      ],
    },
  },
];
