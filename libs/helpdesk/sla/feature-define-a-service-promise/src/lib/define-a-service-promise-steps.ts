import { FormStep } from '@marketplace/core/forms/util';
import { POLICY_AREA_OPTIONS } from '@marketplace/entities/policy/model';

/** What “Define a service promise” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'summary',
          label: 'In short',
          type: 'long-text',
          required: true,
        },
        {
          name: 'area',
          label: 'Area',
          type: 'choice',
          required: true,
          options: [...POLICY_AREA_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'effectiveAt',
          label: 'Applies from',
          type: 'date',
          required: true,
        },
        { name: 'reviewAt', label: 'Look at it again', type: 'date' },
      ],
    },
  },
];
