import { hallProblems } from '@marketplace/toolkit/hall-plan';
import type { Venue } from './venue';

/** Why this hall can't be open to anybody, in words for people. */
export function venueProblem({
  status,
  plan,
}: Pick<Venue, 'status' | 'plan'>): string | undefined {
  if (status !== 'open') return undefined;
  if (!plan.parts.length) return 'There is nowhere to sit or stand yet';
  return hallProblems(plan).some(({ isSerious }) => isSerious)
    ? 'Two places have the same name'
    : undefined;
}
