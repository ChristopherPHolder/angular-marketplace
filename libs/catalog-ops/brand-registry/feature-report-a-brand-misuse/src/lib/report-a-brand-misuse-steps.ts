import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Report a brand misuse” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report a brand misuse',
    schema: {
      fields: [
        {
          name: 'brandName',
          label: 'Brand name',
          type: 'text',
          required: true,
        },
        {
          name: 'linkListing',
          label: 'Link to the listing',
          type: 'link',
          required: true,
        },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions([
            'Fake product',
            'Wrong use of name',
            'Stolen pictures',
          ]),
        },
        { name: 'details', label: 'Details', type: 'long-text' },
      ],
    },
  },
];
