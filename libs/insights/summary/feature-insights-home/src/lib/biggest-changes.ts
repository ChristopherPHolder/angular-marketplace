import {
  BreakdownPart,
  MetricName,
  compareWith,
} from '@marketplace/core/reporting/util';

/** A number in parts, such as the views by source. */
export interface NumberInParts {
  readonly metric: MetricName;
  readonly parts: readonly BreakdownPart[];
}

/** One part that went up or down. */
export interface PartChange {
  readonly metric: MetricName;
  readonly part: BreakdownPart & { readonly before: number };
}

/** Less than this share of the whole is chance. */
const LEAST = 0.005;

/**
 * What moved most, whichever number it is in: a change counts by how much of its
 * whole number it is, so euros and visits can stand in one list.
 */
export function biggestChanges(
  numbers: readonly NumberInParts[],
  most: number,
): readonly PartChange[] {
  return numbers
    .flatMap(({ metric, parts }) => {
      const whole = parts.reduce((sum, { value }) => sum + value, 0);
      return parts.flatMap(({ before, ...part }) =>
        before === undefined
          ? []
          : [
              {
                metric,
                part: { ...part, before },
                weight:
                  Math.abs(compareWith(part.value, before).difference) /
                  Math.max(whole, 1),
              },
            ],
      );
    })
    .filter(({ weight }) => weight >= LEAST)
    .sort((one, other) => other.weight - one.weight)
    .slice(0, most)
    .map(({ metric, part }) => ({ metric, part }));
}
