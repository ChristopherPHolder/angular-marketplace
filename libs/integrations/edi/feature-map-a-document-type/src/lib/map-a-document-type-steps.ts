import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Map a document type” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Type',
    schema: {
      fields: [
        {
          name: 'partnerName',
          label: 'Partner name',
          type: 'text',
          required: true,
        },
        {
          name: 'document',
          label: 'Document',
          type: 'choice',
          required: true,
          options: toOptions(['Order', 'Despatch notice', 'Invoice']),
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        {
          name: 'segmentFieldOne',
          label: 'Segment to field, one per line',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
