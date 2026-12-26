import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApplicationsStore } from '@marketplace/wholesale/applications/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Businesses asking to become dealers. */
export const routes = pagesOf(
  {
    domain: 'wholesale/applications',
    access: 'permission',
    store: ApplicationsStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'dealer-applications',
      title: 'Dealer applications',
      intro: 'The application forms in use, and how many answers each has.',
    },
    {
      page: 'detail',
      name: 'dealer-application',
      title: 'Dealer application',
    },
    {
      page: 'ask',
      name: 'apply-as-a-dealer',
      title: 'Apply as a dealer',
      intro: 'Tell us about your business, and we check it.',
      submit: 'Send my application',
      done: 'Your application is with us. We answer within a week.',
      steps: [
        {
          name: 'Your business',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'taxNumber',
                label: 'Tax number',
                type: 'text',
                required: true,
              },
              { name: 'website', label: 'Website', type: 'link' },
            ],
          },
        },
        {
          name: 'What you want to sell',
          schema: {
            fields: [
              {
                name: 'productGroups',
                label: 'Product groups',
                type: 'long-text',
                required: true,
              },
              {
                name: 'expectedYearlyPurchases',
                label: 'Expected yearly purchases in euro',
                type: 'number',
                min: 1000,
                max: 5000000,
              },
            ],
          },
        },
        {
          name: 'Contact',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Your name',
                type: 'text',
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
                name: 'phone',
                label: 'Phone',
                type: 'phone',
                autocomplete: 'tel',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'application-funnel',
      title: 'Application funnel',
      intro:
        'Where applicants drop out between the first click and the first order.',
    },
    {
      page: 'ask',
      name: 'ask-for-more-proof',
      title: 'Ask for more proof',
      intro: 'Name exactly what is missing, so one reply is enough.',
      submit: 'Send the request',
      done: 'The applicant has been asked. The application waits for them.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'applicationNumber',
                label: 'Application number',
                type: 'text',
                required: true,
              },
              {
                name: 'weNeed',
                label: 'What we need',
                type: 'choices',
                required: true,
                options: toOptions([
                  'Trade register extract',
                  'Tax certificate',
                  'Shop photos',
                  'Bank reference',
                ]),
              },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'explainWhy',
                label: 'Explain why',
                type: 'long-text',
                required: true,
              },
              { name: 'answerBy', label: 'Answer by', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
