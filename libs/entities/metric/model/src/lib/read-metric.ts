import type { Metric, MetricPoint } from './metric';
import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
} from './metric-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const readMetricPoint = object<MetricPoint>(
  {
    at: moment,
    value: number,
  },
  {},
);

const read = object<Metric>(
  {
    id: text,
    name: text,
    label: text,
    group: oneOf(METRIC_GROUP_OPTIONS),
    explanation: text,
    unit: oneOf(METRIC_UNIT_OPTIONS),
    value: number,
    period: oneOf(METRIC_PERIOD_OPTIONS),
    goodWhen: oneOf(METRIC_GOOD_WHEN_OPTIONS),
    points: listOf(readMetricPoint),
    measuredAt: moment,
  },
  {
    before: number,
    target: number,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readMetric(value: unknown): Metric | undefined {
  return read(value);
}
