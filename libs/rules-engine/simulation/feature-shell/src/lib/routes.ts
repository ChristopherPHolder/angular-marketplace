import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SimulationStore } from '@marketplace/rules-engine/simulation/data-access';
import { EXPERIMENT_VIEWS } from '@marketplace/entities/experiment/ui';

/** Trying a change on old data before real people meet it. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/simulation',
    access: 'permission',
    store: SimulationStore,
    views: EXPERIMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'simulations',
      title: 'Simulations',
      intro: 'Trial runs, and what each would have changed.',
    },
    {
      page: 'detail',
      name: 'simulation-result',
      title: 'Simulation result',
    },
    {
      page: 'ask',
      name: 'run-a-simulation',
      title: 'Run a simulation',
      intro: 'Try a rule set on past cases, safely.',
      submit: 'Run it',
      done: 'The run has started. We tell you when it is done.',
      steps: [
        {
          name: 'Run',
          schema: {
            fields: [
              {
                name: 'ruleSet',
                label: 'Rule set',
                type: 'text',
                required: true,
              },
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Sample',
          schema: {
            fields: [
              {
                name: 'shareCasesPercent',
                label: 'Share of cases in percent',
                type: 'number',
                min: 1,
                max: 100,
              },
              {
                name: 'compareCurrentRules',
                label: 'Compare with current rules',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'simulation-accuracy',
      title: 'Simulation accuracy',
      intro: 'How close past simulations came to what really happened.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'ask',
      name: 'replay-past-traffic',
      title: 'Replay past traffic',
      intro: 'Send last week’s requests through a new rule set.',
      submit: 'Replay',
      done: 'The replay is queued.',
      steps: [
        {
          name: 'Traffic',
          schema: {
            fields: [
              {
                name: 'whichDay',
                label: 'Which day',
                type: 'date',
                required: true,
              },
              {
                name: 'ruleSet',
                label: 'Rule set',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Speed',
          schema: {
            fields: [
              {
                name: 'speed',
                label: 'Speed',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Real time',
                  'Ten times faster',
                  'As fast as possible',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
