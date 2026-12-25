import type { Training } from './training';

/** Passed so long ago that it has to be done again. */
export function isTrainingLapsed(
  { passedAt, validMonths }: Pick<Training, 'passedAt' | 'validMonths'>,
  now = new Date(),
): boolean {
  if (!passedAt) return false;
  const until = new Date(passedAt);
  until.setUTCMonth(until.getUTCMonth() + validMonths);
  return until.getTime() < now.getTime();
}

export function trainingProblem({
  status,
  passedAt,
}: Pick<Training, 'status' | 'passedAt'>): string | undefined {
  return status === 'passed' && !passedAt
    ? 'Say when it was passed'
    : undefined;
}
