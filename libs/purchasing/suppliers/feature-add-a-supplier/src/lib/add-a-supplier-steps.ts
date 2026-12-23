import { FormStep } from '@marketplace/core/forms/util';

/** What “Add a supplier” asks, in the order it asks it. */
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
        { name: 'contactName', label: 'Contact', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'phone', label: 'Phone', type: 'phone', autocomplete: 'tel' },
        {
          name: 'street',
          label: 'Street and number',
          type: 'text',
          required: true,
          autocomplete: 'street-address',
        },
        {
          name: 'city',
          label: 'City',
          type: 'text',
          required: true,
          autocomplete: 'address-level2',
        },
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'note', label: 'Note', type: 'long-text' },
      ],
    },
  },
  {
    name: 'The details',
    schema: {
      fields: [
        { name: 'goods', label: 'What they sell', type: 'text' },
        {
          name: 'deliveryDays',
          label: 'Delivers within',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'paymentDays',
          label: 'Paid within',
          type: 'number',
          required: true,
          min: 0,
        },
        {
          name: 'minimumOrder',
          label: 'Smallest order',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
