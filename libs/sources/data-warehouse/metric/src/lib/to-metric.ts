import { ourWord } from '@marketplace/core/sources/util';
import {
  MetricRow,
  fromOwnId,
} from '@marketplace/sources/data-warehouse/connection';
import type { Metric } from '@marketplace/entities/metric/model';

/** What they call it. */
const GROUP_WORDS: Readonly<Record<Metric['group'], string>> = {
  traffic: 'traffic',
  sales: 'sales',
  supply: 'supply',
  service: 'service',
  advertising: 'advertising',
};
const UNIT_WORDS: Readonly<Record<Metric['unit'], string>> = {
  count: 'count',
  money: 'money',
  percent: 'percent',
  seconds: 'seconds',
};
const PERIOD_WORDS: Readonly<Record<Metric['period'], string>> = {
  day: 'day',
  week: 'week',
  month: 'month',
  quarter: 'quarter',
};
const GOOD_WHEN_WORDS: Readonly<Record<Metric['goodWhen'], string>> = {
  up: 'up',
  down: 'down',
};

/** A number, and how it got there. As a number of ours. */
export function toMetric(metricRow: MetricRow): Metric {
  return {
    id: fromOwnId(metricRow.id),
    name: metricRow.metric,
    label: metricRow.metric_label,
    group: ourWord(GROUP_WORDS, metricRow.subject, 'traffic'),
    explanation: metricRow.definition,
    unit: ourWord(UNIT_WORDS, metricRow.unit_type, 'count'),
    value: metricRow.current_value,
    before: metricRow.previous_value ?? undefined,
    target: metricRow.target_value ?? undefined,
    period: ourWord(PERIOD_WORDS, metricRow.grain, 'day'),
    goodWhen: ourWord(GOOD_WHEN_WORDS, metricRow.good_direction, 'up'),
    points: metricRow.series.map((one) => ({
      at: one.bucket,
      value: one.value,
    })),
    measuredAt: metricRow.computed_at,
  };
}
