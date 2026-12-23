import { FormStep } from '@marketplace/core/forms/util';
import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
} from '@marketplace/entities/asset/model';

/** What “Add a rentable asset” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'tag', label: 'Label number', type: 'text', required: true },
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
          options: [...ASSET_KIND_OPTIONS],
        },
        {
          name: 'condition',
          label: 'Condition',
          type: 'choice',
          required: true,
          options: [...ASSET_CONDITION_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'dayRate',
          label: 'Per day',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'deposit',
          label: 'Deposit',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'serviceDueAt', label: 'Service due', type: 'date' },
      ],
    },
  },
];
