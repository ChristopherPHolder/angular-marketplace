import type { Training } from './training';
import type { TrainingStatus } from './training-options';

/** What to call one, in a list or a page title. */
export function trainingTitle(training: Training): string {
  return training.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<TrainingStatus, readonly TrainingStatus[]>> = {
  open: ['booked', 'passed'],
  booked: ['passed', 'open'],
  passed: ['open'],
};

const OPEN: readonly TrainingStatus[] = ['open', 'booked'];

export function nextTrainingStatuses({
  status,
}: Pick<Training, 'status'>): readonly TrainingStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canTrainingBecome(
  { status }: Pick<Training, 'status'>,
  next: TrainingStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isTrainingOpen({ status }: Pick<Training, 'status'>): boolean {
  return OPEN.includes(status);
}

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
