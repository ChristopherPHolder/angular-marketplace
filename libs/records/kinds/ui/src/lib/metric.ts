import {
  MetricCard,
  MetricHighlight,
  MetricInspector,
  MetricLabel,
  MetricRow,
  MetricTile,
  MetricWays,
} from '@marketplace/entities/metric/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws numbers. */
export const metricViews: RecordViews = {
  input: 'metric',
  inputs: 'metrics',
  ways: MetricWays,
  row: MetricRow,
  card: MetricCard,
  inspector: MetricInspector,
  looks: [MetricLabel, MetricHighlight, MetricCard, MetricTile],
};
