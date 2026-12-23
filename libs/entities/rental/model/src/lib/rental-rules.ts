import type { Rental } from './rental';
import type { RentalStatus } from './rental-options';

/** What to call one, in a list or a page title. */
export function rentalTitle(rental: Rental): string {
  return `${rental.assetName}: ${rental.userName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RentalStatus, readonly RentalStatus[]>> = {
  reserved: ['out', 'cancelled'],
  out: ['late', 'returned'],
  late: ['returned'],
  returned: [],
  cancelled: [],
};

const OPEN: readonly RentalStatus[] = ['reserved', 'out', 'late'];

export function nextRentalStatuses({
  status,
}: Pick<Rental, 'status'>): readonly RentalStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRentalBecome(
  { status }: Pick<Rental, 'status'>,
  next: RentalStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRentalOpen({ status }: Pick<Rental, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function rentalProblem({
  from,
  until,
}: Pick<Rental, 'from' | 'until'>): string | undefined {
  return Date.parse(until) < Date.parse(from)
    ? 'It ends before it starts'
    : undefined;
}
