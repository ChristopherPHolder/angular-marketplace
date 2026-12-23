import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add an identity provider” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Provider',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        {
          name: 'protocol',
          label: 'Protocol',
          type: 'choice',
          required: true,
          options: toOptions(['OpenID Connect', 'SAML']),
        },
        {
          name: 'metadataAddress',
          label: 'Metadata address',
          type: 'link',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Rules',
    schema: {
      fields: [
        {
          name: 'emailDomain',
          label: 'Email domain',
          type: 'text',
          required: true,
        },
        {
          name: 'requireEveryoneThere',
          label: 'Require it for everyone there',
          type: 'yes-no',
        },
      ],
    },
  },
];
