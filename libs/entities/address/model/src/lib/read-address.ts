import type { Address } from './address';
import { ADDRESS_USE_OPTIONS } from './address-options';
import { coordinates, flag, object, oneOf, text } from './readers';

const read = object<Address>(
  {
    id: text,
    label: text,
    userId: text,
    userName: text,
    recipient: text,
    street: text,
    postalCode: text,
    city: text,
    country: text,
    use: oneOf(ADDRESS_USE_OPTIONS),
    preferred: flag,
  },
  {
    extra: text,
    phone: text,
    coordinates: coordinates,
    instructions: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readAddress(value: unknown): Address | undefined {
  return read(value);
}
