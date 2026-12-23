import type { Supplier } from './supplier';
import { SUPPLIER_STATUSES } from './supplier-options';
import {
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  text,
} from './readers';

const read = object<Supplier>(
  {
    id: text,
    status: oneOf(SUPPLIER_STATUSES),
    name: text,
    number: text,
    contactName: text,
    email: text,
    street: text,
    city: text,
    country: text,
    goods: listOf(text),
    minimumOrder: money,
    deliveryDays: number,
    paymentDays: number,
    onTime: number,
    faulty: number,
    since: moment,
  },
  {
    logo: picture,
    phone: text,
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSupplier(value: unknown): Supplier | undefined {
  return read(value);
}
