import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccountHealthStore } from '@marketplace/seller-success/account-health/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** Signs that a shop is in good standing. */
export const routes = pagesOf(
  {
    domain: 'seller-success/account-health',
    access: 'signed-in',
    store: AccountHealthStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'health-issues',
      title: 'Health issues',
      intro: 'Problems that affect your standing.',
      views: SELLER_VIEWS,
      all: 'sellers',
    },
    {
      page: 'detail',
      name: 'health-issue',
      title: 'Health issue',
    },
    {
      page: 'ask',
      name: 'appeal-a-health-issue',
      title: 'Appeal a health issue',
      intro: 'Disagree? Give us the facts.',
      submit: 'Send the appeal',
      done: 'We review appeals within three days.',
      steps: [
        {
          name: 'Appeal',
          schema: {
            fields: [
              {
                name: 'issueReference',
                label: 'Issue reference',
                type: 'text',
                required: true,
              },
              {
                name: 'whyWrong',
                label: 'Why is it wrong?',
                type: 'long-text',
                required: true,
              },
              { name: 'proofLink', label: 'Proof link', type: 'link' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'account-health',
      title: 'Account health',
      intro: 'The measures that decide your standing.',
      notes: [
        {
          heading: 'Fix early',
          text: 'A warning is easier to clear than a restriction.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'write-an-action-plan',
      title: 'Write an action plan',
      intro: 'Show how you will stop it happening again.',
      submit: 'Submit the plan',
      done: 'Submitted. We check progress with you.',
      steps: [
        {
          name: 'Plan',
          schema: {
            fields: [
              {
                name: 'issueReference',
                label: 'Issue reference',
                type: 'text',
                required: true,
              },
              {
                name: 'cause',
                label: 'Cause',
                type: 'long-text',
                required: true,
              },
              {
                name: 'willChange',
                label: 'What you will change',
                type: 'long-text',
                required: true,
              },
              {
                name: 'byWhen',
                label: 'By when',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
