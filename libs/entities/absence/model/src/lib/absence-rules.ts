import type { Absence } from './absence';
import type { AbsenceStatus } from './absence-options';

/** What to call one, in a list or a page title. */
export function absenceTitle(absence: Absence): string {
  return absence.summary;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<AbsenceStatus, readonly AbsenceStatus[]>> = {
  asked: ['approved', 'declined', 'withdrawn'],
  approved: ['withdrawn'],
  declined: [],
  withdrawn: [],
};

const OPEN: readonly AbsenceStatus[] = ['asked', 'approved'];

export function nextAbsenceStatuses({
  status,
}: Pick<Absence, 'status'>): readonly AbsenceStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canAbsenceBecome(
  { status }: Pick<Absence, 'status'>,
  next: AbsenceStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isAbsenceOpen({ status }: Pick<Absence, 'status'>): boolean {
  return OPEN.includes(status);
}

type Away = Pick<Absence, 'from' | 'until' | 'halfDay'>;

/** Working days, both ends included. */
export function absenceDays({ from, until, halfDay }: Away): number {
  let days = 0;
  for (
    const day = new Date(from.slice(0, 10));
    day.toISOString() <= until;
    day.setUTCDate(day.getUTCDate() + 1)
  ) {
    if (day.getUTCDay() % 6 !== 0) days++;
  }
  return halfDay && days > 0 ? days - 0.5 : days;
}

export function absenceProblem({
  from,
  until,
  userId,
  standInId,
}: Absence): string | undefined {
  if (until.slice(0, 10) < from.slice(0, 10))
    return 'The last day can’t be before the first';
  return standInId === userId ? 'Somebody else has to stand in' : undefined;
}
