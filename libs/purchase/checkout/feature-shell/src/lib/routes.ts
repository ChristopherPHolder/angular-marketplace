import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** From a full bag to a paid order. */
export const routes = pagesOf(
  {
    domain: 'purchase/checkout',
    store: CheckoutStore,
    views: ORDER_VIEWS,
    actions: [
      { name: 'transport.quote', label: 'Have it delivered', icon: 'truck' },
    ],
  },
  [
    {
      page: 'own',
      name: 'checkout',
      title: 'Checkout',
      signedIn: true,
      load: async () =>
        (await import('@marketplace/purchase/checkout/feature-checkout'))
          .CheckoutPage,
    },
    {
      page: 'ask',
      name: 'guest-checkout',
      title: 'Guest checkout',
      intro:
        'No account needed. We only use your e-mail address for this order.',
      submit: 'Pay as a guest',
      done: 'Thank you. We sent the confirmation to your e-mail address.',
      about: 'order',
      steps: [
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                autocomplete: 'tel',
              },
            ],
          },
        },
        {
          name: 'Address',
          schema: {
            fields: [
              {
                name: 'streetNumber',
                label: 'Street and number',
                type: 'text',
                required: true,
                autocomplete: 'street-address',
              },
              {
                name: 'postalCode',
                label: 'Postal code',
                type: 'text',
                required: true,
                autocomplete: 'postal-code',
              },
              {
                name: 'city',
                label: 'City',
                type: 'text',
                required: true,
                autocomplete: 'address-level2',
              },
            ],
          },
        },
        {
          name: 'Payment',
          schema: {
            fields: [
              {
                name: 'wantPay',
                label: 'How do you want to pay?',
                type: 'choice',
                required: true,
                options: toOptions(['Card', 'Bank transfer', 'Wallet']),
              },
              {
                name: 'iAgreeTerms',
                label: 'I agree to the terms',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'detail',
      name: 'confirmation',
      title: 'Confirmation',
      isEnd: true,
    },
  ],
);
