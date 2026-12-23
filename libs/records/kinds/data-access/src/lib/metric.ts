import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
  Metric,
  metricTitle,
} from '@marketplace/entities/metric/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load numbers, and what is worth knowing about each. */
export const metricData = recordData<Metric>({
  loader: MetricLoader,
  repository: MetricRepository,
  label: 'Number',
  failed: 'We couldn’t load the numbers',
  titleOf: metricTitle,
  sort: 'label',
  choices: {
    group: METRIC_GROUP_OPTIONS,
    unit: METRIC_UNIT_OPTIONS,
    period: METRIC_PERIOD_OPTIONS,
    goodWhen: METRIC_GOOD_WHEN_OPTIONS,
  },
  columns: [
    { name: 'group', label: 'Topic', kind: 'choice' },
    { name: 'measuredAt', label: 'Measured', kind: 'date' },
    { name: 'value', label: 'Now', kind: 'number' },
  ],
});
