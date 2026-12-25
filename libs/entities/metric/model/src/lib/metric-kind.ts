import { describeKind } from '@marketplace/core/kinds/util';

import type { Metric } from './metric';
import {
  METRIC_GOOD_WHEN_OPTIONS,
  METRIC_GROUP_OPTIONS,
  METRIC_PERIOD_OPTIONS,
  METRIC_UNIT_OPTIONS,
} from './metric-options';

/** Everything the shared views, pages, stores and sources know about numbers. */
export const METRIC_KIND = describeKind<Metric>({
  name: 'metric',
  plural: 'metrics',
  label: 'Number',
  labelMany: 'Numbers',
  icon: 'chart',
  title: 'label',
  sort: 'label',
  search: ['label', 'group', 'explanation'],
  look: {
    subtitle: 'explanation',
    facts: ['group', 'period', 'target'],
    text: 'explanation',
    moment: 'measuredAt',
    words: { name: 'explanation' },
    highlighted: ['value', 'points'],
  },
  fields: [
    { name: 'name', label: 'Technical name', kind: 'text' },
    { name: 'label', label: 'Name', kind: 'text' },
    {
      name: 'group',
      label: 'Topic',
      kind: 'choice',
      options: METRIC_GROUP_OPTIONS,
    },
    { name: 'explanation', label: 'What it counts', kind: 'long-text' },
    {
      name: 'unit',
      label: 'Counted in',
      kind: 'choice',
      options: METRIC_UNIT_OPTIONS,
    },
    { name: 'value', label: 'Now', kind: 'number' },
    { name: 'before', label: 'Before', kind: 'number', optional: true },
    { name: 'target', label: 'Goal', kind: 'number', optional: true },
    {
      name: 'period',
      label: 'Period',
      kind: 'choice',
      options: METRIC_PERIOD_OPTIONS,
    },
    {
      name: 'goodWhen',
      label: 'Better when',
      kind: 'choice',
      options: METRIC_GOOD_WHEN_OPTIONS,
    },
    {
      name: 'points',
      label: 'Over time',
      kind: 'items',
      fields: [
        { name: 'at', label: 'Day', kind: 'date' },
        { name: 'value', label: 'Value', kind: 'number' },
      ],
    },
    { name: 'measuredAt', label: 'Measured', kind: 'date', system: true },
  ],
});
