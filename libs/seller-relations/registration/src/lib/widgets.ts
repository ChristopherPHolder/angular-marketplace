// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/my-sellers': () =>
    import('@marketplace/seller-relations/home/widget-my-sellers').then(
      (m) => m.MySellersWidget,
    ),
  'home/at-risk-sellers': () =>
    import('@marketplace/seller-relations/home/widget-at-risk-sellers').then(
      (m) => m.AtRiskSellersWidget,
    ),
  'home/new-this-month': () =>
    import('@marketplace/seller-relations/home/widget-new-this-month').then(
      (m) => m.NewThisMonthWidget,
    ),
  'recruitment/response-rate': () =>
    import(
      '@marketplace/seller-relations/recruitment/widget-response-rate'
    ).then((m) => m.ResponseRateWidget),
  'recruitment/hot-prospects': () =>
    import(
      '@marketplace/seller-relations/recruitment/widget-hot-prospects'
    ).then((m) => m.HotProspectsWidget),
  'recruitment/category-gaps': () =>
    import(
      '@marketplace/seller-relations/recruitment/widget-category-gaps'
    ).then((m) => m.CategoryGapsWidget),
  'onboarding-program/stuck-sellers': () =>
    import(
      '@marketplace/seller-relations/onboarding-program/widget-stuck-sellers'
    ).then((m) => m.StuckSellersWidget),
  'onboarding-program/days-to-first-sale': () =>
    import(
      '@marketplace/seller-relations/onboarding-program/widget-days-to-first-sale'
    ).then((m) => m.DaysToFirstSaleWidget),
  'onboarding-program/steps-failing': () =>
    import(
      '@marketplace/seller-relations/onboarding-program/widget-steps-failing'
    ).then((m) => m.StepsFailingWidget),
  'applications-review/awaiting-review': () =>
    import(
      '@marketplace/seller-relations/applications-review/widget-awaiting-review'
    ).then((m) => m.AwaitingReviewWidget),
  'applications-review/approval-rate': () =>
    import(
      '@marketplace/seller-relations/applications-review/widget-approval-rate'
    ).then((m) => m.ApprovalRateWidget),
  'applications-review/missing-answers': () =>
    import(
      '@marketplace/seller-relations/applications-review/widget-missing-answers'
    ).then((m) => m.MissingAnswersWidget),
  'account-reviews/reviews-due': () =>
    import(
      '@marketplace/seller-relations/account-reviews/widget-reviews-due'
    ).then((m) => m.ReviewsDueWidget),
  'account-reviews/open-actions': () =>
    import(
      '@marketplace/seller-relations/account-reviews/widget-open-actions'
    ).then((m) => m.OpenActionsWidget),
  'account-reviews/growth-versus-plan': () =>
    import(
      '@marketplace/seller-relations/account-reviews/widget-growth-versus-plan'
    ).then((m) => m.GrowthVersusPlanWidget),
  'assortment-gaps/unmet-searches': () =>
    import(
      '@marketplace/seller-relations/assortment-gaps/widget-unmet-searches'
    ).then((m) => m.UnmetSearchesWidget),
  'assortment-gaps/biggest-gap': () =>
    import(
      '@marketplace/seller-relations/assortment-gaps/widget-biggest-gap'
    ).then((m) => m.BiggestGapWidget),
  'assortment-gaps/gaps-closed': () =>
    import(
      '@marketplace/seller-relations/assortment-gaps/widget-gaps-closed'
    ).then((m) => m.GapsClosedWidget),
  'announcements-desk/unread-bulletins': () =>
    import(
      '@marketplace/seller-relations/announcements-desk/widget-unread-bulletins'
    ).then((m) => m.UnreadBulletinsWidget),
  'announcements-desk/next-send': () =>
    import(
      '@marketplace/seller-relations/announcements-desk/widget-next-send'
    ).then((m) => m.NextSendWidget),
  'announcements-desk/feedback-received': () =>
    import(
      '@marketplace/seller-relations/announcements-desk/widget-feedback-received'
    ).then((m) => m.FeedbackReceivedWidget),
  'seller-tiers/promoted-sellers': () =>
    import(
      '@marketplace/seller-relations/seller-tiers/widget-promoted-sellers'
    ).then((m) => m.PromotedSellersWidget),
  'seller-tiers/about-to-drop': () =>
    import(
      '@marketplace/seller-relations/seller-tiers/widget-about-to-drop'
    ).then((m) => m.AboutToDropWidget),
  'seller-tiers/benefit-cost': () =>
    import(
      '@marketplace/seller-relations/seller-tiers/widget-benefit-cost'
    ).then((m) => m.BenefitCostWidget),
  'interventions/follow-ups-due': () =>
    import(
      '@marketplace/seller-relations/interventions/widget-follow-ups-due'
    ).then((m) => m.FollowUpsDueWidget),
  'interventions/improved-sellers': () =>
    import(
      '@marketplace/seller-relations/interventions/widget-improved-sellers'
    ).then((m) => m.ImprovedSellersWidget),
  'interventions/repeat-warnings': () =>
    import(
      '@marketplace/seller-relations/interventions/widget-repeat-warnings'
    ).then((m) => m.RepeatWarningsWidget),
  'seller-surveys/sentiment-score': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-sentiment-score'
    ).then((m) => m.SentimentScoreWidget),
  'seller-surveys/top-requests': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-top-requests'
    ).then((m) => m.TopRequestsWidget),
  'seller-surveys/ideas-planned': () =>
    import(
      '@marketplace/seller-relations/seller-surveys/widget-ideas-planned'
    ).then((m) => m.IdeasPlannedWidget),
  'managed-services/popular-services': () =>
    import(
      '@marketplace/seller-relations/managed-services/widget-popular-services'
    ).then((m) => m.PopularServicesWidget),
  'managed-services/provider-ratings': () =>
    import(
      '@marketplace/seller-relations/managed-services/widget-provider-ratings'
    ).then((m) => m.ProviderRatingsWidget),
  'managed-services/requests-waiting': () =>
    import(
      '@marketplace/seller-relations/managed-services/widget-requests-waiting'
    ).then((m) => m.RequestsWaitingWidget),
  'expansion/ready-sellers': () =>
    import('@marketplace/seller-relations/expansion/widget-ready-sellers').then(
      (m) => m.ReadySellersWidget,
    ),
  'expansion/blocked-expansions': () =>
    import(
      '@marketplace/seller-relations/expansion/widget-blocked-expansions'
    ).then((m) => m.BlockedExpansionsWidget),
  'expansion/new-revenue': () =>
    import('@marketplace/seller-relations/expansion/widget-new-revenue').then(
      (m) => m.NewRevenueWidget,
    ),
};
