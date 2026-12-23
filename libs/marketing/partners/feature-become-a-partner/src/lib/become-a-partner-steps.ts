import { FormStep } from '@marketplace/core/forms/util';
import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
} from '@marketplace/entities/partner/model';

/** What “Become a partner” asks, in the order it asks it. */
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
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'website', label: 'Website', type: 'text' },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          required: true,
          autocomplete: 'address-level2',
        },
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'about', label: 'About', type: 'long-text', required: true },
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
          options: [...PARTNER_KIND_OPTIONS],
        },
        {
          name: 'level',
          label: 'Level',
          type: 'choice',
          required: true,
          options: [...PARTNER_LEVEL_OPTIONS],
        },
        {
          name: 'commission',
          label: 'Share of a sale',
          type: 'number',
          required: true,
          min: 0,
          max: 100,
        },
      ],
    },
  },
];
