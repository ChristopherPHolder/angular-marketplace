import { FormStep } from '@marketplace/core/forms/util';
import { COLLECTION_KIND_OPTIONS } from '@marketplace/entities/collection/model';

/** What “Plan a collection” asks, in the order it asks it. */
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
        { name: 'description', label: 'Description', type: 'long-text' },
        { name: 'curator', label: 'Picked by', type: 'text', required: true },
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
          options: [...COLLECTION_KIND_OPTIONS],
        },
        { name: 'featured', label: 'On the home page', type: 'yes-no' },
      ],
    },
  },
];
