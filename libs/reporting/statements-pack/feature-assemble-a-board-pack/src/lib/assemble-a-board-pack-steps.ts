import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assemble a board pack” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pack',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'meetingDate',
          label: 'Meeting date',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Contents',
    schema: {
      fields: [
        {
          name: 'sections',
          label: 'Sections',
          type: 'choices',
          required: true,
          options: toOptions(['Revenue', 'Costs', 'Growth', 'Risk', 'Outlook']),
        },
        { name: 'whoReviews', label: 'Who reviews it', type: 'long-text' },
      ],
    },
  },
];
