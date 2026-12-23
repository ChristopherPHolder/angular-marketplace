import { FormStep } from '@marketplace/core/forms/util';
import { GUIDE_KIND_OPTIONS } from '@marketplace/entities/guide/model';

/** What “Write a story” asks, in the order it asks it. */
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
          name: 'authorName',
          label: 'Written by',
          type: 'text',
          required: true,
        },
        { name: 'place', label: 'Place', type: 'text' },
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
          options: [...GUIDE_KIND_OPTIONS],
        },
        {
          name: 'minutes',
          label: 'Reading time',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'startsAt', label: 'Starts', type: 'date' },
      ],
    },
  },
];
