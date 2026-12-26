import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** How far we trust customers to pay later. */
export const routes = pagesOf(
  {
    domain: 'treasury/credit-risk',
    access: 'permission',
    store: CreditRiskStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'credit-files',
      title: 'Credit files',
      intro: 'Companies we give credit to.',
    },
    {
      page: 'detail',
      name: 'credit-file',
      title: 'Credit file',
    },
    {
      page: 'ask',
      name: 'assess-credit',
      title: 'Assess credit',
      intro: 'Look at a customer before giving them credit.',
      submit: 'Save the assessment',
      done: 'The assessment is filed.',
      steps: [
        {
          name: 'Assessment',
          schema: {
            fields: [
              {
                name: 'customerCompany',
                label: 'Customer company',
                type: 'text',
                required: true,
              },
              {
                name: 'requestedLimit',
                label: 'Requested limit',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'rating',
                label: 'Rating',
                type: 'choice',
                required: true,
                options: toOptions(['Strong', 'Fair', 'Weak']),
              },
              { name: 'sourcesUsed', label: 'Sources used', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'exposure-by-customer',
      title: 'Exposure by customer',
      intro: 'Who owes us the most.',
      notes: [
        {
          heading: 'Concentration',
          text: 'One customer above a fifth of the total deserves a talk.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'change-a-credit-limit',
      title: 'Change a credit limit',
      intro: 'Raise or lower what a customer may owe.',
      submit: 'Change it',
      done: 'The new limit applies.',
      steps: [
        {
          name: 'Limit',
          schema: {
            fields: [
              {
                name: 'companyConcerned',
                label: 'Company concerned',
                type: 'text',
                required: true,
              },
              {
                name: 'newLimit',
                label: 'New limit',
                type: 'number',
                required: true,
                min: 0,
                max: 10000000,
              },
              {
                name: 'reasonChange',
                label: 'Reason for the change',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
