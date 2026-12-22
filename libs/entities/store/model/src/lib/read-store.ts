import type { Store, StoreClosure, StoreHours } from './store';
import { STORE_STATUSES } from './store-options';
import {
  coordinates,
  listOf,
  moment,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const readStoreHours = object<StoreHours>(
  {
    weekday: number,
    opens: text,
    closes: text,
  },
  {},
);

const readStoreClosure = object<StoreClosure>(
  {
    from: text,
    reason: text,
  },
  {
    until: text,
  },
);

const read = object<Store>(
  {
    id: text,
    status: oneOf(STORE_STATUSES),
    name: text,
    managerId: text,
    managerName: text,
    street: text,
    postalCode: text,
    city: text,
    country: text,
    phone: text,
    coordinates: coordinates,
    hours: listOf(readStoreHours),
    closures: listOf(readStoreClosure),
    timeZone: text,
    services: listOf(text),
    area: number,
  },
  {
    picture: picture,
    note: text,
    openedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readStore(value: unknown): Store | undefined {
  return read(value);
}
