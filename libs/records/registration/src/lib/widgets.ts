// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'explorer/record-list': () =>
    import('@marketplace/records/explorer/widget-record-list').then(
      (m) => m.RecordListWidget,
    ),
  'explorer/record-breakdown': () =>
    import('@marketplace/records/explorer/widget-record-breakdown').then(
      (m) => m.RecordBreakdownWidget,
    ),
  'explorer/record-progress': () =>
    import('@marketplace/records/explorer/widget-record-progress').then(
      (m) => m.RecordProgressWidget,
    ),
  'explorer/record-countdown': () =>
    import('@marketplace/records/explorer/widget-record-countdown').then(
      (m) => m.RecordCountdownWidget,
    ),
  'explorer/record-spotlight': () =>
    import('@marketplace/records/explorer/widget-record-spotlight').then(
      (m) => m.RecordSpotlightWidget,
    ),
};
