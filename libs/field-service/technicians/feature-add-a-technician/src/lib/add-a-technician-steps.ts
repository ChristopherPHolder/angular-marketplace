import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a technician” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add a technician',
    schema: {
      fields: [
        {
          name: 'nameTechnician',
          label: 'Name of the technician',
          type: 'text',
          required: true,
        },
        {
          name: 'contactEMail',
          label: 'Contact e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'mainTrade',
          label: 'Main trade',
          type: 'choice',
          required: true,
          options: toOptions([
            'Electrical',
            'Plumbing',
            'Appliances',
            'Network',
          ]),
        },
      ],
    },
  },
];
