import { FormStep } from '@marketplace/core/forms/util';
import { CLIENT_PACKAGE_OPTIONS } from '@marketplace/entities/client/model';

/** What “Set up a client” asks, in the order it asks it. */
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
        { name: 'contactEmail', label: 'Email', type: 'email', required: true },
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'package',
          label: 'Package',
          type: 'choice',
          required: true,
          options: [...CLIENT_PACKAGE_OPTIONS],
        },
      ],
    },
  },
  {
    name: 'Money and dates',
    schema: {
      fields: [
        {
          name: 'monthlyFee',
          label: 'Monthly fee',
          type: 'number',
          required: true,
          min: 0,
        },
        { name: 'renewsAt', label: 'Renews', type: 'date', required: true },
      ],
    },
  },
];
