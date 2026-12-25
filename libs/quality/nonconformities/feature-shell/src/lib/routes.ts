import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NonconformitiesStore } from '@marketplace/quality/nonconformities/data-access';
import { INCIDENT_VIEWS } from '@marketplace/entities/incident/ui';

/** Goods that do not meet the standard. */
export const routes = pagesOf(
  {
    domain: 'quality/nonconformities',
    access: 'permission',
    store: NonconformitiesStore,
    views: INCIDENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'nonconformities',
      title: 'Nonconformities',
      intro: 'Cases of goods out of specification.',
    },
    {
      page: 'detail',
      name: 'nonconformity',
      title: 'Nonconformity',
    },
    {
      page: 'create',
      name: 'report-a-nonconformity',
      title: 'Report a nonconformity',
      intro: 'Say what does not match, and set the goods aside.',
      submit: 'Report it',
      done: 'It is logged and held.',
    },
    {
      page: 'overview',
      name: 'defect-pareto',
      title: 'Defect pareto',
      intro: 'The few faults that make most of the trouble.',
      notes: [
        {
          heading: 'Fix the top three',
          text: 'They usually account for most returns.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'decide-what-to-do-with-stock',
      title: 'Decide what to do with stock',
      intro: 'Rework, return, sell as second or scrap.',
      submit: 'Record the decision',
      done: 'The stock is marked.',
      steps: [
        {
          name: 'Disposition',
          schema: {
            fields: [
              {
                name: 'nonconformityTitle',
                label: 'Nonconformity title',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Rework',
                  'Return to supplier',
                  'Sell as second',
                  'Scrap',
                ]),
              },
              {
                name: 'piecesConcerned',
                label: 'Pieces concerned',
                type: 'number',
                min: 1,
                max: 100000,
              },
            ],
          },
        },
      ],
    },
  ],
);
