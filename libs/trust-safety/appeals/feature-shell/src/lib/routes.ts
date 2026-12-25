import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AppealsStore } from '@marketplace/trust-safety/appeals/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** People who disagree with a decision. */
export const routes = pagesOf(
  {
    domain: 'trust-safety/appeals',
    access: 'permission',
    store: AppealsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'appeals',
      title: 'Appeals',
      intro: 'Objections waiting for a second look.',
    },
    {
      page: 'detail',
      name: 'appeal',
      title: 'Appeal',
    },
    {
      page: 'ask',
      name: 'file-an-appeal',
      title: 'File an appeal',
      intro: 'Tell us why the decision was wrong.',
      submit: 'File the appeal',
      done: 'Your appeal is filed. Somebody who wasn’t involved reads it.',
      about: 'case',
      steps: [
        {
          name: 'Decision',
          schema: {
            fields: [
              {
                name: 'referenceDecision',
                label: 'Reference of the decision',
                type: 'text',
                required: true,
              },
              {
                name: 'ask',
                label: 'What you ask for',
                type: 'choice',
                required: true,
                options: toOptions(['Reverse it', 'Shorten it', 'Explain it']),
              },
            ],
          },
        },
        {
          name: 'Your view',
          schema: {
            fields: [
              {
                name: 'whyWrong',
                label: 'Why it is wrong',
                type: 'long-text',
                required: true,
              },
              { name: 'linkEvidence', label: 'Link to evidence', type: 'link' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'appeal-outcomes',
      title: 'Appeal outcomes',
      intro: 'How often we change our mind, and on what.',
    },
    {
      page: 'ask',
      name: 'decide-an-appeal',
      title: 'Decide an appeal',
      intro: 'Look at it fresh before you confirm or reverse.',
      submit: 'Decide',
      done: 'The decision is recorded and the person is told.',
      about: 'case',
      steps: [
        {
          name: 'Appeal',
          schema: {
            fields: [
              {
                name: 'appealNumber',
                label: 'Appeal number',
                type: 'text',
                required: true,
              },
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions(['Upheld', 'Partly reversed', 'Reversed']),
              },
            ],
          },
        },
        {
          name: 'Reasoning',
          schema: {
            fields: [
              {
                name: 'explainOutcome',
                label: 'Explain the outcome',
                type: 'long-text',
                required: true,
              },
              {
                name: 'restoreContentNow',
                label: 'Restore the content now',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
