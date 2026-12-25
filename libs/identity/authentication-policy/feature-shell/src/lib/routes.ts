import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';
import { POLICY_VIEWS } from '@marketplace/entities/policy/ui';

/** How people must prove who they are. */
export const routes = pagesOf(
  {
    domain: 'identity/authentication-policy',
    access: 'permission',
    store: AuthenticationPolicyStore,
    views: POLICY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sign-in-policies',
      title: 'Sign-in policies',
      intro: 'The rules for passwords and second factors.',
    },
    {
      page: 'detail',
      name: 'sign-in-policy',
      title: 'Sign-in policy',
    },
    {
      page: 'create',
      name: 'write-a-sign-in-policy',
      title: 'Write a sign-in policy',
      intro: 'State what is required, from whom and from when.',
      submit: 'Save the policy',
      done: 'The policy is saved as a draft.',
    },
    {
      page: 'overview',
      name: 'second-factor-adoption',
      title: 'Second factor adoption',
      intro: 'Who protects their account with a second factor.',
    },
    {
      page: 'ask',
      name: 'reset-a-second-factor',
      title: 'Reset a second factor',
      intro: 'A lost phone shouldn’t lock anyone out for good.',
      submit: 'Reset it',
      done: 'The factor is removed. They set up a new one at the next sign-in.',
      about: 'user',
      steps: [
        {
          name: 'Account',
          schema: {
            fields: [
              {
                name: 'accountEMail',
                label: 'Account e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'confirmedWhoThey',
                label: 'How you confirmed who they are',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Video call',
                  'In person',
                  'Manager confirmed',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'happened',
                label: 'What happened',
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
