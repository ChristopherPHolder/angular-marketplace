import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Write a validation rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write a validation rule',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'category', label: 'Category', type: 'text', required: true },
        { name: 'field', label: 'Field', type: 'text', required: true },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: toOptions(['Required', 'Within a range', 'Matches a list']),
        },
        {
          name: 'severity',
          label: 'Severity',
          type: 'choice',
          options: toOptions(['Block', 'Warn']),
        },
      ],
    },
  },
];
