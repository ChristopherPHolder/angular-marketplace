import { pagesOf } from '@marketplace/core/kinds/feature';
import { PoliciesStore } from '@marketplace/compliance/policies/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Rules everybody should know. */
export const routes = pagesOf(
  {
    domain: 'compliance/policies',
    access: 'permission',
    store: PoliciesStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'policies',
      title: 'Policies',
      intro: 'The rules of the company.',
      always: { kind: 'policy' },
    },
    {
      page: 'detail',
      name: 'policy',
      title: 'Policy',
    },
    {
      page: 'ask',
      name: 'confirm-a-policy',
      title: 'Confirm a policy',
      intro: 'Read it first. Your name is kept with the date.',
      submit: 'I have read it',
      done: 'Thank you. Your name is on it.',
      steps: [
        {
          name: 'Confirm',
          schema: {
            fields: [
              {
                name: 'whichPolicy',
                label: 'Which policy?',
                type: 'text',
                required: true,
              },
              {
                name: 'iHaveRead',
                label: 'I have read and understood it',
                type: 'yes-no',
                required: true,
              },
              {
                name: 'questionsStillHave',
                label: 'Questions you still have',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
