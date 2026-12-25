import { pagesOf } from '@marketplace/core/kinds/feature';
import { RequestsForInformationStore } from '@marketplace/sourcing/requests-for-information/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** Asking the market what it can do, before asking what it costs. */
export const routes = pagesOf(
  {
    domain: 'sourcing/requests-for-information',
    access: 'permission',
    store: RequestsForInformationStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'information-requests',
      title: 'Information requests',
      intro: 'Requests you sent, with how many have answered.',
    },
    {
      page: 'detail',
      name: 'information-request',
      title: 'Information request',
    },
    {
      page: 'create',
      name: 'write-an-information-request',
      title: 'Write an information request',
      intro: 'Ask what suppliers offer and can prove.',
      submit: 'Publish it',
      done: 'Published. Suppliers are invited to answer.',
    },
    {
      page: 'overview',
      name: 'response-rate',
      title: 'Response rate',
      intro: 'Who answers and how quickly.',
      notes: [
        {
          heading: 'Fewer questions',
          text: 'Short requests get more answers back.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'score-the-answers',
      title: 'Score the answers',
      intro: 'Rate one supplier’s answers against what you need.',
      submit: 'Save the score',
      done: 'Your score is saved.',
      steps: [
        {
          name: 'Score',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'capability',
                label: 'Capability',
                type: 'number',
                required: true,
                min: 1,
                max: 10,
              },
              {
                name: 'experience',
                label: 'Experience',
                type: 'number',
                required: true,
                min: 1,
                max: 10,
              },
              { name: 'why', label: 'Why', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
