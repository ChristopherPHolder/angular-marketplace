import { FormStep } from '@marketplace/core/forms/util';

/** What “Book a contractor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Book a contractor',
    schema: {
      fields: [
        { name: 'firm', label: 'Firm', type: 'text', required: true },
        {
          name: 'jobDescription',
          label: 'Job description',
          type: 'long-text',
          required: true,
        },
        { name: 'preferredDate', label: 'Preferred date', type: 'date' },
        { name: 'urgent', label: 'Urgent', type: 'yes-no' },
      ],
    },
  },
];
