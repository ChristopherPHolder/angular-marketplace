import { FormStep } from '@marketplace/core/forms/util';

/** What “Upload an agreement” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Upload an agreement',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'forceFrom',
          label: 'In force from',
          type: 'date',
          required: true,
        },
        { name: 'countries', label: 'Countries', type: 'long-text' },
      ],
    },
  },
];
