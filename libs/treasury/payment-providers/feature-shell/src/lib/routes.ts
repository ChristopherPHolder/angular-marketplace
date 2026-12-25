import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PaymentProvidersStore } from '@marketplace/treasury/payment-providers/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Companies that move our customers' money. */
export const routes = pagesOf(
  {
    domain: 'treasury/payment-providers',
    access: 'permission',
    store: PaymentProvidersStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payment-providers',
      title: 'Payment providers',
      intro: 'Providers in use.',
    },
    {
      page: 'detail',
      name: 'payment-provider',
      title: 'Payment provider',
    },
    {
      page: 'ask',
      name: 'add-a-payment-provider',
      title: 'Add a payment provider',
      intro: 'Bring a new way to pay.',
      submit: 'Add it',
      done: 'The provider is being set up.',
      steps: [
        {
          name: 'Provider',
          schema: {
            fields: [
              {
                name: 'providerName',
                label: 'Provider name',
                type: 'text',
                required: true,
              },
              {
                name: 'methodOffered',
                label: 'Method offered',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Card',
                  'Bank transfer',
                  'Wallet',
                  'Instalments',
                ]),
              },
              {
                name: 'feePercent',
                label: 'Fee in percent',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'contactAddress',
                label: 'Contact address',
                type: 'email',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'provider-costs',
      title: 'Provider costs',
      intro: 'What each provider takes.',
      notes: [
        {
          heading: 'Read the small fees',
          text: 'Chargeback and currency charges often exceed the headline rate.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'change-payment-routing',
      title: 'Change payment routing',
      intro: 'Say which provider handles which payments.',
      submit: 'Save the routing',
      done: 'The routing is saved.',
      steps: [
        {
          name: 'Routing',
          schema: {
            fields: [
              {
                name: 'primaryProvider',
                label: 'Primary provider',
                type: 'text',
              },
              {
                name: 'fallbackProvider',
                label: 'Fallback provider',
                type: 'text',
              },
              {
                name: 'switchWhenOne',
                label: 'Switch when one fails',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
