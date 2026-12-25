import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import { EXPERIMENT_VIEWS } from '@marketplace/entities/experiment/ui';

/** Trying two ways and keeping the better. */
export const routes = pagesOf(
  {
    domain: 'personalization/a-b-tests',
    access: 'permission',
    store: ABTestsStore,
    views: EXPERIMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tests',
      title: 'Tests',
      intro: 'Experiments running and finished.',
    },
    {
      page: 'detail',
      name: 'test-result',
      title: 'Test result',
    },
    {
      page: 'create',
      name: 'plan-a-test',
      title: 'Plan a test',
      intro: 'State what you expect before you look.',
      submit: 'Plan it',
      done: 'The test is planned.',
    },
    {
      page: 'overview',
      name: 'test-calendar',
      title: 'Test calendar',
      intro: 'What runs when, so tests don’t collide.',
    },
    {
      page: 'ask',
      name: 'stop-a-test-early',
      title: 'Stop a test early',
      intro: 'Stop for harm or a fault, not for impatience.',
      submit: 'Stop it',
      done: 'The test is stopped and everybody sees the chosen version.',
      steps: [
        {
          name: 'Test',
          schema: {
            fields: [
              {
                name: 'testName',
                label: 'Test name',
                type: 'text',
                required: true,
              },
              {
                name: 'keep',
                label: 'Keep',
                type: 'choice',
                required: true,
                options: toOptions(['The original', 'The variant']),
              },
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
