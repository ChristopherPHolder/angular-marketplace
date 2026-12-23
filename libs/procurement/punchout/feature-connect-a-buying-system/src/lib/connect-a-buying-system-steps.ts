import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Connect a buying system” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Connect a buying system',
    schema: {
      fields: [
        {
          name: 'systemName',
          label: 'System name',
          type: 'text',
          required: true,
        },
        {
          name: 'protocol',
          label: 'Protocol',
          type: 'choice',
          required: true,
          options: toOptions(['cXML', 'OCI']),
        },
        {
          name: 'senderIdentity',
          label: 'Sender identity',
          type: 'text',
          required: true,
        },
        {
          name: 'returnAddress',
          label: 'Return address',
          type: 'link',
          required: true,
        },
        {
          name: 'sharedSecretReference',
          label: 'Shared secret reference',
          type: 'text',
          required: true,
        },
      ],
    },
  },
];
