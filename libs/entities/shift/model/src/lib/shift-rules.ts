import type { Shift } from './shift';

const HOUR = 3_600_000;
const LONGEST = 10;

type Times = Pick<Shift, 'startsAt' | 'endsAt'>;
const lengthOf = ({ startsAt, endsAt }: Times) =>
  (Date.parse(endsAt) - Date.parse(startsAt)) / HOUR;

/** Without the break. */
export function shiftHours(shift: Times & Pick<Shift, 'breakMinutes'>): number {
  return Math.round((lengthOf(shift) - shift.breakMinutes / 60) * 100) / 100;
}

/** One that starts when the other ends is fine. */
export function shiftsOverlap(one: Times, other: Times): boolean {
  return (
    Date.parse(one.startsAt) < Date.parse(other.endsAt) &&
    Date.parse(other.startsAt) < Date.parse(one.endsAt)
  );
}

/**
 * Why it can't be like this.
 *
 * @param others the other shifts we know, of anybody
 */
export function shiftProblem(
  shift: Shift,
  others: readonly Shift[] = [],
): string | undefined {
  const { id, status, userId, breakMinutes } = shift;
  if (lengthOf(shift) <= 0) return 'It can’t end before it starts';
  if (shiftHours(shift) > LONGEST)
    return 'Nobody works more than ten hours a day';
  if (lengthOf(shift) > 6 && breakMinutes < 30)
    return 'More than six hours need a break of 30 minutes';
  if (['planned', 'confirmed', 'offered', 'done'].includes(status) && !userId)
    return 'Say who works first';
  if (status === 'cancelled') return undefined;
  const isTaken = others.some(
    (other) =>
      other.id !== id &&
      other.userId === userId &&
      other.status !== 'cancelled' &&
      shiftsOverlap(shift, other),
  );
  return userId && isTaken ? 'They already work at that time' : undefined;
}
