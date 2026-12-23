// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/favourite-reports': () =>
    import('@marketplace/reporting/home/widget-favourite-reports').then(
      (m) => m.FavouriteReportsWidget,
    ),
  'home/shared-with-me': () =>
    import('@marketplace/reporting/home/widget-shared-with-me').then(
      (m) => m.SharedWithMeWidget,
    ),
  'home/broken-reports': () =>
    import('@marketplace/reporting/home/widget-broken-reports').then(
      (m) => m.BrokenReportsWidget,
    ),
  'builder/preview-rows': () =>
    import('@marketplace/reporting/builder/widget-preview-rows').then(
      (m) => m.PreviewRowsWidget,
    ),
  'builder/query-cost': () =>
    import('@marketplace/reporting/builder/widget-query-cost').then(
      (m) => m.QueryCostWidget,
    ),
  'builder/field-suggestions': () =>
    import('@marketplace/reporting/builder/widget-field-suggestions').then(
      (m) => m.FieldSuggestionsWidget,
    ),
  'dashboards-studio/my-dashboard': () =>
    import('@marketplace/reporting/dashboards-studio/widget-my-dashboard').then(
      (m) => m.MyDashboardWidget,
    ),
  'dashboards-studio/stale-tiles': () =>
    import('@marketplace/reporting/dashboards-studio/widget-stale-tiles').then(
      (m) => m.StaleTilesWidget,
    ),
  'dashboards-studio/most-viewed': () =>
    import('@marketplace/reporting/dashboards-studio/widget-most-viewed').then(
      (m) => m.MostViewedWidget,
    ),
  'schedules/next-delivery': () =>
    import('@marketplace/reporting/schedules/widget-next-delivery').then(
      (m) => m.NextDeliveryWidget,
    ),
  'schedules/failed-deliveries': () =>
    import('@marketplace/reporting/schedules/widget-failed-deliveries').then(
      (m) => m.FailedDeliveriesWidget,
    ),
  'schedules/recipient-count': () =>
    import('@marketplace/reporting/schedules/widget-recipient-count').then(
      (m) => m.RecipientCountWidget,
    ),
  'data-exports/ready-downloads': () =>
    import('@marketplace/reporting/data-exports/widget-ready-downloads').then(
      (m) => m.ReadyDownloadsWidget,
    ),
  'data-exports/running-exports': () =>
    import('@marketplace/reporting/data-exports/widget-running-exports').then(
      (m) => m.RunningExportsWidget,
    ),
  'data-exports/large-exports': () =>
    import('@marketplace/reporting/data-exports/widget-large-exports').then(
      (m) => m.LargeExportsWidget,
    ),
  'data-sources/out-of-date': () =>
    import('@marketplace/reporting/data-sources/widget-out-of-date').then(
      (m) => m.OutOfDateWidget,
    ),
  'data-sources/row-counts': () =>
    import('@marketplace/reporting/data-sources/widget-row-counts').then(
      (m) => m.RowCountsWidget,
    ),
  'data-sources/sensitive-columns': () =>
    import('@marketplace/reporting/data-sources/widget-sensitive-columns').then(
      (m) => m.SensitiveColumnsWidget,
    ),
  'metric-definitions/disputed-figures': () =>
    import(
      '@marketplace/reporting/metric-definitions/widget-disputed-figures'
    ).then((m) => m.DisputedFiguresWidget),
  'metric-definitions/owners-missing': () =>
    import(
      '@marketplace/reporting/metric-definitions/widget-owners-missing'
    ).then((m) => m.OwnersMissingWidget),
  'metric-definitions/new-figures': () =>
    import('@marketplace/reporting/metric-definitions/widget-new-figures').then(
      (m) => m.NewFiguresWidget,
    ),
  'targets/off-track': () =>
    import('@marketplace/reporting/targets/widget-off-track').then(
      (m) => m.OffTrackWidget,
    ),
  'targets/nearly-there': () =>
    import('@marketplace/reporting/targets/widget-nearly-there').then(
      (m) => m.NearlyThereWidget,
    ),
  'targets/owner-list': () =>
    import('@marketplace/reporting/targets/widget-owner-list').then(
      (m) => m.OwnerListWidget,
    ),
  'alerts-on-data/fired-today': () =>
    import('@marketplace/reporting/alerts-on-data/widget-fired-today').then(
      (m) => m.FiredTodayWidget,
    ),
  'alerts-on-data/noisy-alerts': () =>
    import('@marketplace/reporting/alerts-on-data/widget-noisy-alerts').then(
      (m) => m.NoisyAlertsWidget,
    ),
  'alerts-on-data/muted': () =>
    import('@marketplace/reporting/alerts-on-data/widget-muted').then(
      (m) => m.MutedWidget,
    ),
  'commentary/unanswered': () =>
    import('@marketplace/reporting/commentary/widget-unanswered').then(
      (m) => m.UnansweredWidget,
    ),
  'commentary/latest-notes': () =>
    import('@marketplace/reporting/commentary/widget-latest-notes').then(
      (m) => m.LatestNotesWidget,
    ),
  'commentary/mentions-of-me': () =>
    import('@marketplace/reporting/commentary/widget-mentions-of-me').then(
      (m) => m.MentionsOfMeWidget,
    ),
  'statements-pack/missing-sections': () =>
    import(
      '@marketplace/reporting/statements-pack/widget-missing-sections'
    ).then((m) => m.MissingSectionsWidget),
  'statements-pack/due-date': () =>
    import('@marketplace/reporting/statements-pack/widget-due-date').then(
      (m) => m.DueDateWidget,
    ),
  'statements-pack/reviewers': () =>
    import('@marketplace/reporting/statements-pack/widget-reviewers').then(
      (m) => m.ReviewersWidget,
    ),
  'access-to-data/who-can-see': () =>
    import('@marketplace/reporting/access-to-data/widget-who-can-see').then(
      (m) => m.WhoCanSeeWidget,
    ),
  'access-to-data/external-shares': () =>
    import('@marketplace/reporting/access-to-data/widget-external-shares').then(
      (m) => m.ExternalSharesWidget,
    ),
  'access-to-data/access-changes': () =>
    import('@marketplace/reporting/access-to-data/widget-access-changes').then(
      (m) => m.AccessChangesWidget,
    ),
};
