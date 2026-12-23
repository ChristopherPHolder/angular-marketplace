import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Submit a legal notice” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Content',
    schema: {
      fields: [
        {
          name: 'addressContent',
          label: 'Address of the content',
          type: 'link',
          required: true,
        },
        {
          name: 'kindBreach',
          label: 'What kind of breach',
          type: 'choice',
          required: true,
          options: toOptions([
            'Intellectual property',
            'Illegal goods',
            'Privacy',
            'Defamation',
            'Other',
          ]),
        },
      ],
    },
  },
  {
    name: 'Your grounds',
    schema: {
      fields: [
        {
          name: 'whyUnlawful',
          label: 'Why it is unlawful',
          type: 'long-text',
          required: true,
        },
        {
          name: 'lawRightRely',
          label: 'Law or right you rely on',
          type: 'text',
        },
      ],
    },
  },
  {
    name: 'You',
    schema: {
      fields: [
        {
          name: 'nameOrganisation',
          label: 'Your name or organisation',
          type: 'text',
          required: true,
        },
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'iStateThis',
          label: 'I state this in good faith',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
];
