import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a dataset” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dataset',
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
          name: 'whereComesFrom',
          label: 'Where it comes from',
          type: 'choice',
          required: true,
          options: toOptions(['Database', 'File', 'Other system']),
        },
        { name: 'address', label: 'Address', type: 'link', required: true },
      ],
    },
  },
  {
    name: 'Care',
    schema: {
      fields: [
        {
          name: 'containsPersonalData',
          label: 'Contains personal data',
          type: 'yes-no',
        },
        {
          name: 'ownerEMail',
          label: 'Owner e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
