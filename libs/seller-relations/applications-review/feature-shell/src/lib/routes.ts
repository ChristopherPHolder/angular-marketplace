import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApplicationsReviewStore } from '@marketplace/seller-relations/applications-review/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Who may start selling. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/applications-review',
    access: 'permission',
    store: ApplicationsReviewStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-applications',
      title: 'Seller applications',
      intro: 'Application forms and the answers waiting on each.',
    },
    {
      page: 'detail',
      name: 'seller-application',
      title: 'Seller application',
    },
    {
      page: 'ask',
      name: 'decide-an-application',
      title: 'Decide an application',
      intro: 'Accept, decline or ask again, always with a reason.',
      submit: 'Record the decision',
      done: 'The applicant gets our answer today.',
      steps: [
        {
          name: 'Application',
          schema: {
            fields: [
              {
                name: 'applicationNumber',
                label: 'Application number',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Decline', 'Ask for more']),
              },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'tellThem',
                label: 'What you tell them',
                type: 'long-text',
                required: true,
              },
              {
                name: 'limitSalesStart',
                label: 'Limit sales at the start',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'application-mix',
      title: 'Application mix',
      intro: 'Who applies, from where and for which categories.',
    },
    {
      page: 'ask',
      name: 'design-the-application',
      title: 'Design the application',
      intro: 'Ask only what you will use.',
      submit: 'Save the design',
      done: 'The form is updated for the next applicant.',
      steps: [
        {
          name: 'Questions',
          schema: {
            fields: [
              {
                name: 'whichForm',
                label: 'Which form',
                type: 'text',
                required: true,
              },
              {
                name: 'questionsAsk',
                label: 'Questions to ask',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Proof',
          schema: {
            fields: [
              {
                name: 'documentsRequired',
                label: 'Documents required',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Identity document',
                  'Trade register',
                  'Tax number',
                  'Sample photos',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
