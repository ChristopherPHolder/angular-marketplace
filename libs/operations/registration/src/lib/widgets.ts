// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'moderation/queue-size': () =>
    import('@marketplace/operations/moderation/widget-queue-size').then(
      (m) => m.QueueSizeWidget,
    ),
  'disputes/open-disputes': () =>
    import('@marketplace/operations/disputes/widget-open-disputes').then(
      (m) => m.OpenDisputesWidget,
    ),
  'fraud/risk-score': () =>
    import('@marketplace/operations/fraud/widget-risk-score').then(
      (m) => m.RiskScoreWidget,
    ),
  'support-desk/open-cases': () =>
    import('@marketplace/operations/support-desk/widget-open-cases').then(
      (m) => m.OpenCasesWidget,
    ),
  'people/person-summary': () =>
    import('@marketplace/operations/people/widget-person-summary').then(
      (m) => m.PersonSummaryWidget,
    ),
  'support-access/support-access-banner': () =>
    import(
      '@marketplace/operations/support-access/widget-support-access-banner'
    ).then((m) => m.SupportAccessBannerWidget),
  'system/health-light': () =>
    import('@marketplace/operations/system/widget-health-light').then(
      (m) => m.HealthLightWidget,
    ),
};
