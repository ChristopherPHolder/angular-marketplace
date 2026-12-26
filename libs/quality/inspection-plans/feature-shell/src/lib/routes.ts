import { pagesOf } from '@marketplace/core/kinds/feature';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** What to check, and how closely. */
export const routes = pagesOf(
  {
    domain: 'quality/inspection-plans',
    access: 'permission',
    store: InspectionPlansStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'inspection-plans',
      title: 'Inspection plans',
      intro: 'Plans by product group.',
    },
    {
      page: 'detail',
      name: 'inspection-plan',
      title: 'Inspection plan',
    },
    {
      page: 'create',
      name: 'write-an-inspection-plan',
      title: 'Write an inspection plan',
      intro: 'List the checks an inspector runs.',
      submit: 'Save the plan',
      done: 'The plan is saved.',
    },
    {
      page: 'overview',
      name: 'inspection-coverage',
      title: 'Inspection coverage',
      intro: 'Which goods have a plan and which slip through.',
      notes: [
        {
          heading: 'Start with risk',
          text: 'Children’s things and electrics first. Plain cloth can wait.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'sample-size-rules',
      title: 'Sample size rules',
      intro: 'How many pieces to check from a delivery.',
      submit: 'Save the rules',
      done: 'The sampling rules are saved.',
      steps: [
        {
          name: 'Sampling',
          schema: {
            fields: [
              {
                name: 'smallLotsPieces',
                label: 'Small lots, pieces',
                type: 'number',
                min: 1,
                max: 500,
              },
              {
                name: 'largeLotsPercent',
                label: 'Large lots, percent',
                type: 'number',
                min: 1,
                max: 100,
              },
              {
                name: 'doubleAfterRejection',
                label: 'Double after a rejection',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
