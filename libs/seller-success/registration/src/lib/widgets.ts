// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/health-score': () =>
    import('@marketplace/seller-success/home/widget-health-score').then(
      (m) => m.HealthScoreWidget,
    ),
  'home/next-best-action': () =>
    import('@marketplace/seller-success/home/widget-next-best-action').then(
      (m) => m.NextBestActionWidget,
    ),
  'home/policy-news': () =>
    import('@marketplace/seller-success/home/widget-policy-news').then(
      (m) => m.PolicyNewsWidget,
    ),
  'account-health/standing': () =>
    import('@marketplace/seller-success/account-health/widget-standing').then(
      (m) => m.StandingWidget,
    ),
  'account-health/metric-at-risk': () =>
    import(
      '@marketplace/seller-success/account-health/widget-metric-at-risk'
    ).then((m) => m.MetricAtRiskWidget),
  'account-health/appeal-status': () =>
    import(
      '@marketplace/seller-success/account-health/widget-appeal-status'
    ).then((m) => m.AppealStatusWidget),
  'service-levels/ship-on-time': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-ship-on-time'
    ).then((m) => m.ShipOnTimeWidget),
  'service-levels/response-time': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-response-time'
    ).then((m) => m.ResponseTimeWidget),
  'service-levels/cancellation-rate': () =>
    import(
      '@marketplace/seller-success/service-levels/widget-cancellation-rate'
    ).then((m) => m.CancellationRateWidget),
  'policy-center/unread-policies': () =>
    import(
      '@marketplace/seller-success/policy-center/widget-unread-policies'
    ).then((m) => m.UnreadPoliciesWidget),
  'policy-center/upcoming-changes': () =>
    import(
      '@marketplace/seller-success/policy-center/widget-upcoming-changes'
    ).then((m) => m.UpcomingChangesWidget),
  'policy-center/my-acknowledgements': () =>
    import(
      '@marketplace/seller-success/policy-center/widget-my-acknowledgements'
    ).then((m) => m.MyAcknowledgementsWidget),
  'verification/what-is-missing': () =>
    import(
      '@marketplace/seller-success/verification/widget-what-is-missing'
    ).then((m) => m.WhatIsMissingWidget),
  'verification/review-time': () =>
    import('@marketplace/seller-success/verification/widget-review-time').then(
      (m) => m.ReviewTimeWidget,
    ),
  'verification/payout-hold': () =>
    import('@marketplace/seller-success/verification/widget-payout-hold').then(
      (m) => m.PayoutHoldWidget,
    ),
  'permits/open-categories': () =>
    import('@marketplace/seller-success/permits/widget-open-categories').then(
      (m) => m.OpenCategoriesWidget,
    ),
  'permits/permits-expiring': () =>
    import('@marketplace/seller-success/permits/widget-permits-expiring').then(
      (m) => m.PermitsExpiringWidget,
    ),
  'permits/application-state': () =>
    import('@marketplace/seller-success/permits/widget-application-state').then(
      (m) => m.ApplicationStateWidget,
    ),
  'listing-quality/worst-listings': () =>
    import(
      '@marketplace/seller-success/listing-quality/widget-worst-listings'
    ).then((m) => m.WorstListingsWidget),
  'listing-quality/score-trend': () =>
    import(
      '@marketplace/seller-success/listing-quality/widget-score-trend'
    ).then((m) => m.ScoreTrendWidget),
  'listing-quality/quick-fixes': () =>
    import(
      '@marketplace/seller-success/listing-quality/widget-quick-fixes'
    ).then((m) => m.QuickFixesWidget),
  'growth-advisor/missed-sales': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-missed-sales'
    ).then((m) => m.MissedSalesWidget),
  'growth-advisor/demand-near-you': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-demand-near-you'
    ).then((m) => m.DemandNearYouWidget),
  'growth-advisor/price-advice': () =>
    import(
      '@marketplace/seller-success/growth-advisor/widget-price-advice'
    ).then((m) => m.PriceAdviceWidget),
  'academy/recommended-lesson': () =>
    import(
      '@marketplace/seller-success/academy/widget-recommended-lesson'
    ).then((m) => m.RecommendedLessonWidget),
  'academy/certificate-progress': () =>
    import(
      '@marketplace/seller-success/academy/widget-certificate-progress'
    ).then((m) => m.CertificateProgressWidget),
  'academy/next-webinar': () =>
    import('@marketplace/seller-success/academy/widget-next-webinar').then(
      (m) => m.NextWebinarWidget,
    ),
  'holidays/shop-closed-soon': () =>
    import('@marketplace/seller-success/holidays/widget-shop-closed-soon').then(
      (m) => m.ShopClosedSoonWidget,
    ),
  'holidays/peak-dates': () =>
    import('@marketplace/seller-success/holidays/widget-peak-dates').then(
      (m) => m.PeakDatesWidget,
    ),
  'holidays/affected-orders': () =>
    import('@marketplace/seller-success/holidays/widget-affected-orders').then(
      (m) => m.AffectedOrdersWidget,
    ),
  'seller-support/open-cases': () =>
    import('@marketplace/seller-success/seller-support/widget-open-cases').then(
      (m) => m.OpenCasesWidget,
    ),
  'seller-support/suggested-answers': () =>
    import(
      '@marketplace/seller-success/seller-support/widget-suggested-answers'
    ).then((m) => m.SuggestedAnswersWidget),
  'seller-support/callback-slot': () =>
    import(
      '@marketplace/seller-success/seller-support/widget-callback-slot'
    ).then((m) => m.CallbackSlotWidget),
  'fee-estimator/fee-preview': () =>
    import('@marketplace/seller-success/fee-estimator/widget-fee-preview').then(
      (m) => m.FeePreviewWidget,
    ),
  'fee-estimator/take-rate': () =>
    import('@marketplace/seller-success/fee-estimator/widget-take-rate').then(
      (m) => m.TakeRateWidget,
    ),
  'fee-estimator/upcoming-fee-changes': () =>
    import(
      '@marketplace/seller-success/fee-estimator/widget-upcoming-fee-changes'
    ).then((m) => m.UpcomingFeeChangesWidget),
};
