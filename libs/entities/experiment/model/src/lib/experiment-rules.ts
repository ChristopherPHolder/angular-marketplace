import type { Experiment } from './experiment';
import type { ExperimentStatus } from './experiment-options';

/** What to call one, in a list or a page title. */
export function experimentTitle(experiment: Experiment): string {
  return experiment.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ExperimentStatus, readonly ExperimentStatus[]>> = {
  draft: ['running'],
  running: ['paused', 'finished'],
  paused: ['running', 'finished'],
  finished: [],
};

const OPEN: readonly ExperimentStatus[] = ['draft', 'running', 'paused'];

export function nextExperimentStatuses({
  status,
}: Pick<Experiment, 'status'>): readonly ExperimentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canExperimentBecome(
  { status }: Pick<Experiment, 'status'>,
  next: ExperimentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isExperimentOpen({
  status,
}: Pick<Experiment, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function experimentProblem({
  status,
  share,
}: Pick<Experiment, 'status' | 'share'>): string | undefined {
  return status === 'running' && share <= 0 ? 'Nobody would see it' : undefined;
}
