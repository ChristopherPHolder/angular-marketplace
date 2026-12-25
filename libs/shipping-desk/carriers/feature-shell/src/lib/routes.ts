import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';

/** The firms that carry our parcels. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/carriers',
    access: 'permission',
    store: CarriersStore,
    views: CARRIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'carriers',
      title: 'Carriers',
      intro: 'Who we work with and on what terms.',
      views: CONTRACT_VIEWS,
      all: 'contracts',
    },
    {
      page: 'detail',
      name: 'carrier-profile',
      title: 'Carrier profile',
    },
    {
      page: 'ask',
      name: 'add-a-carrier',
      title: 'Add a carrier',
      intro: 'Bring another firm to compare against.',
      submit: 'Add it',
      done: 'The carrier is waiting for a contract.',
      steps: [
        {
          name: 'Carrier',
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
                name: 'contactEMail',
                label: 'Contact e-mail',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Service',
          schema: {
            fields: [
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions(['Parcels', 'Freight', 'Courier', 'Postal']),
              },
              {
                name: 'countriesServed',
                label: 'Countries served',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'carrier-mix',
      title: 'Carrier mix',
      intro: 'Which carrier moves how much, and how punctually.',
    },
    {
      page: 'ask',
      name: 'connect-a-carrier-account',
      title: 'Connect a carrier account',
      intro: 'Use your own rates with a carrier.',
      submit: 'Connect',
      done: 'We test the connection and tell you.',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'carrierName',
                label: 'Carrier name',
                type: 'text',
                required: true,
              },
              {
                name: 'accountNumber',
                label: 'Account number',
                type: 'text',
                required: true,
              },
              {
                name: 'testLabelFirst',
                label: 'Test with a label first',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
