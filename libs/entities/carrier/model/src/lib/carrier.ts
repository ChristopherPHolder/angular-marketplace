import type { CarrierStatus } from './carrier-options';

/** One carrier, whichever source it comes from. */
export interface Carrier {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: CarrierStatus;
  readonly name: string;
  readonly code: string;
  readonly addressId?: string;
  readonly addressName?: string;
  readonly services: readonly string[];
  readonly countries: readonly string[];
  /** In kilograms. */
  readonly maxWeight: number;
  /** From 0 to 100. */
  readonly onTime: number;
  readonly tracking: boolean;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type CarrierDraft = Omit<
  Carrier,
  'id' | 'addressName' | 'onTime' | 'status'
> & {
  /** Without it, a new one starts as `setup`. */
  readonly status?: CarrierStatus;
};
