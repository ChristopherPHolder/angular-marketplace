import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import { addDays } from '@marketplace/toolkit/dates';

/** The crew needs this long to clear a hall and get it ready again. */
export const HOURS_BETWEEN = 2;
const HOUR = 60 * 60 * 1000;

export type EventTimes = Pick<VenueEvent, 'startsAt' | 'endsAt' | 'doorsAt'>;

/** What somebody types: a day, and times that may go past midnight. */
export interface TypedTimes {
  readonly day: string;
  readonly starts: string;
  readonly ends: string;
  readonly doors?: string;
}

/** "Ends at 1:00" after "starts at 22:00" is the next day. Doors never open after the start. */
export function momentsOf({
  day,
  starts,
  ends,
  doors,
}: TypedTimes): EventTimes {
  const at = (date: string, time: string) => `${date}T${time}:00.000Z`;
  return {
    startsAt: at(day, starts),
    endsAt: at(ends <= starts ? addDays(day, 1) : day, ends),
    ...(doors && {
      doorsAt: at(doors > starts ? addDays(day, -1) : day, doors),
    }),
  };
}

export function typedTimes({
  startsAt,
  endsAt,
  doorsAt,
}: EventTimes): TypedTimes {
  const time = (moment: string) => new Date(moment).toISOString().slice(11, 16);
  return {
    day: new Date(startsAt).toISOString().slice(0, 10),
    starts: time(startsAt),
    ends: time(endsAt),
    doors: doorsAt && time(doorsAt),
  };
}

type Occupied = Pick<VenueEvent, 'id' | 'venueId' | 'status'> & EventTimes;

/**
 * What else is in the hall at that time, also when there is only no time left to
 * get it ready. What was cancelled needs no room.
 */
export function inTheWay<Event extends Occupied>(
  event: Omit<Occupied, 'id' | 'status'> & { readonly id?: string },
  others: readonly Event[],
): readonly Event[] {
  const [from, to] = [begin(event), Date.parse(event.endsAt)];
  const pause = HOURS_BETWEEN * HOUR;
  return others.filter(
    (other) =>
      other.id !== event.id &&
      other.venueId === event.venueId &&
      other.status !== 'cancelled' &&
      begin(other) < to + pause &&
      Date.parse(other.endsAt) + pause > from,
  );
}

const begin = ({ doorsAt, startsAt }: EventTimes) =>
  Date.parse(doorsAt || startsAt);
