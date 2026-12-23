// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/recently-changed': () =>
    import('@marketplace/rules-engine/home/widget-recently-changed').then(
      (m) => m.RecentlyChangedWidget,
    ),
  'home/errors-in-rules': preset('records/explorer/record-list', {
    kind: 'release',
    title: 'Rules that failed',
    empty: 'No rules are failing',
    as: 'rows',
    sort: '-plannedAt',
    filters: [{ name: 'status', value: 'rolled-back' }],
    whenEmpty: 'say',
  }),
  'home/evaluations-today': () =>
    import('@marketplace/rules-engine/home/widget-evaluations-today').then(
      (m) => m.EvaluationsTodayWidget,
    ),
  'fact-models/unused-facts': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Unused facts',
    empty: 'Every fact is used',
    as: 'table',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'archived' }],
    link: 'rules-engine/fact-models/fact-type',
    whenEmpty: 'say',
  }),
  'fact-models/missing-values': preset('records/explorer/record-breakdown', {
    kind: 'document',
    title: 'Where values are missing',
    empty: 'No facts are described',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Models',
    whenEmpty: 'say',
  }),
  'fact-models/schema-changes': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Changed models',
    empty: 'No model has changed',
    as: 'rows',
    sort: '-updatedAt',
    filters: [],
    link: 'rules-engine/fact-models/fact-type',
    whenEmpty: 'say',
  }),
  'simulation/changed-outcomes': () =>
    import('@marketplace/rules-engine/simulation/widget-changed-outcomes').then(
      (m) => m.ChangedOutcomesWidget,
    ),
  'simulation/run-time': () =>
    import('@marketplace/rules-engine/simulation/widget-run-time').then(
      (m) => m.RunTimeWidget,
    ),
  'simulation/coverage': () =>
    import('@marketplace/rules-engine/simulation/widget-coverage').then(
      (m) => m.CoverageWidget,
    ),
  'rule-approvals/waiting-for-me': preset('records/explorer/record-list', {
    kind: 'approval-rule',
    title: 'Waiting for your approval',
    empty: 'Nothing waits for you',
    as: 'rows',
    sort: 'steps',
    filters: [{ name: 'status', value: 'active' }],
    mine: 'approverId',
    whenEmpty: 'say',
  }),
  'rule-approvals/stale-reviews': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Reviews gone stale',
    empty: 'No review is stale',
    as: 'rows',
    sort: 'validFrom',
    filters: [{ name: 'status', value: 'testing' }],
    link: 'rules-engine/rule-approvals/change-review',
    whenEmpty: 'say',
  }),
  'rule-approvals/rejected-changes': () =>
    import(
      '@marketplace/rules-engine/rule-approvals/widget-rejected-changes'
    ).then((m) => m.RejectedChangesWidget),
  'rule-releases/next-release': () =>
    import('@marketplace/rules-engine/rule-releases/widget-next-release').then(
      (m) => m.NextReleaseWidget,
    ),
  'rule-releases/live-version': () =>
    import('@marketplace/rules-engine/rule-releases/widget-live-version').then(
      (m) => m.LiveVersionWidget,
    ),
  'rule-releases/failed-checks': preset('records/explorer/record-breakdown', {
    kind: 'release',
    title: 'Releases by state',
    empty: 'No releases yet',
    by: 'status',
    partLabel: 'State',
    valueLabel: 'Releases',
    whenEmpty: 'say',
  }),
  'eligibility/refused-today': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Refused recently',
    empty: 'Nobody was refused',
    as: 'table',
    sort: '-lastSeenAt',
    filters: [{ name: 'status', value: 'blocked' }],
    whenEmpty: 'say',
  }),
  'eligibility/borderline-cases': () =>
    import(
      '@marketplace/rules-engine/eligibility/widget-borderline-cases'
    ).then((m) => m.BorderlineCasesWidget),
  'eligibility/rule-reach': () =>
    import('@marketplace/rules-engine/eligibility/widget-rule-reach').then(
      (m) => m.RuleReachWidget,
    ),
  'fees-rules/applied-today': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Fees in use',
    empty: 'No fees are applied',
    as: 'rows',
    sort: '-matches',
    filters: [{ name: 'status', value: 'live' }],
    link: 'rules-engine/fees-rules/surcharge-rule',
    whenEmpty: 'say',
  }),
  'fees-rules/complaints': () =>
    import('@marketplace/rules-engine/fees-rules/widget-complaints').then(
      (m) => m.ComplaintsWidget,
    ),
  'fees-rules/stacked-charges': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Stacked charges',
    empty: 'No charges pile up',
    as: 'table',
    sort: 'priority',
    filters: [{ name: 'status', value: 'live' }],
    link: 'rules-engine/fees-rules/surcharge-rule',
    whenEmpty: 'say',
  }),
  'limits/limits-hit': () =>
    import('@marketplace/rules-engine/limits/widget-limits-hit').then(
      (m) => m.LimitsHitWidget,
    ),
  'limits/bot-suspicion': () =>
    import('@marketplace/rules-engine/limits/widget-bot-suspicion').then(
      (m) => m.BotSuspicionWidget,
    ),
  'limits/top-item': () =>
    import('@marketplace/rules-engine/limits/widget-top-item').then(
      (m) => m.TopItemWidget,
    ),
  'routing-rules/misrouted': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Sent to the wrong place',
    empty: 'Every case found its way',
    as: 'rows',
    sort: 'openedAt',
    filters: [{ name: 'status', value: 'open' }],
    whenEmpty: 'say',
  }),
  'routing-rules/rule-order': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'Order of the rules',
    empty: 'No routing rules yet',
    as: 'table',
    sort: 'priority',
    filters: [{ name: 'status', value: 'live' }],
    link: 'rules-engine/routing-rules/routing-rule',
    whenEmpty: 'say',
  }),
  'routing-rules/queue-share': preset('records/explorer/record-breakdown', {
    kind: 'case',
    title: 'Share of the queues',
    empty: 'No cases are waiting',
    by: 'topic',
    partLabel: 'Queue',
    valueLabel: 'Cases',
    whenEmpty: 'say',
  }),
  'notifications-logic/muted-by-rule': preset('records/explorer/record-list', {
    kind: 'notification',
    title: 'Held back messages',
    empty: 'Nothing was muted',
    as: 'grid',
    sort: '-sentAt',
    filters: [{ name: 'status', value: 'archived' }],
    whenEmpty: 'say',
  }),
  'notifications-logic/duplicate-risk': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'notification',
      title: 'Risk of doubles',
      empty: 'No messages yet',
      by: 'topic',
      partLabel: 'Topic',
      valueLabel: 'Messages',
      whenEmpty: 'say',
    },
  ),
  'notifications-logic/channel-mix': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'notification',
      title: 'Mix of channels',
      empty: 'No messages yet',
      by: 'channel',
      partLabel: 'Channel',
      valueLabel: 'Messages',
      whenEmpty: 'say',
    },
  ),
  'rule-library/popular-templates': () =>
    import(
      '@marketplace/rules-engine/rule-library/widget-popular-templates'
    ).then((m) => m.PopularTemplatesWidget),
  'rule-library/new-this-month': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'New in the library',
    empty: 'Nothing new this month',
    as: 'carousel',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'live' }],
    link: 'rules-engine/rule-library/rule-template',
    whenEmpty: 'say',
  }),
  'rule-library/outdated-copies': preset('records/explorer/record-list', {
    kind: 'app',
    title: 'Outdated copies',
    empty: 'Every copy is current',
    as: 'rows',
    sort: 'updatedAt',
    filters: [{ name: 'status', value: 'paused' }],
    link: 'rules-engine/rule-library/rule-template',
    whenEmpty: 'say',
  }),
  'decision-log/unexpected-results': preset('records/explorer/record-list', {
    kind: 'report',
    title: 'Results to look at',
    empty: 'Nothing unexpected',
    as: 'rows',
    sort: '-lastRunAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'rules-engine/decision-log/decision-trace',
    whenEmpty: 'say',
  }),
  'decision-log/slow-rules': () =>
    import('@marketplace/rules-engine/decision-log/widget-slow-rules').then(
      (m) => m.SlowRulesWidget,
    ),
  'decision-log/traces-stored': () =>
    import('@marketplace/rules-engine/decision-log/widget-traces-stored').then(
      (m) => m.TracesStoredWidget,
    ),
};
