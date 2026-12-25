import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RuleReleasesStore } from '@marketplace/rules-engine/rule-releases/data-access';
import { RELEASE_VIEWS } from '@marketplace/entities/release/ui';

/** Putting approved rules to work, and taking them back. */
export const routes = pagesOf(
  {
    domain: 'rules-engine/rule-releases',
    access: 'permission',
    store: RuleReleasesStore,
    views: RELEASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'rule-releases',
      title: 'Rule releases',
      intro: 'What went out, what is planned and what was rolled back.',
    },
    {
      page: 'detail',
      name: 'rule-release',
      title: 'Rule release',
    },
    {
      page: 'ask',
      name: 'schedule-a-rule-release',
      title: 'Schedule a rule release',
      intro: 'Choose when approved rules start to count.',
      submit: 'Schedule it',
      done: 'It goes live at the time you chose.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'ruleSet',
                label: 'Rule set',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'timeDay',
                label: 'Time of day',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Rollout',
          schema: {
            fields: [
              {
                name: 'startSharePercent',
                label: 'Start with share in percent',
                type: 'number',
                min: 1,
                max: 100,
              },
              {
                name: 'rollBackBy',
                label: 'Roll back by itself if errors rise',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'release-outcomes',
      title: 'Release outcomes',
      intro: 'What each release changed in decisions and complaints.',
      views: BUSINESS_RULE_VIEWS,
      all: 'businessRules',
    },
    {
      page: 'ask',
      name: 'roll-back-a-release',
      title: 'Roll back a release',
      intro: 'Return to what worked, and note why.',
      submit: 'Roll it back',
      done: 'The previous version is running again.',
      steps: [
        {
          name: 'Release',
          schema: {
            fields: [
              {
                name: 'releaseName',
                label: 'Release name',
                type: 'text',
                required: true,
              },
              {
                name: 'wentWrong',
                label: 'What went wrong',
                type: 'long-text',
                required: true,
              },
              { name: 'tellTeam', label: 'Tell the team', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
