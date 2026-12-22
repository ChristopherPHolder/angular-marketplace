import type { Coordinates } from '@marketplace/toolkit/geometry';
import type { AddressUse } from './address-options';

/** One address, whichever source it comes from. */
export interface Address {
  /** With its source: `demo:12`. */
  readonly id: string;

  readonly label: string;
  readonly userId: string;
  readonly userName: string;
  readonly recipient: string;
  readonly street: string;
  readonly extra?: string;
  readonly postalCode: string;
  readonly city: string;
  readonly country: string;
  readonly phone?: string;
  readonly coordinates?: Coordinates;
  readonly use: AddressUse;
  readonly preferred: boolean;
  readonly instructions?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type AddressDraft = Omit<Address, 'id' | 'userName'>;
