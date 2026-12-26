import { KindViews } from '@marketplace/core/kinds/util';
import { Metric, METRIC_KIND } from '@marketplace/entities/metric/model';
import { MetricHighlight } from './metric-highlight/metric-highlight';

/** What only numbers have, for the views and pages that all kinds share. */
export const METRIC_VIEWS: KindViews<Metric> = {
  kind: METRIC_KIND,
  highlight: MetricHighlight,
};
