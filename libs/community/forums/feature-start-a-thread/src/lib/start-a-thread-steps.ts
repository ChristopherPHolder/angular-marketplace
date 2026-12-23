import { FormStep } from '@marketplace/core/forms/util';
import { CONVERSATION_KIND_OPTIONS } from '@marketplace/entities/conversation/model';

/** What “Start a thread” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Start a thread',
    schema: {
      fields: [
        { name: 'subject', label: 'About', type: 'text', required: true },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...CONVERSATION_KIND_OPTIONS],
        },
      ],
    },
  },
];
