import { FormStep } from '@marketplace/core/forms/util';

/** What “Publish a connector” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Connector',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        { name: 'version', label: 'Version', type: 'text', required: true },
        {
          name: 'whatItDoes',
          label: 'What it does',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Technical',
    schema: {
      fields: [
        {
          name: 'linkDocumentation',
          label: 'Link to the documentation',
          type: 'link',
          required: true,
        },
        {
          name: 'supportEMail',
          label: 'Support e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
];
