// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/urgent-cases': () =>
    import('@marketplace/trust-safety/home/widget-urgent-cases').then(
      (m) => m.UrgentCasesWidget,
    ),
  'home/queue-age': () =>
    import('@marketplace/trust-safety/home/widget-queue-age').then(
      (m) => m.QueueAgeWidget,
    ),
  'home/repeat-offenders': () =>
    import('@marketplace/trust-safety/home/widget-repeat-offenders').then(
      (m) => m.RepeatOffendersWidget,
    ),
  'notices/deadlines': () =>
    import('@marketplace/trust-safety/notices/widget-deadlines').then(
      (m) => m.DeadlinesWidget,
    ),
  'notices/trusted-flaggers': () =>
    import('@marketplace/trust-safety/notices/widget-trusted-flaggers').then(
      (m) => m.TrustedFlaggersWidget,
    ),
  'notices/pending-replies': () =>
    import('@marketplace/trust-safety/notices/widget-pending-replies').then(
      (m) => m.PendingRepliesWidget,
    ),
  'statements-of-reasons/unsent-statements': () =>
    import(
      '@marketplace/trust-safety/statements-of-reasons/widget-unsent-statements'
    ).then((m) => m.UnsentStatementsWidget),
  'statements-of-reasons/automated-share': () =>
    import(
      '@marketplace/trust-safety/statements-of-reasons/widget-automated-share'
    ).then((m) => m.AutomatedShareWidget),
  'statements-of-reasons/appeal-rate': () =>
    import(
      '@marketplace/trust-safety/statements-of-reasons/widget-appeal-rate'
    ).then((m) => m.AppealRateWidget),
  'appeals/appeals-waiting': () =>
    import('@marketplace/trust-safety/appeals/widget-appeals-waiting').then(
      (m) => m.AppealsWaitingWidget,
    ),
  'appeals/overturned-share': () =>
    import('@marketplace/trust-safety/appeals/widget-overturned-share').then(
      (m) => m.OverturnedShareWidget,
    ),
  'appeals/oldest-appeal': () =>
    import('@marketplace/trust-safety/appeals/widget-oldest-appeal').then(
      (m) => m.OldestAppealWidget,
    ),
  'trader-checks/incomplete-traders': () =>
    import(
      '@marketplace/trust-safety/trader-checks/widget-incomplete-traders'
    ).then((m) => m.IncompleteTradersWidget),
  'trader-checks/expiring-proof': () =>
    import(
      '@marketplace/trust-safety/trader-checks/widget-expiring-proof'
    ).then((m) => m.ExpiringProofWidget),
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
  'listing-screening/new-terms': () =>
    import('@marketplace/trust-safety/listing-screening/widget-new-terms').then(
      (m) => m.NewTermsWidget,
    ),
  'counterfeits/fakes-removed': () =>
    import('@marketplace/trust-safety/counterfeits/widget-fakes-removed').then(
      (m) => m.FakesRemovedWidget,
    ),
  'counterfeits/rights-to-verify': () =>
    import(
      '@marketplace/trust-safety/counterfeits/widget-rights-to-verify'
    ).then((m) => m.RightsToVerifyWidget),
  'counterfeits/hot-brands': () =>
    import('@marketplace/trust-safety/counterfeits/widget-hot-brands').then(
      (m) => m.HotBrandsWidget,
    ),
  'product-recalls/buyers-to-tell': () =>
    import(
      '@marketplace/trust-safety/product-recalls/widget-buyers-to-tell'
    ).then((m) => m.BuyersToTellWidget),
  'product-recalls/listings-pulled': () =>
    import(
      '@marketplace/trust-safety/product-recalls/widget-listings-pulled'
    ).then((m) => m.ListingsPulledWidget),
  'product-recalls/new-recalls': () =>
    import('@marketplace/trust-safety/product-recalls/widget-new-recalls').then(
      (m) => m.NewRecallsWidget,
    ),
  'account-risk/risk-spikes': () =>
    import('@marketplace/trust-safety/account-risk/widget-risk-spikes').then(
      (m) => m.RiskSpikesWidget,
    ),
  'account-risk/linked-accounts': () =>
    import(
      '@marketplace/trust-safety/account-risk/widget-linked-accounts'
    ).then((m) => m.LinkedAccountsWidget),
  'account-risk/blocked-logins': () =>
    import('@marketplace/trust-safety/account-risk/widget-blocked-logins').then(
      (m) => m.BlockedLoginsWidget,
    ),
  'review-integrity/bursts-detected': () =>
    import(
      '@marketplace/trust-safety/review-integrity/widget-bursts-detected'
    ).then((m) => m.BurstsDetectedWidget),
  'review-integrity/incentivised-share': () =>
    import(
      '@marketplace/trust-safety/review-integrity/widget-incentivised-share'
    ).then((m) => m.IncentivisedShareWidget),
  'review-integrity/waiting-reviews': () =>
    import(
      '@marketplace/trust-safety/review-integrity/widget-waiting-reviews'
    ).then((m) => m.WaitingReviewsWidget),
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
  'policy-lab/rules-changing': () =>
    import('@marketplace/trust-safety/policy-lab/widget-rules-changing').then(
      (m) => m.RulesChangingWidget,
    ),
  'policy-lab/violations-by-rule': () =>
    import(
      '@marketplace/trust-safety/policy-lab/widget-violations-by-rule'
    ).then((m) => m.ViolationsByRuleWidget),
  'policy-lab/comments-received': () =>
    import(
      '@marketplace/trust-safety/policy-lab/widget-comments-received'
    ).then((m) => m.CommentsReceivedWidget),
};
