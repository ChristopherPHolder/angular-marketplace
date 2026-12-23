// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'newsletters/newsletter-result': () =>
    import('@marketplace/marketing/newsletters/widget-newsletter-result').then(
      (m) => m.NewsletterResultWidget,
    ),
  'coupons/coupons-used': () =>
    import('@marketplace/marketing/coupons/widget-coupons-used').then(
      (m) => m.CouponsUsedWidget,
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
