import { toOptions } from '@marketplace/core/forms/util';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { UnderwritingStore } from '@marketplace/insurance/underwriting/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Risks a person has to look at. */
export const routes = pagesOf(
  {
    domain: 'insurance/underwriting',
    access: 'permission',
    store: UnderwritingStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'referred-risks',
      title: 'Referred risks',
      intro: 'Cases the rules could not decide.',
    },
    {
      page: 'detail',
      name: 'referred-risk',
      title: 'Referred risk',
    },
    {
      page: 'ask',
      name: 'decide-on-a-risk',
      title: 'Decide on a risk',
      intro: 'Accept, price higher or decline.',
      submit: 'Record the decision',
      done: 'The applicant gets our answer.',
      steps: [
        {
          name: 'Risk',
          schema: {
            fields: [
              {
                name: 'referralNumber',
                label: 'Referral number',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Accept',
                  'Accept with surcharge',
                  'Decline',
                ]),
              },
            ],
          },
        },
        {
          name: 'Terms',
          schema: {
            fields: [
              {
                name: 'surchargePercent',
                label: 'Surcharge in percent',
                type: 'number',
                min: 0,
                max: 300,
              },
              { name: 'condition', label: 'Condition', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'underwriting-load',
      title: 'Underwriting load',
      intro: 'Referrals waiting, and how long they take.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'ask',
      name: 'write-an-underwriting-rule',
      title: 'Write an underwriting rule',
      intro: 'Let the plain cases decide themselves.',
      submit: 'Save the rule',
      done: 'The rule is drafted for approval.',
      steps: [
        {
          name: 'Rule',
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
                name: 'appliesProduct',
                label: 'Applies to product',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Condition',
          schema: {
            fields: [
              {
                name: 'referWhenValue',
                label: 'Refer when value above',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              {
                name: 'referWhenEarlier',
                label: 'Refer when earlier claims at least',
                type: 'number',
                min: 0,
                max: 20,
              },
              {
                name: 'declineOutright',
                label: 'Decline outright',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
