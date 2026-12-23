import type { Recall } from './recall';
import type { RecallStatus } from './recall-options';

/** What to call one, in a list or a page title. */
export function recallTitle(recall: Recall): string {
  return recall.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RecallStatus, readonly RecallStatus[]>> = {
  draft: ['open', 'cancelled'],
  open: ['done'],
  done: [],
  cancelled: [],
};

const OPEN: readonly RecallStatus[] = ['draft', 'open'];

export function nextRecallStatuses({
  status,
}: Pick<Recall, 'status'>): readonly RecallStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRecallBecome(
  { status }: Pick<Recall, 'status'>,
  next: RecallStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRecallOpen({ status }: Pick<Recall, 'status'>): boolean {
  return OPEN.includes(status);
}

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
