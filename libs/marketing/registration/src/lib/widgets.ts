// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'plan/running-campaigns': () =>
    import('@marketplace/marketing/plan/widget-running-campaigns').then(
      (m) => m.RunningCampaignsWidget,
    ),
  'campaigns/campaign-result': () =>
    import('@marketplace/marketing/campaigns/widget-campaign-result').then(
      (m) => m.CampaignResultWidget,
    ),
  'newsletters/newsletter-result': () =>
    import('@marketplace/marketing/newsletters/widget-newsletter-result').then(
      (m) => m.NewsletterResultWidget,
    ),
  'coupons/coupons-used': () =>
    import('@marketplace/marketing/coupons/widget-coupons-used').then(
      (m) => m.CouponsUsedWidget,
    ),
  'contests/running-contest': () =>
    import('@marketplace/marketing/contests/widget-running-contest').then(
      (m) => m.RunningContestWidget,
    ),
  'launches/launch-countdown': () =>
    import('@marketplace/marketing/launches/widget-launch-countdown').then(
      (m) => m.LaunchCountdownWidget,
    ),
  'partners/partner-link': () =>
    import('@marketplace/marketing/partners/widget-partner-link').then(
      (m) => m.PartnerLinkWidget,
    ),
  'spin-and-win/wheel-of-offers': () =>
    import('@marketplace/marketing/spin-and-win/widget-wheel-of-offers').then(
      (m) => m.WheelOfOffersWidget,
    ),
  'spin-and-win/scratch-card': () =>
    import('@marketplace/marketing/spin-and-win/widget-scratch-card').then(
      (m) => m.ScratchCardWidget,
    ),
  'spin-and-win/advent-calendar': () =>
    import('@marketplace/marketing/spin-and-win/widget-advent-calendar').then(
      (m) => m.AdventCalendarWidget,
    ),
  'price-comparison/feed-health': () =>
    import('@marketplace/marketing/price-comparison/widget-feed-health').then(
      (m) => m.FeedHealthWidget,
    ),
};
