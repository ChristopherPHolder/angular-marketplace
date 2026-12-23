import { FormStep } from '@marketplace/core/forms/util';
import { CASE_TOPIC_OPTIONS } from '@marketplace/entities/case/model';

/** What “File a complaint” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'File a complaint',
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
