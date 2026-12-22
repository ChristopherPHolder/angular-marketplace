import {
  dayAt,
  isDay,
  isOpenAt,
  openingHoursOverlap,
} from '@marketplace/toolkit/dates';
import type { Store, StoreClosure } from './store';
import type { StoreStatus } from './store-options';

/** What to call one, in a list or a page title. */
export function storeTitle(store: Store): string {
  return store.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<StoreStatus, readonly StoreStatus[]>> = {
  planned: ['open', 'closed'],
  open: ['on-a-break', 'closed'],
  'on-a-break': ['open', 'closed'],
  closed: [],
};

const OPEN: readonly StoreStatus[] = ['planned', 'on-a-break'];

export function nextStoreStatuses({
  status,
}: Pick<Store, 'status'>): readonly StoreStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canStoreBecome(
  { status }: Pick<Store, 'status'>,
  next: StoreStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isStoreOpen({ status }: Pick<Store, 'status'>): boolean {
  return OPEN.includes(status);
}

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
