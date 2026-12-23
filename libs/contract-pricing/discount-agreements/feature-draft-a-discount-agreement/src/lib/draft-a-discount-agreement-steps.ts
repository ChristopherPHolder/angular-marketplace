import { FormStep } from '@marketplace/core/forms/util';
import { CONTRACT_KIND_OPTIONS } from '@marketplace/entities/contract/model';

/** What “Draft a discount agreement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...CONTRACT_KIND_OPTIONS],
        },
        {
          name: 'noticeDays',
          label: 'Notice',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'renews', label: 'Renews by itself', type: 'yes-no' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'value',
          label: 'Worth',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
