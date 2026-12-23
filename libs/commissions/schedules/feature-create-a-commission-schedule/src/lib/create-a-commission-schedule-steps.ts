import { FormStep } from '@marketplace/core/forms/util';
import { RATE_CARD_ZONE_OPTIONS } from '@marketplace/entities/rate-card/model';

/** What “Create a commission schedule” asks, in the order it asks it. */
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
        { name: 'service', label: 'Service', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        {
          name: 'zone',
          label: 'Zone',
          type: 'choice',
          required: true,
          options: [...RATE_CARD_ZONE_OPTIONS],
        },
        {
          name: 'leadDays',
          label: 'Takes',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'base',
          label: 'Per parcel',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'perKilo',
          label: 'Per kilogram',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'validFrom',
          label: 'Valid from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];
