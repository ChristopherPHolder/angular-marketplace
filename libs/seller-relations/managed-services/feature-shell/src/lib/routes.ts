import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import { PARTNER_VIEWS } from '@marketplace/entities/partner/ui';

/** Helpers that sellers can hire. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/managed-services',
    access: 'permission',
    store: ManagedServicesStore,
    views: PARTNER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-providers-for-sellers',
      title: 'Service providers for sellers',
      intro: 'Photographers, agencies and others we recommend.',
    },
    {
      page: 'detail',
      name: 'seller-service-provider',
      title: 'Seller service provider',
    },
    {
      page: 'ask',
      name: 'list-a-service-provider',
      title: 'List a service provider',
      intro: 'Add somebody who helps sellers sell.',
      submit: 'List them',
      done: 'The provider is listed once checked.',
      steps: [
        {
          name: 'Provider',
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
                name: 'service',
                label: 'Service',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Photography',
                  'Translation',
                  'Advertising',
                  'Accounting',
                  'Fulfilment',
                ]),
              },
            ],
          },
        },
        {
          name: 'Contact',
          schema: {
            fields: [
              {
                name: 'website',
                label: 'Website',
                type: 'link',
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
                name: 'makesThemGood',
                label: 'What makes them good',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'service-uptake',
      title: 'Service uptake',
      intro: 'Which services sellers book and how they rate them.',
    },
    {
      page: 'ask',
      name: 'match-a-seller-to-help',
      title: 'Match a seller to help',
      intro: 'Connect a seller’s problem with someone who solves it.',
      submit: 'Make the introduction',
      done: 'Both have each other’s contact now.',
      steps: [
        {
          name: 'Need',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'helpNeeded',
                label: 'Help needed with',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Budget',
          schema: {
            fields: [
              {
                name: 'monthlyBudgetEuro',
                label: 'Monthly budget in euro',
                type: 'number',
                min: 0,
                max: 100000,
              },
              { name: 'startBy', label: 'Start by', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
