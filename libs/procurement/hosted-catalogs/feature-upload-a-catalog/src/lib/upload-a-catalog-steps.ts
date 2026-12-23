import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Upload a catalog” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'File',
    schema: {
      fields: [
        {
          name: 'nameCatalog',
          label: 'Name of the catalog',
          type: 'text',
          required: true,
        },
        {
          name: 'linkFile',
          label: 'Link to the file',
          type: 'link',
          required: true,
        },
        {
          name: 'format',
          label: 'Format',
          type: 'choice',
          options: toOptions(['Spreadsheet', 'BMEcat', 'CIF']),
        },
      ],
    },
  },
  {
    name: 'Validity',
    schema: {
      fields: [
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  },
];
