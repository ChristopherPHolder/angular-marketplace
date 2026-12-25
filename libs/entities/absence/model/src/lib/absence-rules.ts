import type { Absence } from './absence';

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
