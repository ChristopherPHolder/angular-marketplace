import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a person” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a person',
    schema: {
      fields: [
        { name: 'person', label: 'Person', type: 'text', required: true },
        { name: 'project', label: 'Project', type: 'text', required: true },
        {
          name: 'firstWeek',
          label: 'First week',
          type: 'date',
          required: true,
        },
        {
          name: 'hoursWeek',
          label: 'Hours a week',
          type: 'number',
          required: true,
          min: 1,
          max: 40,
        },
      ],
    },
  },
];
