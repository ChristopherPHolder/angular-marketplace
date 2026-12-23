// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/recently-changed': () =>
    import('@marketplace/rules-engine/home/widget-recently-changed').then(
      (m) => m.RecentlyChangedWidget,
    ),
  'home/errors-in-rules': () =>
    import('@marketplace/rules-engine/home/widget-errors-in-rules').then(
      (m) => m.ErrorsInRulesWidget,
    ),
  'home/evaluations-today': () =>
    import('@marketplace/rules-engine/home/widget-evaluations-today').then(
      (m) => m.EvaluationsTodayWidget,
    ),
  'fact-models/unused-facts': () =>
    import('@marketplace/rules-engine/fact-models/widget-unused-facts').then(
      (m) => m.UnusedFactsWidget,
    ),
  'fact-models/missing-values': () =>
    import('@marketplace/rules-engine/fact-models/widget-missing-values').then(
      (m) => m.MissingValuesWidget,
    ),
  'fact-models/schema-changes': () =>
    import('@marketplace/rules-engine/fact-models/widget-schema-changes').then(
      (m) => m.SchemaChangesWidget,
    ),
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
  'rule-approvals/waiting-for-me': () =>
    import(
      '@marketplace/rules-engine/rule-approvals/widget-waiting-for-me'
    ).then((m) => m.WaitingForMeWidget),
  'rule-approvals/stale-reviews': () =>
    import(
      '@marketplace/rules-engine/rule-approvals/widget-stale-reviews'
    ).then((m) => m.StaleReviewsWidget),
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
  'rule-releases/failed-checks': () =>
    import('@marketplace/rules-engine/rule-releases/widget-failed-checks').then(
      (m) => m.FailedChecksWidget,
    ),
  'eligibility/refused-today': () =>
    import('@marketplace/rules-engine/eligibility/widget-refused-today').then(
      (m) => m.RefusedTodayWidget,
    ),
  'eligibility/borderline-cases': () =>
    import(
      '@marketplace/rules-engine/eligibility/widget-borderline-cases'
    ).then((m) => m.BorderlineCasesWidget),
  'eligibility/rule-reach': () =>
    import('@marketplace/rules-engine/eligibility/widget-rule-reach').then(
      (m) => m.RuleReachWidget,
    ),
  'fees-rules/applied-today': () =>
    import('@marketplace/rules-engine/fees-rules/widget-applied-today').then(
      (m) => m.AppliedTodayWidget,
    ),
  'fees-rules/complaints': () =>
    import('@marketplace/rules-engine/fees-rules/widget-complaints').then(
      (m) => m.ComplaintsWidget,
    ),
  'fees-rules/stacked-charges': () =>
    import('@marketplace/rules-engine/fees-rules/widget-stacked-charges').then(
      (m) => m.StackedChargesWidget,
    ),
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
  'routing-rules/misrouted': () =>
    import('@marketplace/rules-engine/routing-rules/widget-misrouted').then(
      (m) => m.MisroutedWidget,
    ),
  'routing-rules/rule-order': () =>
    import('@marketplace/rules-engine/routing-rules/widget-rule-order').then(
      (m) => m.RuleOrderWidget,
    ),
  'routing-rules/queue-share': () =>
    import('@marketplace/rules-engine/routing-rules/widget-queue-share').then(
      (m) => m.QueueShareWidget,
    ),
  'notifications-logic/muted-by-rule': () =>
    import(
      '@marketplace/rules-engine/notifications-logic/widget-muted-by-rule'
    ).then((m) => m.MutedByRuleWidget),
  'notifications-logic/duplicate-risk': () =>
    import(
      '@marketplace/rules-engine/notifications-logic/widget-duplicate-risk'
    ).then((m) => m.DuplicateRiskWidget),
  'notifications-logic/channel-mix': () =>
    import(
      '@marketplace/rules-engine/notifications-logic/widget-channel-mix'
    ).then((m) => m.ChannelMixWidget),
  'rule-library/popular-templates': () =>
    import(
      '@marketplace/rules-engine/rule-library/widget-popular-templates'
    ).then((m) => m.PopularTemplatesWidget),
  'rule-library/new-this-month': () =>
    import('@marketplace/rules-engine/rule-library/widget-new-this-month').then(
      (m) => m.NewThisMonthWidget,
    ),
  'rule-library/outdated-copies': () =>
    import(
      '@marketplace/rules-engine/rule-library/widget-outdated-copies'
    ).then((m) => m.OutdatedCopiesWidget),
  'decision-log/unexpected-results': () =>
    import(
      '@marketplace/rules-engine/decision-log/widget-unexpected-results'
    ).then((m) => m.UnexpectedResultsWidget),
  'decision-log/slow-rules': () =>
    import('@marketplace/rules-engine/decision-log/widget-slow-rules').then(
      (m) => m.SlowRulesWidget,
    ),
  'decision-log/traces-stored': () =>
    import('@marketplace/rules-engine/decision-log/widget-traces-stored').then(
      (m) => m.TracesStoredWidget,
    ),
};
