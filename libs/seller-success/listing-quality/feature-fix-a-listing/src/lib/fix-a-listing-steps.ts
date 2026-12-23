import { FormStep } from '@marketplace/core/forms/util';
import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
} from '@marketplace/entities/listing/model';

/** What “Fix a listing” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Fix a listing',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'long-text' },
        {
          name: 'per',
          label: 'Priced per',
          type: 'choice',
          required: true,
          options: [...LISTING_PER_OPTIONS],
        },
        {
          name: 'saleMode',
          label: 'Sold by',
          type: 'choice',
          required: true,
          options: [...LISTING_SALE_MODE_OPTIONS],
        },
        {
          name: 'quantity',
          label: 'Available',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'endsAt', label: 'Ends', type: 'date' },
      ],
    },
  },
];
