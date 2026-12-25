import {
  dayAt,
  isDay,
  isOpenAt,
  openingHoursOverlap,
} from '@marketplace/toolkit/dates';
import type { Store, StoreClosure } from './store';

/** Why it is closed that day although it usually isn't, such as a holiday. */
export function storeClosureAt(
  { closures, timeZone }: Pick<Store, 'closures' | 'timeZone'>,
  moment = new Date(),
): StoreClosure | undefined {
  const day = dayAt(moment, timeZone);
  return closures.find(({ from, until = from }) => from <= day && day <= until);
}

export function isStoreOpenAt(
  store: Pick<Store, 'status' | 'hours' | 'closures' | 'timeZone'>,
  moment = new Date(),
): boolean {
  return (
    store.status === 'open' &&
    !storeClosureAt(store, moment) &&
    isOpenAt(store.hours, moment, store.timeZone)
  );
}

/** Why it can't be like this. */
export function storeProblem({
  hours,
  closures,
  status,
}: Store): string | undefined {
  if (
    hours.some(
      ({ weekday }) => !Number.isInteger(weekday) || weekday < 1 || weekday > 7,
    )
  )
    return 'A week has seven days';
  if (
    hours.some((one, index) =>
      hours.slice(index + 1).some((other) => openingHoursOverlap(one, other)),
    )
  ) {
    return 'It is open twice at the same time';
  }
  if (closures.some(({ from, until = from }) => !isDay(from) || !isDay(until)))
    return 'That isn’t a day';
  if (closures.some(({ from, until = from }) => until < from))
    return 'It can’t end before it starts';
  if (status === 'open' && !hours.length) return 'Say when it is open first';
  return undefined;
}
