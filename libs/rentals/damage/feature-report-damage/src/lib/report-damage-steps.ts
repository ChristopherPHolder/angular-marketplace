import { FormStep } from '@marketplace/core/forms/util';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
} from '@marketplace/entities/claim/model';

/** What “Report damage” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'subject',
          label: 'What is wrong',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'What happened',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          required: true,
          options: [...CLAIM_REASON_OPTIONS],
        },
        {
          name: 'wish',
          label: 'What they want',
          type: 'choice',
          required: true,
          options: [...CLAIM_WISH_OPTIONS],
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
