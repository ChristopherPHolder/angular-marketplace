import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DisclosuresStore } from '@marketplace/sustainability/disclosures/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** The yearly account to authorities and the public. */
export const routes = pagesOf(
  {
    domain: 'sustainability/disclosures',
    access: 'permission',
    store: DisclosuresStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sustainability-disclosures',
      title: 'Sustainability disclosures',
      intro: 'Disclosures and their state.',
    },
    {
      page: 'detail',
      name: 'disclosure',
      title: 'Disclosure',
    },
    {
      page: 'ask',
      name: 'draft-a-disclosure',
      title: 'Draft a disclosure',
      intro: 'Set up a report for a year and a standard.',
      submit: 'Create the draft',
      done: 'The draft is started.',
      steps: [
        {
          name: 'Report',
          schema: {
            fields: [
              {
                name: 'titleDisclosure',
                label: 'Title of the disclosure',
                type: 'text',
                required: true,
              },
              {
                name: 'reportingYear',
                label: 'Reporting year',
                type: 'number',
                required: true,
                min: 2000,
                max: 2100,
              },
              {
                name: 'framework',
                label: 'Framework',
                type: 'choice',
                required: true,
                options: toOptions([
                  'European rules',
                  'Global standard',
                  'Voluntary',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'disclosure-readiness',
      title: 'Disclosure readiness',
      intro: 'Which data points are still missing.',
      notes: [
        {
          heading: 'Proof for each',
          text: 'An auditor asks where a figure came from. Keep the answer with it.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-a-data-point',
      title: 'Assign a data point',
      intro: 'Make somebody responsible for one figure.',
      submit: 'Assign it',
      done: 'The person is asked for it.',
      steps: [
        {
          name: 'Data point',
          schema: {
            fields: [
              {
                name: 'figureWanted',
                label: 'Figure wanted',
                type: 'text',
                required: true,
              },
              {
                name: 'personWhoProvides',
                label: 'Person who provides it',
                type: 'text',
                required: true,
              },
              { name: 'due', label: 'Due on', type: 'date', required: true },
            ],
          },
        },
      ],
    },
  ],
);
