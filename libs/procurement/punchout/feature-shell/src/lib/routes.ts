import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PunchoutStore } from '@marketplace/procurement/punchout/data-access';
import { SOURCE_CONNECTION_VIEWS } from '@marketplace/entities/source-connection/ui';

/** Connections between buying systems and this market. */
export const routes = pagesOf(
  {
    domain: 'procurement/punchout',
    access: 'signed-in',
    store: PunchoutStore,
    views: SOURCE_CONNECTION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'punchout-sessions',
      title: 'Punchout sessions',
      intro: 'Each visit from a buying system, and how it ended.',
    },
    {
      page: 'detail',
      name: 'punchout-session',
      title: 'Punchout session',
    },
    {
      page: 'settings',
      name: 'connect-a-buying-system',
      title: 'Connect a buying system',
      intro: 'The addresses and names both sides have to agree on.',
      submit: 'Save the connection',
      done: 'Saved. Run a test visit next.',
      steps: [
        {
          name: 'System',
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
            ],
          },
        },
        {
          name: 'Addresses',
          schema: {
            fields: [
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
      ],
    },
    {
      page: 'overview',
      name: 'punchout-health',
      title: 'Punchout health',
      intro: 'Transfers that worked, and those that did not.',
      notes: [
        {
          heading: 'When a transfer fails',
          text: 'The cart stays here for seven days, so nobody has to start again.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'map-buyer-fields',
      title: 'Map buyer fields',
      intro: 'Match the names your system uses to ours.',
      submit: 'Save the mapping',
      done: 'Saved. New carts use it at once.',
      steps: [
        {
          name: 'Fields',
          schema: {
            fields: [
              {
                name: 'costCentreField',
                label: 'Cost centre field',
                type: 'text',
                required: true,
              },
              {
                name: 'accountCodeField',
                label: 'Account code field',
                type: 'text',
              },
              {
                name: 'unitMeasureField',
                label: 'Unit of measure field',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'Fallbacks',
          schema: {
            fields: [
              {
                name: 'whenFieldEmpty',
                label: 'When a field is empty',
                type: 'choice',
                options: toOptions([
                  'Send it empty',
                  'Block the cart',
                  'Use the unit default',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
