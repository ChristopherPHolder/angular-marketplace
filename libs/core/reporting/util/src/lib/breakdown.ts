import { Comparison, compareWith } from './comparison';

/** One part of a metric, such as the views from one country. */
export interface BreakdownPart {
  /** For a part with a page of its own, such as a listing. */
  readonly id?: string;
  readonly label: string;
  readonly value: number;
  /** In the period before. */
  readonly before?: number;
}

export interface BreakdownRow extends BreakdownPart {
  /** Of everything together: 0.4 is 40%. */
  readonly share: number;
  readonly comparison: Comparison | undefined;
}

/** Puts the largest part first and says how much of the whole each is. */
export function breakDown(parts: readonly BreakdownPart[]): BreakdownRow[] {
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  return parts
    .map((part) => ({
      ...part,
      share: total ? part.value / total : 0,
      comparison:
        part.before === undefined
          ? undefined
          : compareWith(part.value, part.before),
    }))
    .sort((a, b) => b.value - a.value);
}
