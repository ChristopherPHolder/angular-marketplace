import type { Rental } from './rental';

/** Why it can't be like this. */
export function rentalProblem({
  from,
  until,
}: Pick<Rental, 'from' | 'until'>): string | undefined {
  return Date.parse(until) < Date.parse(from)
    ? 'It ends before it starts'
    : undefined;
}
