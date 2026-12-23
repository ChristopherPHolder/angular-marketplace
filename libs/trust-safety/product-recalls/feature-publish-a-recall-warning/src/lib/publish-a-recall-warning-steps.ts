import { FormStep } from '@marketplace/core/forms/util';
import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
} from '@marketplace/entities/recall/model';

/** What “Publish a recall warning” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'In a few words',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        {
          name: 'reason',
          label: 'What is wrong',
          type: 'long-text',
          required: true,
        },
        { name: 'instructions', label: 'What to do', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'risk',
          label: 'Risk',
          type: 'choice',
          required: true,
          options: [...RECALL_RISK_OPTIONS],
        },
        {
          name: 'remedy',
          label: 'What people get',
          type: 'choice',
          required: true,
          options: [...RECALL_REMEDY_OPTIONS],
        },
        { name: 'batches', label: 'Batches', type: 'text' },
        { name: 'sold', label: 'Sold', type: 'number', required: true, min: 0 },
      ],
    },
  },
];
