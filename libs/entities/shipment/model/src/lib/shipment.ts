import type { Money } from '@marketplace/toolkit/money';
import type { ShipmentDirection, ShipmentStatus } from './shipment-options';

export interface ShipmentEvent {
  readonly at: string;
  readonly place: string;
  readonly text: string;
}

/** One delivery, whichever source it comes from. */
export interface Shipment {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ShipmentStatus;
  readonly trackingNumber: string;
  readonly orderId: string;
  readonly orderName: string;
  readonly carrier: string;
  readonly direction: ShipmentDirection;
  readonly fromAddressId: string;
  readonly fromAddressName: string;
  readonly toAddressId: string;
  readonly toAddressName: string;
  /** In kilograms. */
  readonly weight: number;
  readonly parcels: number;
  readonly cost?: Money;
  readonly events: readonly ShipmentEvent[];
  readonly sentAt?: string;
  readonly expectedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ShipmentDraft = Omit<
  Shipment,
  'id' | 'orderName' | 'fromAddressName' | 'toAddressName' | 'status'
> & {
  /** Without it, a new one starts as `preparing`. */
  readonly status?: ShipmentStatus;
};
