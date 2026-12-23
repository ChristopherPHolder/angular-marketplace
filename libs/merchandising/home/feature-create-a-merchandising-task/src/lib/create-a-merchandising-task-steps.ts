import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a merchandising task” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Task',
    schema: {
      fields: [
        {
          name: 'needsDoing',
          label: 'What needs doing?',
          type: 'text',
          required: true,
        },
        {
          name: 'whereShow',
          label: 'Where does it show?',
          type: 'choice',
          required: true,
          options: toOptions([
            'Home page',
            'Category page',
            'Search results',
            'Campaign',
          ]),
        },
        { name: 'byWhen', label: 'By when', type: 'date' },
      ],
    },
  },
  {
    name: 'Details',
    schema: {
      fields: [
        { name: 'whyMatters', label: 'Why it matters', type: 'long-text' },
        { name: 'whoShouldTake', label: 'Who should take it', type: 'text' },
      ],
    },
  },
];
