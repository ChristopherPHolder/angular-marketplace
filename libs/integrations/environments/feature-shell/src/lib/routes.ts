import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { EnvironmentsStore } from '@marketplace/integrations/environments/data-access';
import { RELEASE_VIEWS } from '@marketplace/entities/release/ui';

/** Test and live setups of the integrations. */
export const routes = pagesOf(
  {
    domain: 'integrations/environments',
    access: 'permission',
    store: EnvironmentsStore,
    views: RELEASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'integration-environments',
      title: 'Integration environments',
      intro: 'Releases of configuration, by stage.',
    },
    {
      page: 'detail',
      name: 'integration-environment',
      title: 'Integration environment',
    },
    {
      page: 'ask',
      name: 'clone-an-environment',
      title: 'Clone an environment',
      intro: 'Try changes on a copy first.',
      submit: 'Clone it',
      done: 'The copy is being built.',
      steps: [
        {
          name: 'Source',
          schema: {
            fields: [
              {
                name: 'copyFrom',
                label: 'Copy from',
                type: 'choice',
                required: true,
                options: toOptions(['Production', 'Staging', 'Test']),
              },
              {
                name: 'nameNewOne',
                label: 'Name of the new one',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Data',
          schema: {
            fields: [
              {
                name: 'includeSampleData',
                label: 'Include sample data',
                type: 'yes-no',
              },
              {
                name: 'deleteAfterMany',
                label: 'Delete it after how many days',
                type: 'number',
                min: 1,
                max: 90,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'promotion-status',
      title: 'Promotion status',
      intro: 'What has moved from test to live and what waits.',
    },
    {
      page: 'ask',
      name: 'promote-a-configuration',
      title: 'Promote a configuration',
      intro: 'Move a tested setup on, with a way back.',
      submit: 'Promote',
      done: 'The configuration goes live in a few minutes.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'releaseName',
                label: 'Release name',
                type: 'text',
                required: true,
              },
              {
                name: 'target',
                label: 'Target',
                type: 'choice',
                required: true,
                options: toOptions(['Staging', 'Production']),
              },
            ],
          },
        },
        {
          name: 'Safety',
          schema: {
            fields: [
              {
                name: 'wasTested',
                label: 'What was tested',
                type: 'long-text',
                required: true,
              },
              {
                name: 'rollBackAutomatically',
                label: 'Roll back automatically on errors',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
