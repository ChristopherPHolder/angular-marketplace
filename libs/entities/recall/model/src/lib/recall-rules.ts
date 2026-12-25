import type { Recall } from './recall';

/** Of those sold, how many came back, from 0 to 100. */
export function recallProgress({
  sold,
  returned,
}: Pick<Recall, 'sold' | 'returned'>): number {
  return sold ? Math.min(100, Math.round((returned / sold) * 100)) : 0;
}

/** Why it can't be like this. */
export function recallProblem({
  status,
  instructions,
  sold,
  returned,
}: Recall): string | undefined {
  if ((sold ?? 0) < 0 || returned < 0)
    return 'There can’t be less than nothing';
  if (sold !== undefined && returned > sold)
    return 'More came back than were sold';
  if (status === 'open' && !instructions?.trim())
    return 'Tell people what to do first';
  return undefined;
}
