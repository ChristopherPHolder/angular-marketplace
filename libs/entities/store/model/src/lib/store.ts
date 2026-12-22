import type { Picture } from '@marketplace/core/media/util';
import type { Coordinates } from '@marketplace/toolkit/geometry';
import type { StoreStatus } from './store-options';

export interface StoreHours {
  readonly weekday: number;
  readonly opens: string;
  readonly closes: string;
}

export interface StoreClosure {
  readonly from: string;
  readonly until?: string;
  readonly reason: string;
}

/** One store, whichever source it comes from. */
export interface Store {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: StoreStatus;
  readonly name: string;
  readonly picture?: Picture;
  readonly managerId: string;
  readonly managerName: string;
  readonly street: string;
  readonly postalCode: string;
  readonly city: string;
  readonly country: string;
  readonly phone: string;
  readonly coordinates: Coordinates;
  readonly hours: readonly StoreHours[];
  readonly closures: readonly StoreClosure[];
  readonly timeZone: string;
  readonly services: readonly string[];
  readonly area: number;
  readonly note?: string;
  readonly openedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type StoreDraft = Omit<Store, 'id' | 'managerName' | 'status'> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: StoreStatus;
};
