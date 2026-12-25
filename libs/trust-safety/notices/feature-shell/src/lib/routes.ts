import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import { ABUSE_REPORT_VIEWS } from '@marketplace/entities/abuse-report/ui';

/** Formal notices that content breaks the law. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/notices',
    access: 'permission',
    store: NoticesStore,
    views: ABUSE_REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'legal-notices',
      title: 'Legal notices',
      intro: 'Notices received, with the time left to answer.',
    },
    {
      page: 'detail',
      name: 'legal-notice',
      title: 'Legal notice',
    },
    {
      page: 'ask',
      name: 'submit-a-legal-notice',
      title: 'Submit a legal notice',
      intro: 'Tell us what you believe is illegal, and why.',
      submit: 'Submit the notice',
      done: 'We received your notice. You get a reference and an answer.',
      steps: [
        {
          name: 'Content',
          schema: {
            fields: [
              {
                name: 'addressContent',
                label: 'Address of the content',
                type: 'link',
                required: true,
              },
              {
                name: 'kindBreach',
                label: 'What kind of breach',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Intellectual property',
                  'Illegal goods',
                  'Privacy',
                  'Defamation',
                  'Other',
                ]),
              },
            ],
          },
        },
        {
          name: 'Your grounds',
          schema: {
            fields: [
              {
                name: 'whyUnlawful',
                label: 'Why it is unlawful',
                type: 'long-text',
                required: true,
              },
              {
                name: 'lawRightRely',
                label: 'Law or right you rely on',
                type: 'text',
              },
            ],
          },
        },
        {
          name: 'You',
          schema: {
            fields: [
              {
                name: 'nameOrganisation',
                label: 'Your name or organisation',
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
                name: 'iStateThis',
                label: 'I state this in good faith',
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
      name: 'notice-volume',
      title: 'Notice volume',
      intro: 'How many notices arrive, from whom and how they end.',
    },
    {
      page: 'ask',
      name: 'answer-a-notifier',
      title: 'Answer a notifier',
      intro: 'Explain what we decided and how to object.',
      submit: 'Send the answer',
      done: 'The answer is sent and filed with the notice.',
      steps: [
        {
          name: 'Answer',
          schema: {
            fields: [
              {
                name: 'noticeNumber',
                label: 'Notice number',
                type: 'text',
                required: true,
              },
              {
                name: 'weDid',
                label: 'What we did',
                type: 'choice',
                required: true,
                options: toOptions(['Removed', 'Restricted', 'Left online']),
              },
            ],
          },
        },
        {
          name: 'Wording',
          schema: {
            fields: [
              {
                name: 'explanation',
                label: 'Explanation',
                type: 'long-text',
                required: true,
              },
              {
                name: 'includeAppeal',
                label: 'Include how to appeal',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
