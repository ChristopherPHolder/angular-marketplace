import { toOptions } from '@marketplace/core/forms/util';
import { RELEASE_VIEWS } from '@marketplace/entities/release/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/rules-engine/home/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** Sets of rules that steer the market without a release. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/home',
    access: 'permission',
    store: HomeStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rule-sets',
      title: 'Rule sets',
      intro: 'Rules that belong together and change together.',
    },
    {
      page: 'detail',
      name: 'rule-set',
      title: 'Rule set',
    },
    {
      page: 'ask',
      name: 'create-a-rule-set',
      title: 'Create a rule set',
      intro: 'Start a set for one decision the market has to make.',
      submit: 'Create it',
      done: 'The set is empty and waiting for rules.',
      steps: [
        {
          name: 'Set',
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
                name: 'decides',
                label: 'What it decides',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Start',
          schema: {
            fields: [
              {
                name: 'whenRulesDisagree',
                label: 'When rules disagree',
                type: 'choice',
                required: true,
                options: toOptions([
                  'First match wins',
                  'Strictest wins',
                  'All apply',
                ]),
              },
              { name: 'owner', label: 'Owner', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'rules-overview',
      title: 'Rules overview',
      intro: 'How many rules run, what changed lately, and what waits.',
      views: RELEASE_VIEWS,
      all: 'releases',
    },
    {
      page: 'ask',
      name: 'clone-a-rule-set',
      title: 'Clone a rule set',
      intro: 'Begin from a set that works, and adjust from there.',
      submit: 'Make the copy',
      done: 'The copy is a draft, so nothing changes yet.',
      steps: [
        {
          name: 'Copy',
          schema: {
            fields: [
              {
                name: 'setCopy',
                label: 'Set to copy',
                type: 'text',
                required: true,
              },
              {
                name: 'nameCopy',
                label: 'Name of the copy',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Scope',
          schema: {
            fields: [
              { name: 'market', label: 'Market', type: 'text' },
              {
                name: 'keepTestCases',
                label: 'Keep the test cases',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
