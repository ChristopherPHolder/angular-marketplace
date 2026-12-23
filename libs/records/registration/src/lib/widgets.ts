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
};
