import { FormStep } from '@marketplace/core/forms/util';
import { PROMOTION_KIND_OPTIONS } from '@marketplace/entities/promotion/model';

/** What “Game editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Game editor',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'code', label: 'Code', type: 'text' },
        { name: 'terms', label: 'Terms', type: 'long-text' },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...PROMOTION_KIND_OPTIONS],
        },
        { name: 'limit', label: 'Limit', type: 'number', min: 0 },
        { name: 'percentage', label: 'Off', type: 'number', min: 0, max: 100 },
        { name: 'amount', label: 'Amount off', type: 'number', min: 0 },
        { name: 'minimum', label: 'From', type: 'number', min: 0 },
        { name: 'startsAt', label: 'Starts', type: 'date', required: true },
        { name: 'endsAt', label: 'Ends', type: 'date', required: true },
      ],
    },
  },
];
