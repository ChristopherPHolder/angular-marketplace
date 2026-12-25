import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MetricDefinitionsStore } from '@marketplace/reporting/metric-definitions/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** One agreed meaning for every figure. */
export const routes = pagesOf(
  {
    domain: 'reporting/metric-definitions',
    access: 'permission',
    store: MetricDefinitionsStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'defined-figures',
      title: 'Defined figures',
      intro: 'Figures with their definitions.',
    },
    {
      page: 'detail',
      name: 'defined-figure',
      title: 'Defined figure',
    },
    {
      page: 'ask',
      name: 'define-a-figure',
      title: 'Define a figure',
      intro: 'Write down what counts, so two reports agree.',
      submit: 'Define it',
      done: 'The figure is saved and marked as proposed.',
      steps: [
        {
          name: 'Figure',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'unit',
                label: 'Unit',
                type: 'choice',
                required: true,
                options: toOptions(['Count', 'Money', 'Percent', 'Seconds']),
              },
            ],
          },
        },
        {
          name: 'Meaning',
          schema: {
            fields: [
              {
                name: 'calculated',
                label: 'How it is calculated',
                type: 'long-text',
                required: true,
              },
              {
                name: 'excluded',
                label: 'What is excluded',
                type: 'long-text',
              },
              {
                name: 'ownerEMail',
                label: 'Owner e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'figure-usage',
      title: 'Figure usage',
      intro: 'Which reports use which figure.',
    },
    {
      page: 'ask',
      name: 'propose-a-change-to-a-figure',
      title: 'Propose a change to a figure',
      intro: 'A changed definition changes history, so explain it.',
      submit: 'Propose it',
      done: 'The owner has your proposal.',
      steps: [
        {
          name: 'Proposal',
          schema: {
            fields: [
              {
                name: 'figureName',
                label: 'Figure name',
                type: 'text',
                required: true,
              },
              {
                name: 'newDefinition',
                label: 'New definition',
                type: 'long-text',
                required: true,
              },
              {
                name: 'fromWhichDate',
                label: 'From which date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
