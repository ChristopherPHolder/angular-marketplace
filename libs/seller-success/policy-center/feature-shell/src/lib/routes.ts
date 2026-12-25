import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** The rules for selling here. */
export const routes = pagesOf(
  {
    domain: 'seller-success/policy-center',
    access: 'signed-in',
    store: PolicyCenterStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'selling-policies',
      title: 'Selling policies',
      intro: 'Every rule, newest changes first.',
    },
    {
      page: 'detail',
      name: 'selling-policy',
      title: 'Selling policy',
    },
    {
      page: 'ask',
      name: 'acknowledge-a-policy',
      title: 'Acknowledge a policy',
      intro: 'Confirm that you understood a rule.',
      submit: 'I have read it',
      done: 'Your acknowledgement is recorded.',
      steps: [
        {
          name: 'Acknowledgement',
          schema: {
            fields: [
              {
                name: 'policyName',
                label: 'Policy name',
                type: 'text',
                required: true,
              },
              {
                name: 'fullName',
                label: 'Your full name',
                type: 'text',
                required: true,
              },
              {
                name: 'iHaveRead',
                label: 'I have read and understood it',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'policy-compliance',
      title: 'Policy compliance',
      intro: 'Where your shop stands against the rules.',
      views: SELLER_VIEWS,
      all: 'sellers',
      notes: [
        {
          heading: 'New rules',
          text: 'Read changes before they take effect, not after.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'ask-about-a-policy',
      title: 'Ask about a policy',
      intro: 'Not sure what a rule means for you?',
      submit: 'Send the question',
      done: 'We answer within two working days.',
      steps: [
        {
          name: 'Question',
          schema: {
            fields: [
              { name: 'policy', label: 'Policy', type: 'text', required: true },
              {
                name: 'question',
                label: 'Your question',
                type: 'long-text',
                required: true,
              },
              {
                name: 'productConcerns',
                label: 'Product it concerns',
                type: 'link',
              },
            ],
          },
        },
      ],
    },
  ],
);
