// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { preset } from '@marketplace/core/widgets/util';

export const loads: WidgetLoads = {
  'home/urgent-cases': () =>
    import('@marketplace/trust-safety/home/widget-urgent-cases').then(
      (m) => m.UrgentCasesWidget,
    ),
  'home/queue-age': () =>
    import('@marketplace/trust-safety/home/widget-queue-age').then(
      (m) => m.QueueAgeWidget,
    ),
  'home/repeat-offenders': preset('records/explorer/record-breakdown', {
    kind: 'abuse-report',
    title: 'Repeat offenders',
    empty: 'Nobody was reported',
    by: 'reportedUserName',
    partLabel: 'Person',
    valueLabel: 'Reports',
    whenEmpty: 'say',
  }),
  'notices/deadlines': preset('records/explorer/record-list', {
    kind: 'abuse-report',
    title: 'Deadlines',
    empty: 'No notice is waiting',
    as: 'table',
    sort: 'reportedAt',
    filters: [{ name: 'status', value: 'open' }],
    link: 'trust-safety/notices/legal-notice',
    whenEmpty: 'say',
  }),
  'notices/trusted-flaggers': () =>
    import('@marketplace/trust-safety/notices/widget-trusted-flaggers').then(
      (m) => m.TrustedFlaggersWidget,
    ),
  'notices/pending-replies': preset('records/explorer/record-list', {
    kind: 'document',
    title: 'Pending replies',
    empty: 'Every notice has its answer',
    as: 'rows',
    sort: '-updatedAt',
    filters: [{ name: 'status', value: 'draft' }],
    whenEmpty: 'say',
  }),
  'statements-of-reasons/unsent-statements': preset(
    'records/explorer/record-list',
    {
      kind: 'document',
      title: 'Unsent statements',
      empty: 'Every statement went out',
      as: 'table',
      sort: '-updatedAt',
      filters: [{ name: 'status', value: 'draft' }],
      link: 'trust-safety/statements-of-reasons/statement-of-reasons',
      whenEmpty: 'say',
    },
  ),
  'statements-of-reasons/automated-share': () =>
    import(
      '@marketplace/trust-safety/statements-of-reasons/widget-automated-share'
    ).then((m) => m.AutomatedShareWidget),
  'statements-of-reasons/appeal-rate': () =>
    import(
      '@marketplace/trust-safety/statements-of-reasons/widget-appeal-rate'
    ).then((m) => m.AppealRateWidget),
  'appeals/appeals-waiting': preset('records/explorer/record-list', {
    kind: 'case',
    title: 'Appeals waiting',
    empty: 'No appeal is waiting',
    as: 'table',
    sort: 'answerBy',
    filters: [{ name: 'status', value: 'new' }],
    link: 'trust-safety/appeals/appeal',
    whenEmpty: 'say',
  }),
  'appeals/overturned-share': () =>
    import('@marketplace/trust-safety/appeals/widget-overturned-share').then(
      (m) => m.OverturnedShareWidget,
    ),
  'appeals/oldest-appeal': () =>
    import('@marketplace/trust-safety/appeals/widget-oldest-appeal').then(
      (m) => m.OldestAppealWidget,
    ),
  'trader-checks/incomplete-traders': preset('records/explorer/record-list', {
    kind: 'seller',
    title: 'Incomplete traders',
    empty: 'Every trader is complete',
    as: 'grid',
    filters: [{ name: 'status', value: 'pending' }],
    link: 'trust-safety/trader-checks/trader-record',
    whenEmpty: 'say',
  }),
  'trader-checks/expiring-proof': preset('records/explorer/record-list', {
    kind: 'certificate',
    title: 'Expiring proof',
    empty: 'No proof runs out soon',
    as: 'table',
    sort: 'expiresAt',
    filters: [{ name: 'status', value: 'valid' }],
    whenEmpty: 'say',
  }),
  'trader-checks/checks-today': () =>
    import('@marketplace/trust-safety/trader-checks/widget-checks-today').then(
      (m) => m.ChecksTodayWidget,
    ),
  'listing-screening/held-listings': () =>
    import(
      '@marketplace/trust-safety/listing-screening/widget-held-listings'
    ).then((m) => m.HeldListingsWidget),
  'listing-screening/false-alarms': () =>
    import(
      '@marketplace/trust-safety/listing-screening/widget-false-alarms'
    ).then((m) => m.FalseAlarmsWidget),
  'listing-screening/new-terms': preset('records/explorer/record-list', {
    kind: 'business-rule',
    title: 'New screening terms',
    empty: 'No new rule is being tested',
    as: 'rows',
    sort: '-validFrom',
    filters: [{ name: 'status', value: 'testing' }],
    whenEmpty: 'say',
  }),
  'counterfeits/fakes-removed': () =>
    import('@marketplace/trust-safety/counterfeits/widget-fakes-removed').then(
      (m) => m.FakesRemovedWidget,
    ),
  'counterfeits/rights-to-verify': preset('records/explorer/record-list', {
    kind: 'company',
    title: 'Rights to verify',
    empty: 'No claim waits',
    as: 'grid',
    filters: [{ name: 'status', value: 'prospect' }],
    whenEmpty: 'say',
  }),
  'counterfeits/hot-brands': () =>
    import('@marketplace/trust-safety/counterfeits/widget-hot-brands').then(
      (m) => m.HotBrandsWidget,
    ),
  'product-recalls/buyers-to-tell': preset('records/explorer/record-list', {
    kind: 'recall',
    title: 'Buyers to tell',
    empty: 'Every buyer has been told',
    as: 'rows',
    sort: '-sold',
    filters: [{ name: 'status', value: 'open' }],
    link: 'trust-safety/product-recalls/recall-match',
    whenEmpty: 'say',
  }),
  'product-recalls/listings-pulled': preset(
    'records/explorer/record-breakdown',
    {
      kind: 'recall',
      title: 'Units by risk',
      empty: 'Nothing is being recalled',
      by: 'risk',
      sum: 'sold',
      partLabel: 'Risk',
      valueLabel: 'Units sold',
      whenEmpty: 'say',
    },
  ),
  'product-recalls/new-recalls': () =>
    import('@marketplace/trust-safety/product-recalls/widget-new-recalls').then(
      (m) => m.NewRecallsWidget,
    ),
  'account-risk/risk-spikes': preset('records/explorer/record-list', {
    kind: 'metric',
    title: 'Risk spikes',
    empty: 'Nothing unusual',
    as: 'grid',
    filters: [],
    whenEmpty: 'say',
  }),
  'account-risk/linked-accounts': () =>
    import(
      '@marketplace/trust-safety/account-risk/widget-linked-accounts'
    ).then((m) => m.LinkedAccountsWidget),
  'account-risk/blocked-logins': preset('records/explorer/record-list', {
    kind: 'user',
    title: 'Blocked accounts',
    empty: 'Nobody is blocked',
    as: 'grid',
    filters: [{ name: 'status', value: 'blocked' }],
    link: 'trust-safety/account-risk/account-risk-file',
    whenEmpty: 'say',
  }),
  'review-integrity/bursts-detected': () =>
    import(
      '@marketplace/trust-safety/review-integrity/widget-bursts-detected'
    ).then((m) => m.BurstsDetectedWidget),
  'review-integrity/incentivised-share': () =>
    import(
      '@marketplace/trust-safety/review-integrity/widget-incentivised-share'
    ).then((m) => m.IncentivisedShareWidget),
  'review-integrity/waiting-reviews': preset('records/explorer/record-list', {
    kind: 'review',
    title: 'Waiting reviews',
    empty: 'No review is waiting',
    as: 'grid',
    filters: [{ name: 'status', value: 'pending' }],
    link: 'trust-safety/review-integrity/suspect-review',
    whenEmpty: 'say',
  }),
  'transparency/next-report': () =>
    import('@marketplace/trust-safety/transparency/widget-next-report').then(
      (m) => m.NextReportWidget,
    ),
  'transparency/requests-open': () =>
    import('@marketplace/trust-safety/transparency/widget-requests-open').then(
      (m) => m.RequestsOpenWidget,
    ),
  'transparency/median-action-time': () =>
    import(
      '@marketplace/trust-safety/transparency/widget-median-action-time'
    ).then((m) => m.MedianActionTimeWidget),
  'policy-lab/rules-changing': preset('records/explorer/record-list', {
    kind: 'policy',
    title: 'Rules changing',
    empty: 'No rule is changing',
    as: 'table',
    sort: 'effectiveAt',
    filters: [{ name: 'status', value: 'draft' }],
    link: 'trust-safety/policy-lab/community-rule',
    whenEmpty: 'say',
  }),
  'policy-lab/violations-by-rule': preset('records/explorer/record-breakdown', {
    kind: 'policy',
    title: 'Rules by area',
    empty: 'There are no rules yet',
    by: 'area',
    partLabel: 'Area',
    valueLabel: 'Rules',
    whenEmpty: 'say',
  }),
  'policy-lab/comments-received': () =>
    import(
      '@marketplace/trust-safety/policy-lab/widget-comments-received'
    ).then((m) => m.CommentsReceivedWidget),
};
