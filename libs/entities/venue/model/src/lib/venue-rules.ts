import { hallProblems } from '@marketplace/toolkit/hall-plan';
import type { Venue } from './venue';
import type { VenueStatus } from './venue-options';

/** What to call one, in a list or a page title. */
export function venueTitle(venue: Venue): string {
  return venue.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<VenueStatus, readonly VenueStatus[]>> = {
  draft: ['open'],
  open: ['closed'],
  closed: ['open'],
};

const OPEN: readonly VenueStatus[] = ['draft'];

export function nextVenueStatuses({
  status,
}: Pick<Venue, 'status'>): readonly VenueStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canVenueBecome(
  { status }: Pick<Venue, 'status'>,
  next: VenueStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isVenueOpen({ status }: Pick<Venue, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why this hall can't be open to anybody, in words for people. */
export function venueProblem({
  status,
  plan,
}: Pick<Venue, 'status' | 'plan'>): string | undefined {
  if (status !== 'open') return undefined;
  if (!plan.parts.length) return 'There is nowhere to sit or stand yet';
  return hallProblems(plan).some(({ isSerious }) => isSerious)
    ? 'Two places have the same name'
    : undefined;
}
