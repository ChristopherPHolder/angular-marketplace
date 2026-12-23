// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/events-closing-soon': () =>
    import('@marketplace/sourcing/home/widget-events-closing-soon').then(
      (m) => m.EventsClosingSoonWidget,
    ),
  'home/unanswered-suppliers': () =>
    import('@marketplace/sourcing/home/widget-unanswered-suppliers').then(
      (m) => m.UnansweredSuppliersWidget,
    ),
  'home/my-events': () =>
    import('@marketplace/sourcing/home/widget-my-events').then(
      (m) => m.MyEventsWidget,
    ),
  'requests-for-information/answers-pending': () =>
    import(
      '@marketplace/sourcing/requests-for-information/widget-answers-pending'
    ).then((m) => m.AnswersPendingWidget),
  'requests-for-information/top-respondents': () =>
    import(
      '@marketplace/sourcing/requests-for-information/widget-top-respondents'
    ).then((m) => m.TopRespondentsWidget),
  'requests-for-information/closing-date': () =>
    import(
      '@marketplace/sourcing/requests-for-information/widget-closing-date'
    ).then((m) => m.ClosingDateWidget),
  'requests-for-proposal/weighted-ranking': () =>
    import(
      '@marketplace/sourcing/requests-for-proposal/widget-weighted-ranking'
    ).then((m) => m.WeightedRankingWidget),
  'requests-for-proposal/evaluator-progress': () =>
    import(
      '@marketplace/sourcing/requests-for-proposal/widget-evaluator-progress'
    ).then((m) => m.EvaluatorProgressWidget),
  'requests-for-proposal/clarification-queue': () =>
    import(
      '@marketplace/sourcing/requests-for-proposal/widget-clarification-queue'
    ).then((m) => m.ClarificationQueueWidget),
  'reverse-auctions/live-lowest-bid': () =>
    import(
      '@marketplace/sourcing/reverse-auctions/widget-live-lowest-bid'
    ).then((m) => m.LiveLowestBidWidget),
  'reverse-auctions/auction-clock': () =>
    import('@marketplace/sourcing/reverse-auctions/widget-auction-clock').then(
      (m) => m.AuctionClockWidget,
    ),
  'reverse-auctions/participants-online': () =>
    import(
      '@marketplace/sourcing/reverse-auctions/widget-participants-online'
    ).then((m) => m.ParticipantsOnlineWidget),
  'supplier-discovery/new-candidates': () =>
    import(
      '@marketplace/sourcing/supplier-discovery/widget-new-candidates'
    ).then((m) => m.NewCandidatesWidget),
  'supplier-discovery/shortlist-size': () =>
    import(
      '@marketplace/sourcing/supplier-discovery/widget-shortlist-size'
    ).then((m) => m.ShortlistSizeWidget),
  'supplier-discovery/regional-spread': () =>
    import(
      '@marketplace/sourcing/supplier-discovery/widget-regional-spread'
    ).then((m) => m.RegionalSpreadWidget),
  'qualification/expiring-certificates': () =>
    import(
      '@marketplace/sourcing/qualification/widget-expiring-certificates'
    ).then((m) => m.ExpiringCertificatesWidget),
  'qualification/files-to-review': () =>
    import('@marketplace/sourcing/qualification/widget-files-to-review').then(
      (m) => m.FilesToReviewWidget,
    ),
  'qualification/approved-share': () =>
    import('@marketplace/sourcing/qualification/widget-approved-share').then(
      (m) => m.ApprovedShareWidget,
    ),
  'scorecards/lowest-scores': () =>
    import('@marketplace/sourcing/scorecards/widget-lowest-scores').then(
      (m) => m.LowestScoresWidget,
    ),
  'scorecards/score-movement': () =>
    import('@marketplace/sourcing/scorecards/widget-score-movement').then(
      (m) => m.ScoreMovementWidget,
    ),
  'scorecards/reviews-due': () =>
    import('@marketplace/sourcing/scorecards/widget-reviews-due').then(
      (m) => m.ReviewsDueWidget,
    ),
  'awards/awaiting-sign-off': () =>
    import('@marketplace/sourcing/awards/widget-awaiting-sign-off').then(
      (m) => m.AwaitingSignOffWidget,
    ),
  'awards/awarded-value': () =>
    import('@marketplace/sourcing/awards/widget-awarded-value').then(
      (m) => m.AwardedValueWidget,
    ),
  'awards/unsuccessful-bidders': () =>
    import('@marketplace/sourcing/awards/widget-unsuccessful-bidders').then(
      (m) => m.UnsuccessfulBiddersWidget,
    ),
  'category-plans/plans-due': () =>
    import('@marketplace/sourcing/category-plans/widget-plans-due').then(
      (m) => m.PlansDueWidget,
    ),
  'category-plans/category-spend': () =>
    import('@marketplace/sourcing/category-plans/widget-category-spend').then(
      (m) => m.CategorySpendWidget,
    ),
  'category-plans/supplier-concentration': () =>
    import(
      '@marketplace/sourcing/category-plans/widget-supplier-concentration'
    ).then((m) => m.SupplierConcentrationWidget),
  'supplier-portal/unconfirmed-orders': () =>
    import(
      '@marketplace/sourcing/supplier-portal/widget-unconfirmed-orders'
    ).then((m) => m.UnconfirmedOrdersWidget),
  'supplier-portal/payment-status': () =>
    import('@marketplace/sourcing/supplier-portal/widget-payment-status').then(
      (m) => m.PaymentStatusWidget,
    ),
  'supplier-portal/document-requests': () =>
    import(
      '@marketplace/sourcing/supplier-portal/widget-document-requests'
    ).then((m) => m.DocumentRequestsWidget),
  'supplier-changes/risky-changes': () =>
    import('@marketplace/sourcing/supplier-changes/widget-risky-changes').then(
      (m) => m.RiskyChangesWidget,
    ),
  'supplier-changes/pending-verification': () =>
    import(
      '@marketplace/sourcing/supplier-changes/widget-pending-verification'
    ).then((m) => m.PendingVerificationWidget),
  'supplier-changes/turnaround-time': () =>
    import(
      '@marketplace/sourcing/supplier-changes/widget-turnaround-time'
    ).then((m) => m.TurnaroundTimeWidget),
  'spend-analysis/maverick-spend': () =>
    import('@marketplace/sourcing/spend-analysis/widget-maverick-spend').then(
      (m) => m.MaverickSpendWidget,
    ),
  'spend-analysis/top-suppliers': () =>
    import('@marketplace/sourcing/spend-analysis/widget-top-suppliers').then(
      (m) => m.TopSuppliersWidget,
    ),
  'spend-analysis/classified-share': () =>
    import('@marketplace/sourcing/spend-analysis/widget-classified-share').then(
      (m) => m.ClassifiedShareWidget,
    ),
};
