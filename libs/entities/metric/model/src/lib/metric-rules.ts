import type { Metric } from './metric';

/** What to call one, in a list or a page title. */
export function metricTitle(metric: Metric): string {
  return metric.label;
}

/** In percent since before, or `undefined` when there is nothing to compare with. */
export function metricChange({ value, before }: Metric): number | undefined {
  return before
    ? Math.round(((value - before) / before) * 1000) / 10
    : undefined;
}

/** Whether the change is good news. Fewer returns are. */
export function metricMood(metric: Metric): 'good' | 'bad' | 'neutral' {
  const change = metricChange(metric) ?? 0;
  if (change === 0) return 'neutral';
  return change > 0 === (metric.goodWhen === 'up') ? 'good' : 'bad';
}
