import { FormStep } from '@marketplace/core/forms/util';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
} from '@marketplace/entities/app/model';

/** What “Submit an app” asks, in the order it asks it. */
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
        { name: 'summary', label: 'In one line', type: 'text', required: true },
        {
          name: 'description',
          label: 'What it does',
          type: 'long-text',
          required: true,
        },
        { name: 'website', label: 'Website', type: 'text' },
        { name: 'privacyAddress', label: 'Privacy notice', type: 'text' },
        {
          name: 'supportEmail',
          label: 'Help by email',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'category',
          label: 'Category',
          type: 'choice',
          required: true,
          options: [...APP_CATEGORY_OPTIONS],
        },
        { name: 'permissions', label: 'What it may do', type: 'text' },
        {
          name: 'pricing',
          label: 'Price',
          type: 'choice',
          required: true,
          options: [...APP_PRICING_OPTIONS],
        },
        { name: 'places', label: 'Shows up in', type: 'text' },
        { name: 'price', label: 'Costs', type: 'number', min: 0 },
      ],
    },
  },
];
