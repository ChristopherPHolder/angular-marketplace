// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/requests-today': () =>
    import('@marketplace/developers/home/widget-requests-today').then(
      (m) => m.RequestsTodayWidget,
    ),
  'api-explorer/try-a-request': () =>
    import('@marketplace/developers/api-explorer/widget-try-a-request').then(
      (m) => m.TryARequestWidget,
    ),
  'webhooks/failed-webhooks': () =>
    import('@marketplace/developers/webhooks/widget-failed-webhooks').then(
      (m) => m.FailedWebhooksWidget,
    ),
  'request-log/error-rate': () =>
    import('@marketplace/developers/request-log/widget-error-rate').then(
      (m) => m.ErrorRateWidget,
    ),
  'app-store/featured-apps': () =>
    import('@marketplace/developers/app-store/widget-featured-apps').then(
      (m) => m.FeaturedAppsWidget,
    ),
  'installed-apps/app-updates': () =>
    import('@marketplace/developers/installed-apps/widget-app-updates').then(
      (m) => m.AppUpdatesWidget,
    ),
};
