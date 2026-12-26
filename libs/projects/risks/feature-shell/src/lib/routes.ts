import { pagesOf } from '@marketplace/core/kinds/feature';
import { RisksStore } from '@marketplace/projects/risks/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** What might go wrong, and what we do about it. */
export const routes = pagesOf(
  {
    domain: 'projects/risks',
    access: 'permission',
    store: RisksStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'risk-register',
      title: 'Risk register',
      intro: 'Risks by project, the worst first.',
    },
    {
      page: 'detail',
      name: 'risk',
      title: 'Risk',
    },
    {
      page: 'create',
      name: 'raise-a-risk',
      title: 'Raise a risk',
      intro: 'Say what worries you before it happens.',
      submit: 'Raise it',
      done: 'The risk is on the register.',
    },
    {
      page: 'overview',
      name: 'risk-heatmap',
      title: 'Risk heatmap',
      intro: 'Likelihood against damage, across projects.',
      notes: [
        {
          heading: 'Old risks',
          text: 'A risk unchanged for months is either gone or ignored. Decide which.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'plan-a-mitigation',
      title: 'Plan a mitigation',
      intro: 'Set out what you will do to lower a risk.',
      submit: 'Save the plan',
      done: 'The mitigation is planned.',
      about: 'case',
      steps: [
        {
          name: 'Mitigation',
          schema: {
            fields: [
              {
                name: 'riskNumber',
                label: 'Risk number',
                type: 'text',
                required: true,
              },
              {
                name: 'action',
                label: 'Action',
                type: 'long-text',
                required: true,
              },
              {
                name: 'who',
                label: 'Who does it',
                type: 'text',
                required: true,
              },
              { name: 'byWhen', label: 'By when', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
