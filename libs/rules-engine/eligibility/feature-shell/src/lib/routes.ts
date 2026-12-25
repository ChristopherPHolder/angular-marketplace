import { toOptions } from '@marketplace/core/forms/util';
import { USER_VIEWS } from '@marketplace/entities/user/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EligibilityStore } from '@marketplace/rules-engine/eligibility/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Who may use an offer, a service or a way to pay. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/eligibility',
    access: 'permission',
    store: EligibilityStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'eligibility-rules',
      title: 'Eligibility rules',
      intro: 'Conditions that open or close a door for a customer.',
    },
    {
      page: 'detail',
      name: 'eligibility-rule',
      title: 'Eligibility rule',
    },
    {
      page: 'ask',
      name: 'define-who-qualifies',
      title: 'Define who qualifies',
      intro: 'Say who gets in, in words a colleague can check.',
      submit: 'Save the rule',
      done: 'The rule is a draft until approved.',
      about: 'user',
      steps: [
        {
          name: 'Offer',
          schema: {
            fields: [
              {
                name: 'guards',
                label: 'What it guards',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Pay later',
                  'Free delivery',
                  'Business prices',
                  'Early access',
                ]),
              },
            ],
          },
        },
        {
          name: 'Conditions',
          schema: {
            fields: [
              {
                name: 'lowestNumberOrders',
                label: 'Lowest number of orders',
                type: 'number',
                min: 0,
                max: 1000,
              },
              {
                name: 'accountOlderThan',
                label: 'Account older than days',
                type: 'number',
                min: 0,
                max: 3650,
              },
              { name: 'verifiedOnly', label: 'Verified only', type: 'yes-no' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'eligibility-hit-rate',
      title: 'Eligibility hit rate',
      intro: 'How many pass each rule, and how that moves.',
      views: USER_VIEWS,
      all: 'users',
    },
    {
      page: 'ask',
      name: 'check-one-customer',
      title: 'Check one customer',
      intro: 'See why somebody was let in or turned away.',
      submit: 'Check',
      done: 'These are the rules that applied.',
      about: 'user',
      steps: [
        {
          name: 'Customer',
          schema: {
            fields: [
              {
                name: 'eMailCustomer',
                label: 'E-mail of the customer',
                type: 'text',
                required: true,
              },
              {
                name: 'offer',
                label: 'Offer',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Pay later',
                  'Free delivery',
                  'Business prices',
                  'Early access',
                ]),
              },
              { name: 'asDay', label: 'As of day', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
