import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Design tracking messages” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Design tracking messages',
    schema: {
      fields: [
        {
          name: 'moment',
          label: 'Moment',
          type: 'choice',
          required: true,
          options: toOptions([
            'Sent',
            'Out for delivery',
            'Delayed',
            'Delivered',
          ]),
        },
        {
          name: 'subjectLine',
          label: 'Subject line',
          type: 'text',
          required: true,
        },
        { name: 'text', label: 'Text', type: 'long-text', required: true },
      ],
    },
  },
];
