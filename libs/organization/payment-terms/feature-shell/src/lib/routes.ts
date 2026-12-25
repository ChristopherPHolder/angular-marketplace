import { toOptions } from '@marketplace/core/forms/util';
import { INVOICE_VIEWS } from '@marketplace/entities/invoice/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PaymentTermsStore } from '@marketplace/organization/payment-terms/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** When and how your company pays. */
export const routes = pagesOf(
  {
    domain: 'organization/payment-terms',
    access: 'signed-in',
    store: PaymentTermsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'payment-terms',
      title: 'Payment terms',
      intro: 'Terms agreed for each account.',
    },
    {
      page: 'detail',
      name: 'payment-term',
      title: 'Payment term',
    },
    {
      page: 'ask',
      name: 'request-payment-terms',
      title: 'Request payment terms',
      intro: 'Pay later instead of at checkout.',
      submit: 'Ask for terms',
      done: 'Your request is with our credit team.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'daysPay',
                label: 'Days to pay',
                type: 'choice',
                required: true,
                options: toOptions(['14', '30', '45', '60']),
              },
              {
                name: 'creditLimitWanted',
                label: 'Credit limit wanted',
                type: 'number',
                required: true,
                min: 1000,
                max: 5000000,
              },
              {
                name: 'expectedYearlyPurchases',
                label: 'Expected yearly purchases',
                type: 'number',
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'credit-overview',
      title: 'Credit overview',
      intro: 'What you owe, what is due and what is left.',
      views: INVOICE_VIEWS,
      all: 'invoices',
      notes: [
        {
          heading: 'Pay on time',
          text: 'Late payments can lower the credit limit.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'submit-credit-documents',
      title: 'Submit credit documents',
      intro: 'Send what we need to grant credit.',
      submit: 'Submit them',
      done: 'Received. The review takes a few days.',
      steps: [
        {
          name: 'Documents',
          schema: {
            fields: [
              {
                name: 'annualAccountsLink',
                label: 'Annual accounts link',
                type: 'link',
                required: true,
              },
              {
                name: 'bankReferenceLink',
                label: 'Bank reference link',
                type: 'link',
              },
              {
                name: 'contactQuestions',
                label: 'Contact for questions',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
