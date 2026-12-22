import type {
  MetricGoodWhen,
  MetricGroup,
  MetricPeriod,
  MetricUnit,
} from './metric-options';

export interface MetricPoint {
  readonly at: string;
  readonly value: number;
}

/** One number, whichever source it comes from. */
export interface Metric {
  /** With its source: `demo:12`. */
  readonly id: string;

  readonly name: string;
  readonly label: string;
  readonly group: MetricGroup;
  readonly explanation: string;
  readonly unit: MetricUnit;
  readonly value: number;
  readonly before?: number;
  readonly target?: number;
  readonly period: MetricPeriod;
  readonly goodWhen: MetricGoodWhen;
  readonly points: readonly MetricPoint[];
  readonly measuredAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type MetricDraft = Omit<Metric, 'id' | 'measuredAt'>;
