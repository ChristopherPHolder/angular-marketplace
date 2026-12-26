import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SatisfactionStore } from '@marketplace/helpdesk/satisfaction/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** What customers thought of the help. */
export const routes = pagesOf(
  {
    domain: 'helpdesk/satisfaction',
    access: 'permission',
    store: SatisfactionStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'survey-answers',
      title: 'Survey answers',
      intro: 'Surveys and the answers they gathered.',
    },
    {
      page: 'detail',
      name: 'survey-answer',
      title: 'Survey answer',
    },
    {
      page: 'create',
      name: 'design-a-satisfaction-survey',
      title: 'Design a satisfaction survey',
      intro: 'Ask a few short questions after a ticket is solved.',
      submit: 'Save the survey',
      done: 'The survey is saved.',
    },
    {
      page: 'overview',
      name: 'satisfaction-trend',
      title: 'Satisfaction trend',
      intro: 'Whether people are happier than last month.',
      notes: [
        {
          heading: 'Read the words',
          text: 'A score says that something is wrong. The comment says what.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'follow-up-a-bad-score',
      title: 'Follow up a bad score',
      intro: 'Call or write when somebody left unhappy.',
      submit: 'Record the follow-up',
      done: 'Noted on the ticket.',
      steps: [
        {
          name: 'Follow-up',
          schema: {
            fields: [
              {
                name: 'ticketNumber',
                label: 'Ticket number',
                type: 'text',
                required: true,
              },
              {
                name: 'did',
                label: 'What you did',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Called',
                  'Wrote',
                  'Offered a voucher',
                  'Nothing possible',
                ]),
              },
              { name: 'notes', label: 'Notes', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
