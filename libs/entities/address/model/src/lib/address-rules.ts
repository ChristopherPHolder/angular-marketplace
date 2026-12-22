import type { Address } from './address';

/** What to call one, in a list or a page title. */
export function addressTitle(address: Address): string {
  return `${address.street}, ${address.city}`;
}

/** The way it is written on a parcel. */
export function addressLines(address: Address): readonly string[] {
  const { recipient, extra, street, postalCode, city, country } = address;
  return [recipient, extra, street, `${postalCode} ${city}`, country].filter(
    (line): line is string => Boolean(line?.trim()),
  );
}

/** Whether both lead to the same door, however they are called. */
export function isSameAddress(one: Address, other: Address): boolean {
  const key = ({ street, extra = '', postalCode, country }: Address) =>
    [street, extra, postalCode, country]
      .join('|')
      .toLowerCase()
      .replace(/\s+/g, '');
  return key(one) === key(other);
}
