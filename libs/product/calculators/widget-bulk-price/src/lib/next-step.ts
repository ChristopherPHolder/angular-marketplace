import { PriceStep } from '@marketplace/entities/listing/model';

export interface NextStep {
  /** How many more make each one cheaper. */
  readonly more: number;
  readonly step: PriceStep;
  /** What more of them cost less than those they have now, all together. */
  readonly saves: number;
}

/** The next price, and whether it even pays to take more than somebody needs. */
export function nextStep(
  steps: readonly PriceStep[],
  quantity: number,
): NextStep | undefined {
  const next = steps.find(({ from }) => from > quantity);
  const now = steps.findLast(({ from }) => from <= quantity);
  if (!next || !now) return undefined;
  const saves = now.price.amount * quantity - next.price.amount * next.from;
  return { more: next.from - quantity, step: next, saves: Math.max(0, saves) };
}
