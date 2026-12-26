import type { Policy } from './policy';

/** Why it can't be like this. */
export function policyProblem({
  summary,
}: Pick<Policy, 'summary'>): string | undefined {
  return !summary.trim() ? 'Say in short what it is about' : undefined;
}
