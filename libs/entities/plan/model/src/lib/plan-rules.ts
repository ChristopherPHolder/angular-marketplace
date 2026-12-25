import type { Plan } from './plan';

/** Why it can't be like this. */
export function planProblem({
  status,
  features,
}: Pick<Plan, 'status' | 'features'>): string | undefined {
  return status === 'offered' && !features.length
    ? 'Say what is in it'
    : undefined;
}
