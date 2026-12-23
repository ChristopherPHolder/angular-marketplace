import { FormStep } from '@marketplace/core/forms/util';
import { QUOTE_KIND_OPTIONS } from '@marketplace/entities/quote/model';

/** What “Ask for a quote” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'provider', label: 'From', type: 'text', required: true },
        { name: 'conditions', label: 'Conditions', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...QUOTE_KIND_OPTIONS],
        },
        { name: 'months', label: 'Runs for', type: 'number', min: 0 },
        { name: 'includes', label: 'Includes', type: 'text' },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'total',
          label: 'Total',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'monthly', label: 'Per month', type: 'number', min: 0 },
        {
          name: 'interest',
          label: 'Interest',
          type: 'number',
          min: 0,
          max: 100,
        },
        {
          name: 'validUntil',
          label: 'Valid until',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
