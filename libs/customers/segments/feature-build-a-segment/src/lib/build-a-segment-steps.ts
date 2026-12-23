import { FormStep } from '@marketplace/core/forms/util';
import { SEGMENT_MATCH_OPTIONS } from '@marketplace/entities/segment/model';

/** What “Build a segment” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build a segment',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'description', label: 'What it is for', type: 'long-text' },
        {
          name: 'match',
          label: 'Who belongs to it',
          type: 'choice',
          required: true,
          options: [...SEGMENT_MATCH_OPTIONS],
        },
      ],
    },
  },
];
