/** One of a few answers. The label is in English, for the `text` pipe. */
export interface MetricOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type MetricGroup =
  | 'traffic'
  | 'sales'
  | 'supply'
  | 'service'
  | 'advertising';

export const METRIC_GROUP_OPTIONS: readonly MetricOption<MetricGroup>[] = [
  { value: 'traffic', label: 'Traffic', tone: 'primary' },
  { value: 'sales', label: 'Sales', tone: 'success' },
  { value: 'supply', label: 'Supply', tone: 'neutral' },
  { value: 'service', label: 'Service', tone: 'warning' },
  { value: 'advertising', label: 'Advertising', tone: 'neutral' },
];

export type MetricUnit = 'count' | 'money' | 'percent' | 'seconds';

export const METRIC_UNIT_OPTIONS: readonly MetricOption<MetricUnit>[] = [
  { value: 'count', label: 'Pieces', tone: 'neutral' },
  { value: 'money', label: 'Money', tone: 'neutral' },
  { value: 'percent', label: 'Percent', tone: 'neutral' },
  { value: 'seconds', label: 'Seconds', tone: 'neutral' },
];

export type MetricPeriod = 'day' | 'week' | 'month' | 'quarter';

export const METRIC_PERIOD_OPTIONS: readonly MetricOption<MetricPeriod>[] = [
  { value: 'day', label: 'Day', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'quarter', label: 'Quarter', tone: 'neutral' },
];

export type MetricGoodWhen = 'up' | 'down';

export const METRIC_GOOD_WHEN_OPTIONS: readonly MetricOption<MetricGoodWhen>[] =
  [
    { value: 'up', label: 'Higher', tone: 'neutral' },
    { value: 'down', label: 'Lower', tone: 'neutral' },
  ];

/** How to show an answer: `metricOption(METRIC_…_OPTIONS, metric.…)`. */
export function metricOption<Value extends string>(
  options: readonly MetricOption<Value>[],
  value: Value,
): MetricOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
