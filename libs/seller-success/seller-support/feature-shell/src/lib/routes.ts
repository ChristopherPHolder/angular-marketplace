import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SellerSupportStore } from '@marketplace/seller-success/seller-support/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Help from the people who run the market. */
export const routes = pagesOf(
  {
    domain: 'seller-success/seller-support',
    access: 'signed-in',
    store: SellerSupportStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'my-support-cases',
      title: 'My support cases',
      intro: 'Your questions and their answers.',
    },
    {
      page: 'detail',
      name: 'my-support-case',
      title: 'My support case',
    },
    {
      page: 'create',
      name: 'open-a-support-case',
      title: 'Open a support case',
      intro: 'Tell us what went wrong.',
      submit: 'Send it',
      done: 'We received your case.',
    },
    {
      page: 'overview',
      name: 'support-response',
      title: 'Support response',
      intro: 'How fast answers arrive and what solves most cases.',
      views: SELLER_VIEWS,
      all: 'sellers',
      notes: [
        {
          heading: 'Details help',
          text: 'An order number and a screenshot save a round of questions.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'escalate-a-case',
      title: 'Escalate a case',
      intro: 'Not solved? Ask for another pair of eyes.',
      submit: 'Escalate',
      done: 'A senior colleague will look at it.',
      about: 'case',
      steps: [
        {
          name: 'Escalate',
          schema: {
            fields: [
              {
                name: 'caseNumber',
                label: 'Case number',
                type: 'text',
                required: true,
              },
              {
                name: 'whyNow',
                label: 'Why now?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'businessImpact',
                label: 'Business impact',
                type: 'choice',
                options: toOptions(['Sales blocked', 'Money held', 'Minor']),
              },
            ],
          },
        },
      ],
    },
  ],
);
