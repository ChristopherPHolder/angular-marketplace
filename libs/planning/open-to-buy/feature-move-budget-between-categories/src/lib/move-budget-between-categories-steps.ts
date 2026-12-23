import { FormStep } from '@marketplace/core/forms/util';

/** What “Move budget between categories” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Move budget between categories',
    schema: {
      fields: [
        {
          name: 'fromCategory',
          label: 'From category',
          type: 'text',
          required: true,
        },
        {
          name: 'category',
          label: 'To category',
          type: 'text',
          required: true,
        },
        {
          name: 'sumMove',
          label: 'Sum to move',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
        { name: 'reason', label: 'Reason', type: 'long-text' },
      ],
    },
  },
];
