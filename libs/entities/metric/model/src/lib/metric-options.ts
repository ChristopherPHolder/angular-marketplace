import type { ChoiceIn, KindChoice } from '@marketplace/core/kinds/util';

export const METRIC_GROUP_OPTIONS = [
  { value: 'traffic', label: 'Traffic', tone: 'primary' },
  { value: 'sales', label: 'Sales', tone: 'success' },
  { value: 'supply', label: 'Supply', tone: 'neutral' },
  { value: 'service', label: 'Service', tone: 'warning' },
  { value: 'advertising', label: 'Advertising', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MetricGroup = ChoiceIn<typeof METRIC_GROUP_OPTIONS>;

export const METRIC_UNIT_OPTIONS = [
  { value: 'count', label: 'Pieces', tone: 'neutral' },
  { value: 'money', label: 'Money', tone: 'neutral' },
  { value: 'percent', label: 'Percent', tone: 'neutral' },
  { value: 'seconds', label: 'Seconds', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MetricUnit = ChoiceIn<typeof METRIC_UNIT_OPTIONS>;

export const METRIC_PERIOD_OPTIONS = [
  { value: 'day', label: 'Day', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'quarter', label: 'Quarter', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MetricPeriod = ChoiceIn<typeof METRIC_PERIOD_OPTIONS>;

export const METRIC_GOOD_WHEN_OPTIONS = [
  { value: 'up', label: 'Higher', tone: 'neutral' },
  { value: 'down', label: 'Lower', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MetricGoodWhen = ChoiceIn<typeof METRIC_GOOD_WHEN_OPTIONS>;
