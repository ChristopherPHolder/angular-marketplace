import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ScenariosStore } from '@marketplace/planning/scenarios/data-access';
import { EXPERIMENT_VIEWS } from '@marketplace/entities/experiment/ui';

/** Trying a decision on paper first. */
export const routes = pagesOf(
  {
    domain: 'planning/scenarios',
    access: 'permission',
    store: ScenariosStore,
    views: EXPERIMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'what-if-scenarios',
      title: 'What-if scenarios',
      intro: 'Scenarios built so far.',
    },
    {
      page: 'detail',
      name: 'what-if-scenario',
      title: 'What-if scenario',
    },
    {
      page: 'ask',
      name: 'build-a-scenario',
      title: 'Build a scenario',
      intro: 'Change an assumption and see what follows.',
      submit: 'Build it',
      done: 'The scenario is calculated.',
      steps: [
        {
          name: 'Scenario',
          schema: {
            fields: [
              {
                name: 'scenarioName',
                label: 'Scenario name',
                type: 'text',
                required: true,
              },
              {
                name: 'changes',
                label: 'What changes?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Demand',
                  'Price',
                  'Lead time',
                  'Capacity',
                ]),
              },
              {
                name: 'byManyPercent',
                label: 'By how many percent',
                type: 'number',
                required: true,
                min: -100,
                max: 500,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'scenario-comparison',
      title: 'Scenario comparison',
      intro: 'Scenarios side by side.',
      notes: [
        {
          heading: 'One thing at a time',
          text: 'Change two assumptions and you cannot tell which made the difference.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'adopt-a-scenario',
      title: 'Adopt a scenario',
      intro: 'Make the chosen version the real plan.',
      submit: 'Adopt it',
      done: 'The plan now follows this scenario.',
      steps: [
        {
          name: 'Adoption',
          schema: {
            fields: [
              {
                name: 'nameScenario',
                label: 'Name of the scenario',
                type: 'text',
                required: true,
              },
              {
                name: 'whyThisOne',
                label: 'Why this one?',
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
