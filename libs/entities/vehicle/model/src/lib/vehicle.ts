import type { VehicleKind, VehicleStatus } from './vehicle-options';

/** One vehicle, whichever source it comes from. */
export interface Vehicle {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: VehicleStatus;
  readonly name: string;
  readonly plate: string;
  readonly kind: VehicleKind;
  /** In kilograms. */
  readonly payload: number;
  /** In kilometers. */
  readonly kilometres: number;
  readonly inspectionDueAt: string;
  readonly electric: boolean;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type VehicleDraft = Omit<Vehicle, 'id' | 'status'> & {
  /** Without it, a new one starts as `ready`. */
  readonly status?: VehicleStatus;
};
