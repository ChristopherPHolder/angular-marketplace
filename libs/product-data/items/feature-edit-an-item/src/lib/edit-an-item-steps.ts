import { FormStep } from '@marketplace/core/forms/util';
import { ITEM_KIND_OPTIONS } from '@marketplace/entities/item/model';

/** What “Edit an item” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Edit an item',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'number', label: 'Item number', type: 'text', required: true },
        { name: 'barcode', label: 'Barcode', type: 'text' },
        { name: 'brand', label: 'Brand', type: 'text' },
        { name: 'description', label: 'Description', type: 'long-text' },
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: [...ITEM_KIND_OPTIONS],
        },
        { name: 'weight', label: 'Weight', type: 'number', min: 0 },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
