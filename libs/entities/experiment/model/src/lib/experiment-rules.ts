import type { Experiment } from './experiment';

/** Why it can't be like this. */
export function experimentProblem({
  status,
  share,
}: Pick<Experiment, 'status' | 'share'>): string | undefined {
  return status === 'running' && share <= 0 ? 'Nobody would see it' : undefined;
}
