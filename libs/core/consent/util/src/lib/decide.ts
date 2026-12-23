import type { Purpose } from '@marketplace/core/configuration/util';
import type { ConsentAnswer } from './consent';

export interface ConsentFacts {
  readonly purposes: readonly Purpose[];
  /** What a market does before somebody answered. */
  readonly before: 'nothing' | 'everything';
  readonly answer?: ConsentAnswer;
  readonly browserRefuses: boolean;
}

/** An answer wins from the browser's setting, and that from the market's habit. */
export function isPurposeAllowed(
  purpose: Purpose,
  { purposes, before, answer, browserRefuses }: ConsentFacts,
): boolean {
  if (!purposes.includes(purpose)) return false;
  if (answer) return answer.allowed.includes(purpose);
  return before === 'everything' && !browserRefuses;
}
