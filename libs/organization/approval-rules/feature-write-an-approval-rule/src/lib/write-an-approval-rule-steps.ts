import { FormStep } from '@marketplace/core/forms/util';
import { APPROVAL_RULE_SUBJECT_OPTIONS } from '@marketplace/entities/approval-rule/model';

/** What “Write an approval rule” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Write an approval rule',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'subject',
          label: 'About',
          type: 'choice',
          required: true,
          options: [...APPROVAL_RULE_SUBJECT_OPTIONS],
        },
        {
          name: 'threshold',
          label: 'From this amount',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'steps',
          label: 'Signatures needed',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
