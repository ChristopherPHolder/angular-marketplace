import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Metric } from './metric';

/** From the start, unless asked otherwise. */
export const STANDARD_METRIC_SORT = 'label';

/** The words one is found by. */
export function metricWords(metric: Metric): string {
  return [metric.label, metric.group, metric.explanation]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectMetrics(
  metrics: readonly Metric[],
  {
    text = '',
    sort = STANDARD_METRIC_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Metric> {
  const { items, total } = searchWithin(
    metrics,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    { text: metricWords, values: (metric) => ({ ...metric }), pageSize },
  );
  return { items, total, page, pageSize };
}
