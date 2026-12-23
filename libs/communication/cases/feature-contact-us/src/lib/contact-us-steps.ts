import { FormStep } from '@marketplace/core/forms/util';
import { CASE_TOPIC_OPTIONS } from '@marketplace/entities/case/model';

/** What “Contact us” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Contact us',
    schema: {
      fields: [
        { name: 'subject', label: 'Subject', type: 'text', required: true },
        {
          name: 'text',
          label: 'What it is about',
          type: 'long-text',
          required: true,
        },
        {
          name: 'topic',
          label: 'Topic',
          type: 'choice',
          required: true,
          options: [...CASE_TOPIC_OPTIONS],
        },
      ],
    },
  },
];
